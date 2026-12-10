import { el, icon, connected, emitError, type Hass, type Entity } from './types';
import css from './dishwasher.css' with { type: 'text' };
import glass from './glass.css' with { type: 'text' };
import { DISHWASHER } from './dishwasher-photo';

/**
 * Dishwasher card for Home Connect (Bosch / Siemens / Neff) dishwashers:
 * live progress ring, finish time, door, programs, options, start and stop.
 */
export interface DishwasherConfig {
  type?: string;
  /** Entity prefix: "dishwasher" for sensor.dishwasher_operation_state etc. */
  prefix: string;
  name?: string;
  /** input_boolean, das eine Solarstart-Automation scharf schaltet (optional). */
  solar?: string;
  /** Text, wann die Automation spätestens startet, z. B. "13:00". */
  solar_latest?: string;
}
/** Home Connect legt Entitäten in der HA-Sprache an: englische Endung zuerst, sonst die deutsche. */
const DE: Record<string, string> = { operation_state: 'betriebszustand', program_progress: 'programm_fortschritt', program_finish_time: 'programm_endzeit', door: 'tur', remote_start: 'fernstart', active_program: 'aktives_programm', selected_program: 'ausgewahltes_programm', stop_program: 'programm_stoppen', half_load: 'halbe_beladung', eco_dry: 'eco_trocknung', extra_dry: 'extra_trocken', intensive_zone: 'intensivzone', silence_on_demand: 'stille_auf_abruf' };

const PROGRAMS: Record<string, string> = {
  intensiv_70: 'Intensiv 70°', auto_2: 'Auto', eco_50: 'Eco 50°', pre_rinse: 'Vorspülen',
  quick_65: 'Schnell 65°', quick_45: 'Schnell 45°', machine_care: 'Maschinenpflege', glas_40: 'Glas 40°', night_wash: 'Leise',
};
const OPTIONS: [string, string, string][] = [
  ['extra_dry', 'Extra trocken', 'mdi:weather-sunny'],
  ['vario_speed', 'Vario-Speed+', 'mdi:fast-forward'],
  ['intensive_zone', 'Intensivzone', 'mdi:arrow-collapse-down'],
  ['hygiene', 'Hygiene+', 'mdi:shield-check-outline'],
  ['half_load', 'Halbe Beladung', 'mdi:circle-half-full'],
  ['eco_dry', 'Eco-Trocknung', 'mdi:leaf'],
];
const STATE: Record<string, string> = {
  inactive: 'Aus', ready: 'Bereit', delayedstart: 'Startet später', run: 'Spült', pause: 'Pausiert',
  actionrequired: 'Braucht Hilfe', finished: 'Fertig', error: 'Fehler', aborting: 'Bricht ab',
};
const CONFIRM_MS = 4000;

export function programName(option: string) {
  const key = option.replace(/^.*_program_/, '');
  return PROGRAMS[key] ?? key.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());
}

export class FlatwhiteDishwasherCard extends HTMLElement {
  private root = this.attachShadow({ mode: 'open' });
  private config: DishwasherConfig = { prefix: '' };
  private data?: Hass;
  private nodes: Record<string, HTMLElement> = {};
  private optionButtons: { key: string; button: HTMLButtonElement }[] = [];
  private busy = false;
  private confirmStop = 0;
  private confirmTimer?: ReturnType<typeof setTimeout>;

  static get observedAttributes() { return ['appearance']; }
  attributeChangedCallback() { this.applyAppearance(); }

  setConfig(config: DishwasherConfig) {
    if (!config.prefix) throw new Error('Set the dishwasher entity prefix, e.g. "dishwasher".');
    this.config = { ...config };
    this.build();
    this.update();
  }
  set hass(value: Hass) { this.data = value; this.update(); }
  get hass() { return this.data as Hass; }
  connectedCallback() { this.build(); this.update(); }
  disconnectedCallback() { if (this.confirmTimer) clearTimeout(this.confirmTimer); }
  getCardSize() { return 5; }
  getGridOptions() { return { columns: 12, rows: 4, min_columns: 6, min_rows: 3 }; }

  private found = new Map<string, string>();
  private eid(domain: string, suffix: string) {
    const st = this.data?.states ?? {};
    const en = `${domain}.${this.config.prefix}_${suffix}`;
    const de = DE[suffix] ? `${domain}.${this.config.prefix}_${DE[suffix]}` : '';
    if (st[en]) return en;
    if (de && st[de]) return de;
    // Home Connect hängt manchmal den Bereich vorne an (z. B. switch.kuche_geschirrspuler_eco_trocknung).
    const key = `${domain}|${suffix}`;
    const hit = this.found.get(key);
    if (hit && st[hit]) return hit;
    const tails = [`_${this.config.prefix}_${suffix}`, ...(DE[suffix] ? [`_${this.config.prefix}_${DE[suffix]}`] : [])];
    const match = Object.keys(st).find((id) => id.startsWith(`${domain}.`) && tails.some((t) => id.endsWith(t)));
    if (match) { this.found.set(key, match); return match; }
    return en;
  }
  private e(domain: string, suffix: string): Entity | undefined { return this.data?.states[this.eid(domain, suffix)]; }

  private applyAppearance() {
    const card = this.nodes.card;
    if (!card) return;
    const dark = this.getAttribute('appearance') === 'dark';
    card.classList.toggle('dark', dark);
    card.classList.toggle('light', !dark);
  }

  private build() {
    if (this.nodes.card || !this.config.prefix) return;
    const style = el('style');
    style.textContent = css + glass;
    const card = el('article', 'dishwasher light');
    this.nodes.card = card;

    const head = el('header');
    const ring = el('div', 'ring');
    ring.setAttribute('role', 'img');
    this.nodes.ring = ring;
    const ringIcon = el('span', 'ring-icon');
    ringIcon.append(icon('mdi:dishwasher'));
    this.nodes.percent = el('span', 'ring-percent');
    ring.append(ringIcon, this.nodes.percent);
    const titles = el('div', 'titles');
    this.nodes.name = el('h2');
    this.nodes.status = el('p', 'status');
    this.nodes.detail = el('p', 'detail');
    titles.append(this.nodes.name, this.nodes.status, this.nodes.detail);
    this.nodes.door = el('span', 'chip');
    const product = el('img', 'product');
    const glyph = el('span', 'product-fallback');
    glyph.append(icon('mdi:dishwasher'));
    (product as HTMLImageElement).src = DISHWASHER; glyph.hidden = true;
    const infolight = el('span', 'infolight');
    product.alt = '';
    head.append(ring, titles, this.nodes.door);
    const stage = el('div', 'stage');
    stage.append(product, glyph, infolight);

    this.nodes.programs = el('div', 'programs');
    this.nodes.programs.setAttribute('role', 'radiogroup');
    this.nodes.programs.setAttribute('aria-label', 'Programm');

    const options = el('div', 'options');
    for (const [key, label, glyph] of OPTIONS) {
      const b = el('button', 'option');
      b.type = 'button';
      b.append(icon(glyph), el('span', '', label));
      b.addEventListener('click', () => {
        const on = this.e('switch', key)?.state === 'on';
        void this.call('switch', on ? 'turn_off' : 'turn_on', { entity_id: this.eid('switch', key) });
      });
      this.optionButtons.push({ key, button: b });
      options.append(b);
    }
    this.nodes.options = options;

    const actions = el('div', 'actions');
    this.nodes.start = el('button', 'primary');
    (this.nodes.start as HTMLButtonElement).type = 'button';
    this.nodes.start.addEventListener('click', () => void this.start());
    this.nodes.stop = el('button', 'secondary');
    (this.nodes.stop as HTMLButtonElement).type = 'button';
    this.nodes.stop.addEventListener('click', () => void this.stop());
    actions.append(this.nodes.start, this.nodes.stop);
    this.nodes.solar = el('button', 'secondary solar');
    (this.nodes.solar as HTMLButtonElement).type = 'button';
    this.nodes.solar.addEventListener('click', () => { const id = this.config.solar!; const on = this.data?.states[id]?.state === 'on'; void this.call('input_boolean', on ? 'turn_off' : 'turn_on', { entity_id: id }); });

    this.nodes.error = el('p', 'error');
    this.nodes.error.setAttribute('role', 'alert');
    this.nodes.error.hidden = true;

    card.append(head, stage, this.nodes.programs, options, this.nodes.solar, actions, this.nodes.error);
    this.root.replaceChildren(style, card);
    this.applyAppearance();
  }

  private async call(domain: string, service: string, data: Record<string, unknown>) {
    if (this.busy || !this.data) return;
    this.busy = true;
    this.setError('');
    this.update();
    try {
      await this.data.callService(domain, service, data);
    } catch (err) {
      const message = `Die Spülmaschine hat nicht reagiert: ${(err as Error)?.message || 'bitte nochmal versuchen'}`;
      this.setError(message);
      emitError(this, message);
    } finally {
      this.busy = false;
      this.update();
    }
  }

  private selected() { return this.e('select', 'selected_program')?.state ?? ''; }

  private start() {
    const program = this.selected();
    if (!program || program === 'unknown') { this.setError('Bitte zuerst ein Programm wählen.'); return; }
    return this.call('select', 'select_option', { entity_id: this.eid('select', 'active_program'), option: program });
  }

  private stop() {
    if (Date.now() - this.confirmStop > CONFIRM_MS) {
      this.confirmStop = Date.now();
      if (this.confirmTimer) clearTimeout(this.confirmTimer);
      this.confirmTimer = setTimeout(() => { this.confirmStop = 0; this.update(); }, CONFIRM_MS);
      this.update();
      return;
    }
    this.confirmStop = 0;
    return this.call('button', 'press', { entity_id: this.eid('button', 'stop_program') });
  }

  private setError(message: string) {
    if (!this.nodes.error) return;
    this.nodes.error.textContent = message;
    this.nodes.error.hidden = !message;
  }

  private update() {
    if (!this.nodes.card || !this.data) return;
    const n = this.nodes;
    const live = connected(this.data);
    const op = this.e('sensor', 'operation_state')?.state ?? 'unavailable';
    const running = op === 'run' || op === 'pause' || op === 'delayedstart' || op === 'aborting';
    const progressRaw = Number(this.e('sensor', 'program_progress')?.state);
    const progress = Number.isFinite(progressRaw) ? Math.max(0, Math.min(100, progressRaw)) : running ? 0 : op === 'finished' ? 100 : NaN;
    const finish = new Date(this.e('sensor', 'program_finish_time')?.state ?? '');
    const door = this.e('sensor', 'door')?.state;
    const remote = this.e('binary_sensor', 'remote_start')?.state === 'on';
    const active = this.e('select', 'active_program')?.state;
    const solarOn = !!this.config.solar && this.data.states[this.config.solar]?.state === 'on';

    n.name.textContent = this.config.name || 'Spülmaschine';
    n.card.dataset.state = op;
    n.status.textContent = [STATE[op] ?? (op === 'unavailable' ? 'Nicht erreichbar' : op),
      running && active && active !== 'unknown' ? programName(active) : ''].filter(Boolean).join(' · ');

    let detail = '';
    if (running && !Number.isNaN(finish.getTime())) {
      const mins = Math.max(0, Math.round((finish.getTime() - Date.now()) / 60000));
      const at = new Intl.DateTimeFormat(this.data.locale?.language || navigator.language, { hour: '2-digit', minute: '2-digit' }).format(finish);
      detail = `noch ${mins >= 60 ? `${Math.floor(mins / 60)} Std. ${mins % 60} Min.` : `${mins} Min.`} · fertig um ${at} Uhr`;
    } else if (op === 'finished') detail = 'Kann ausgeräumt werden';
    else if (!running && solarOn) detail = `Wartet auf Sonne${this.config.solar_latest ? ` · spätestens ${this.config.solar_latest} Uhr` : ''}`;
    else if (!running && !remote && op !== 'unavailable') detail = 'Am Gerät „Fernstart“ einschalten, dann geht es von hier';
    n.detail.textContent = detail;
    n.detail.hidden = !detail;

    const pct = Number.isNaN(progress) ? 0 : progress;
    n.ring.style.setProperty('--p', String(pct));
    n.ring.classList.toggle('show-percent', running && !Number.isNaN(progress));
    n.ring.hidden = !running && op !== 'finished';
    n.percent.textContent = `${Math.round(pct)}%`;
    n.ring.setAttribute('aria-label', running ? `${Math.round(pct)} % fertig` : STATE[op] ?? op);

    n.door.textContent = door === 'open' ? 'Tür offen' : door === 'locked' ? 'Verriegelt' : door === 'closed' ? 'Tür zu' : '';
    n.door.hidden = !n.door.textContent;
    n.door.classList.toggle('warn', door === 'open');

    // Programs: chips that change the selected program (only while idle).
    const sel = this.e('select', 'selected_program');
    const programs: string[] = sel?.attributes.options ?? [];
    const sig = programs.join('|');
    if (n.programs.dataset.sig !== sig) {
      n.programs.dataset.sig = sig;
      n.programs.replaceChildren(...programs.map((p) => {
        const b = el('button', 'program', programName(p));
        b.type = 'button';
        b.dataset.option = p;
        b.setAttribute('role', 'radio');
        b.addEventListener('click', () => void this.call('select', 'select_option', { entity_id: this.eid('select', 'selected_program'), option: p }));
        return b;
      }));
    }
    const current = running && active && active !== 'unknown' ? active : sel?.state;
    for (const b of n.programs.querySelectorAll<HTMLButtonElement>('.program')) {
      const on = b.dataset.option === current;
      b.classList.toggle('selected', on);
      b.setAttribute('aria-checked', String(on));
      b.disabled = running || this.busy || !live;
    }
    n.programs.hidden = !programs.length;

    for (const { key, button } of this.optionButtons) {
      const s = this.e('switch', key);
      button.hidden = !s;
      const on = s?.state === 'on';
      button.classList.toggle('selected', on);
      button.setAttribute('aria-pressed', String(on));
      button.disabled = running || this.busy || !live || !s || s.state === 'unavailable';
    }

    const startBtn = n.start as HTMLButtonElement;
    startBtn.replaceChildren(icon(running ? 'mdi:progress-clock' : 'mdi:play'), el('span', '', running ? (op === 'pause' ? 'Pausiert' : 'Läuft') : 'Jetzt starten'));
    startBtn.disabled = running || this.busy || !live || !remote || door === 'open' || op === 'unavailable';

    const sb = n.solar as HTMLButtonElement;
    sb.hidden = !this.config.solar;
    sb.classList.toggle('on', solarOn);
    sb.replaceChildren(icon(solarOn ? 'mdi:white-balance-sunny' : 'mdi:solar-power-variant'), el('span', '', solarOn ? 'Wartet auf Sonne · abbrechen' : `Mit Sonne starten${this.config.solar_latest ? ` (spätestens ${this.config.solar_latest} Uhr)` : ''}`));
    sb.disabled = running || this.busy || !live || (!solarOn && (!remote || door === 'open'));
    const confirming = Date.now() - this.confirmStop < CONFIRM_MS;
    const stopBtn = n.stop as HTMLButtonElement;
    stopBtn.replaceChildren(icon('mdi:stop'), el('span', '', confirming ? 'Nochmal: stoppen' : 'Stopp'));
    stopBtn.classList.toggle('confirm', confirming);
    stopBtn.disabled = !running || this.busy || !live;
  }
}
