import { el, icon, connected, readable, emitError, type Hass, type Entity } from './types';
import css from './vacuum.css' with { type: 'text' };
import extra from './roborock.css' with { type: 'text' };
import glass from './glass.css' with { type: 'text' };
import { DOCKED, STATION, ROBOT } from './roborock-photos';

/**
 * Roborock (offizielle HA-Integration): Live-Karte aus der image-Entität, Status, Akku,
 * Räume antippen für gezielte Reinigung, Modus, Saugkraft/Wischen, Start/Pause/Basis.
 */
export interface RoborockConfig {
  type?: string;
  entity: string;
  name?: string;
  map?: string;                                  // image.<…>_erdgeschoss
  rooms?: { id: number; name: string; icon?: string }[];   // Segment-IDs aus roborock.get_maps
}

const MODES = [
  { value: 'vacuum', label: 'Saugen', glyph: 'mdi:broom' },
  { value: 'vac_and_mop', label: 'Beides', glyph: 'mdi:broom' },
  { value: 'mop', label: 'Wischen', glyph: 'mdi:water' },
  { value: 'smart_mode', label: 'Smart', glyph: 'mdi:creation' },
];
const NAMES: Record<string, string> = {
  quiet: 'Leise', balanced: 'Normal', turbo: 'Turbo', max: 'Max', max_plus: 'Max+', smart_mode: 'Smart', custom: 'Eigene', off: 'Aus',
  mild: 'Leicht', standard: 'Standard', intense: 'Stark', extreme: 'Extrem', deep: 'Gründlich', deep_plus: 'Gründlich+', fast: 'Schnell', moderate: 'Mittel',
};
const STATUS: Record<string, string> = {
  docked: 'In der Basis', cleaning: 'Saugt gerade', paused: 'Pausiert', returning: 'Fährt zurück zur Basis',
  idle: 'Bereit', error: 'Braucht Hilfe', unavailable: 'Nicht erreichbar',
};
const DETAIL: Record<string, string> = { charging: 'lädt', charging_complete: 'voll geladen', washing_the_mop: 'wäscht den Mopp', emptying_the_bin: 'leert den Behälter', drying: 'trocknet den Mopp', mapping: 'erstellt Karte', segment_cleaning: 'reinigt Räume', zoned_cleaning: 'reinigt Zone', going_to_wash_the_mop: 'fährt zum Moppwaschen' };

const SETTINGS = [
  { key: 'fan', label: 'Saugkraft', glyph: 'mdi:fan' },
  { key: 'wisch_intensitat', label: 'Wasser', glyph: 'mdi:water-outline' },
  { key: 'wisch_modus', label: 'Route', glyph: 'mdi:vector-polyline' },
];

export class FlatwhiteRoborockCard extends HTMLElement {
  private root = this.attachShadow({ mode: 'open' });
  private config!: RoborockConfig;
  private data?: Hass;
  private n: Record<string, HTMLElement> = {};
  private modeButtons = new Map<string, HTMLButtonElement>();
  private settingButtons = new Map<string, HTMLButtonElement>();
  private roomButtons = new Map<number, HTMLButtonElement>();
  private selected = new Set<number>();
  private busy = false;
  private mapSrc = '';

  static get observedAttributes() { return ['appearance']; }
  attributeChangedCallback() { this.applyAppearance(); }
  setConfig(config: RoborockConfig) {
    if (!config.entity?.startsWith('vacuum.')) throw new Error('Bitte eine vacuum-Entität angeben.');
    this.config = { ...config };
    this.n = {};
    this.build();
    this.update();
  }
  set hass(value: Hass) { this.data = value; this.update(); }
  get hass() { return this.data as Hass; }
  connectedCallback() { this.build(); this.update(); }
  getCardSize() { return 6; }

  private get obj() { return this.config.entity.split('.')[1] ?? ''; }
  private e(domain: string, suffix = ''): Entity | undefined { return this.data?.states[suffix ? `${domain}.${this.obj}_${suffix}` : this.config.entity]; }
  private applyAppearance() {
    const card = this.n.card; if (!card) return;
    const dark = this.getAttribute('appearance') === 'dark';
    card.classList.toggle('dark', dark); card.classList.toggle('light', !dark);
  }

  private build() {
    if (this.n.card || !this.config?.entity) return;
    const style = el('style');
    style.textContent = css + extra + glass;
    const card = el('article', 'vacuum roborock light');
    this.n.card = card;

    const head = el('header');
    const titles = el('div', 'titles');
    this.n.name = el('h2'); this.n.status = el('p', 'status');
    titles.append(this.n.name, this.n.status);
    this.n.battery = el('span', 'chip');
    // Szene: Station mit Staubi drin, oder leere Station und Staubi fährt daneben herum.
    const scene = el('div', 'scene');
    const station = el('img', 'scene-station') as HTMLImageElement; station.alt = ''; station.src = DOCKED;
    const bot = el('img', 'scene-robot') as HTMLImageElement; bot.alt = ''; bot.src = ROBOT;
    scene.append(station, bot);
    this.n.scene = scene; this.n.station = station;
    head.append(titles, this.n.battery, scene);

    const map = el('div', 'map rr-map');
    const img = el('img'); img.alt = 'Reinigungskarte'; img.decoding = 'async';
    this.n.map = img;
    this.n.mapEmpty = el('div', 'map-empty');
    this.n.mapEmpty.append(icon('mdi:map-outline'), el('span', '', 'Noch keine Karte'));
    this.n.live = el('span', 'live'); this.n.live.append(el('i'), el('span', '', 'Live'));
    this.n.progress = el('div', 'progress');
    map.append(img, this.n.mapEmpty, this.n.live, this.n.progress);
    map.addEventListener('click', () => this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: this.config.map || this.config.entity }, bubbles: true, composed: true })));

    const roomsHead = el('div', 'rooms-head');
    this.n.hint = el('span', 'hint');
    this.n.clear = el('button', 'clear', 'Zurücksetzen');
    (this.n.clear as HTMLButtonElement).type = 'button';
    this.n.clear.addEventListener('click', () => { this.selected.clear(); this.update(); });
    roomsHead.append(this.n.hint, this.n.clear);
    const rooms = el('div', 'rooms');
    for (const r of this.config.rooms || []) {
      const b = el('button', 'room') as HTMLButtonElement;
      b.type = 'button';
      b.append(icon(r.icon || 'mdi:floor-plan'), el('span', '', r.name));
      b.addEventListener('click', () => { if (this.selected.has(r.id)) this.selected.delete(r.id); else this.selected.add(r.id); this.update(); });
      rooms.append(b);
      this.roomButtons.set(r.id, b);
    }
    this.n.rooms = rooms;

    const modes = el('div', 'modes');
    for (const m of MODES) {
      const b = el('button', 'mode') as HTMLButtonElement;
      b.type = 'button';
      b.append(icon(m.glyph), el('span', '', m.label));
      b.addEventListener('click', () => void this.call('select', 'select_option', { entity_id: `select.${this.obj}_reinigungsmodus`, option: m.value }));
      modes.append(b);
      this.modeButtons.set(m.value, b);
    }
    this.n.modes = modes;

    const settings = el('div', 'settings');
    for (const s of SETTINGS) {
      const b = el('button', 'setting') as HTMLButtonElement;
      b.type = 'button';
      const top = el('span', 'setting-top');
      top.append(icon(s.glyph), el('span', 'setting-label', s.label));
      const bars = el('span', 'bars');
      b.append(top, el('span', 'setting-value'), bars);
      b.addEventListener('click', () => void this.stepSetting(s.key));
      settings.append(b);
      this.settingButtons.set(s.key, b);
    }
    this.n.settings = settings;

    const actions = el('div', 'actions');
    this.n.primary = el('button', 'primary'); (this.n.primary as HTMLButtonElement).type = 'button';
    this.n.primary.addEventListener('click', () => void this.primary());
    this.n.dock = el('button', 'secondary'); (this.n.dock as HTMLButtonElement).type = 'button';
    this.n.dock.append(icon('mdi:home-import-outline'), el('span', '', 'Basis'));
    this.n.dock.addEventListener('click', () => void this.call('vacuum', 'return_to_base', { entity_id: this.config.entity }));
    actions.append(this.n.primary, this.n.dock);

    this.n.error = el('p', 'error'); this.n.error.hidden = true;
    card.append(head, map, roomsHead, rooms, modes, settings, actions, this.n.error);
    this.root.replaceChildren(style, card);
    this.applyAppearance();
  }

  private options(key: string): { opts: string[]; value: string; set: (o: string) => Promise<void> } {
    if (key === 'fan') {
      const v = this.e('vacuum');
      const opts: string[] = (v?.attributes.fan_speed_list ?? []).filter((o: string) => o !== 'off' && o !== 'custom');
      return { opts, value: v?.attributes.fan_speed ?? '', set: (o) => this.call('vacuum', 'set_fan_speed', { entity_id: this.config.entity, fan_speed: o }) };
    }
    const sel = this.e('select', key);
    const opts: string[] = (sel?.attributes.options ?? []).filter((o: string) => o !== 'custom' && o !== 'off');
    return { opts, value: sel?.state ?? '', set: (o) => this.call('select', 'select_option', { entity_id: `select.${this.obj}_${key}`, option: o }) };
  }
  private async stepSetting(key: string) {
    const { opts, value, set } = this.options(key);
    if (!opts.length) return;
    await set(opts[(opts.indexOf(value) + 1) % opts.length]);
  }
  private async primary() {
    const s = this.e('vacuum')?.state;
    if (s === 'cleaning') return this.call('vacuum', 'pause', { entity_id: this.config.entity });
    if (s === 'paused') return this.call('vacuum', 'start', { entity_id: this.config.entity });
    if (this.selected.size) {
      const segments = [...this.selected];
      await this.call('vacuum', 'send_command', { entity_id: this.config.entity, command: 'app_segment_clean', params: [{ segments, repeat: 1 }] });
      this.selected.clear();
      return;
    }
    return this.call('vacuum', 'start', { entity_id: this.config.entity });
  }
  private async call(domain: string, service: string, data: Record<string, unknown>) {
    if (this.busy || !this.data) return;
    this.busy = true; this.n.error.hidden = true; this.update();
    try { await this.data.callService(domain, service, data); }
    catch (err) { const m = `Der Roborock hat nicht reagiert: ${(err as Error)?.message || 'bitte nochmal versuchen'}`; this.n.error.textContent = m; this.n.error.hidden = false; emitError(this, m); }
    finally { this.busy = false; this.update(); }
  }

  private update() {
    const n = this.n;
    if (!n.card || !this.data) return;
    const vac = this.e('vacuum');
    const state = vac?.state ?? 'unavailable';
    const detail = this.e('sensor', 'status')?.state ?? '';
    const battery = Number.parseFloat(this.e('sensor', 'batterie')?.state ?? '');
    const charging = this.e('binary_sensor', 'ladestatus')?.state === 'on';
    const room = this.e('sensor', 'aktueller_raum')?.state ?? '';
    const running = state === 'cleaning' || state === 'returning';
    const paused = state === 'paused';

    n.name.textContent = this.config.name || 'Staubi';
    const where = state === 'cleaning' && room && room !== 'unknown' && room !== 'unavailable' ? ` · ${room}` : '';
    const extraTxt = DETAIL[detail] && !where ? ` · ${DETAIL[detail]}` : '';
    n.status.textContent = (STATUS[state] ?? readable(state)) + where + extraTxt;
    n.battery.textContent = Number.isFinite(battery) ? `${Math.round(battery)} %${charging ? ' ⚡' : ''}` : '';
    n.battery.hidden = !Number.isFinite(battery);

    // Karte: die image-Entität bekommt bei jedem neuen Bild einen neuen Zeitstempel → nur dann neu laden.
    const mapEnt = this.config.map ? this.data.states[this.config.map] : undefined;
    const pic: string = mapEnt?.attributes.entity_picture ?? '';
    const src = pic ? `${pic}${pic.includes('?') ? '&' : '?'}t=${encodeURIComponent(mapEnt!.state)}` : '';
    if (src !== this.mapSrc) {
      this.mapSrc = src;
      if (src) { const pre = new Image(); pre.onload = () => { (n.map as HTMLImageElement).src = src; }; pre.src = src; }
    }
    n.map.hidden = !src;
    n.mapEmpty.hidden = !!src;
    n.live.hidden = !running;
    n.card.classList.toggle('running', running);
    const away = state === 'cleaning' || state === 'returning' || state === 'paused' || state === 'error' || state === 'idle';
    const wanted = away ? STATION : DOCKED;
    if ((n.station as HTMLImageElement).src !== wanted) (n.station as HTMLImageElement).src = wanted;
    n.scene.dataset.state = away ? (state === 'returning' ? 'returning' : state === 'cleaning' ? 'cleaning' : 'out') : 'home';

    const area = this.e('sensor', 'reinigungsbereich')?.state;
    const time = Number.parseFloat(this.e('sensor', 'reinigungszeit')?.state ?? '');
    const prog = Number.parseFloat(this.e('sensor', 'reinigungsfortschritt')?.state ?? '');
    const bits = running || paused ? [Number.isFinite(prog) && prog > 0 ? `${Math.round(prog)} %` : '', area && area !== 'unknown' ? `${area.replace('.', ',')} m²` : '', Number.isFinite(time) ? `${Math.round(time)} Min.` : ''].filter(Boolean) : [];
    n.progress.textContent = bits.join(' · ');
    n.progress.hidden = !bits.length;

    for (const [id, b] of this.roomButtons) {
      const r = (this.config.rooms || []).find((x) => x.id === id)!;
      b.classList.toggle('selected', this.selected.has(id));
      b.classList.toggle('here', running && r.name === room);
      b.disabled = running || this.busy || !connected(this.data);
    }
    const picked = (this.config.rooms || []).filter((r) => this.selected.has(r.id)).map((r) => r.name);
    n.hint.textContent = picked.length ? picked.join(', ') : (this.config.rooms || []).length ? 'Räume antippen, um nur diese zu reinigen' : '';
    n.clear.hidden = !picked.length;
    n.rooms.hidden = !(this.config.rooms || []).length;

    const mode = this.e('select', 'reinigungsmodus')?.state ?? '';
    for (const [value, b] of this.modeButtons) {
      b.classList.toggle('selected', mode === value);
      b.disabled = running || this.busy || !connected(this.data);
    }
    n.modes.hidden = !this.e('select', 'reinigungsmodus');
    const sweeps = mode !== 'mop';
    const mops = mode !== 'vacuum';
    for (const s of SETTINGS) {
      const b = this.settingButtons.get(s.key)!;
      const { opts, value } = this.options(s.key);
      const i = opts.indexOf(value);
      const relevant = s.key === 'fan' ? sweeps : mops;
      b.hidden = !opts.length || !relevant;
      (b.querySelector('.setting-value') as HTMLElement).textContent = i >= 0 ? (NAMES[opts[i]] ?? opts[i]) : (NAMES[value] ?? '–');
      const bars = b.querySelector('.bars') as HTMLElement;
      if (bars.childElementCount !== opts.length) bars.replaceChildren(...opts.map(() => el('i')));
      [...bars.children].forEach((bar, k) => bar.classList.toggle('on', k <= i));
      b.disabled = this.busy || !connected(this.data);
    }

    const primary = n.primary as HTMLButtonElement;
    const label = state === 'cleaning' ? 'Pause' : paused ? 'Weiter' : this.selected.size ? `${this.selected.size} ${this.selected.size > 1 ? 'Räume' : 'Raum'} reinigen` : 'Alles reinigen';
    primary.replaceChildren(icon(state === 'cleaning' ? 'mdi:pause' : 'mdi:play'), el('span', '', label));
    primary.disabled = this.busy || !connected(this.data) || state === 'unavailable' || state === 'returning';
    (n.dock as HTMLButtonElement).disabled = this.busy || !connected(this.data) || state === 'docked' || state === 'returning';

    const err = this.e('sensor', 'staubsauger_fehler')?.state;
    if (!this.busy && err && err !== 'none' && err !== 'unknown' && err !== 'unavailable') { n.error.textContent = readable(err); n.error.hidden = false; }
  }
}
