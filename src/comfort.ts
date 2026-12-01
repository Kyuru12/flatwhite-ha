import { el, icon, button, moreInfo } from './types';
import { FwCard, fmt } from './base';
import css from './comfort.css' with { type: 'text' };

/* ---------- Rollläden ---------- */
export interface CoversConfig { type?: string; name?: string; covers: { entity: string; name: string }[]; }
interface CoverRow { id: string; state: HTMLElement; fill: HTMLElement; up: HTMLButtonElement; stop: HTMLButtonElement; down: HTMLButtonElement; }

export class FlatwhiteCoversCard extends FwCard<CoversConfig> {
  protected get kind() { return 'covers'; }
  protected get styles() { return css; }
  private rows: CoverRow[] = [];
  private n: Record<string, HTMLElement> = {};

  protected build(card: HTMLElement) {
    const c = this.config!;
    const head = el('header');
    const titles = el('div', 'titles');
    this.n.status = el('p', 'status');
    titles.append(el('h2', '', c.name || 'Rollläden'), this.n.status);
    const all = c.covers.map((x) => x.entity).join(',');
    const ids = c.covers.map((x) => x.entity);
    this.n.allUp = button('Alle hoch', 'mdi:arrow-up', () => void this.call('cover', 'open_cover', { entity_id: ids }), 'round icon-button');
    this.n.allDown = button('Alle runter', 'mdi:arrow-down', () => void this.call('cover', 'close_cover', { entity_id: ids }), 'round icon-button');
    void all;
    head.append(titles, this.n.allUp, this.n.allDown);
    const list = el('div', 'list');
    this.rows = [];
    for (const cv of c.covers) {
      const row = el('div', 'item well');
      const name = el('button', 'item-name');
      name.type = 'button';
      name.addEventListener('click', () => moreInfo(this, cv.entity));
      const state = el('span', 'item-state');
      const titleBox = el('span', 'item-text');
      titleBox.append(el('span', 'item-title', cv.name), state);
      const glyph = el('span', 'item-icon'); glyph.append(icon('mdi:window-shutter'));
      name.append(glyph, titleBox);
      const bar = el('span', 'bar'); const fill = el('span', 'bar-fill'); bar.append(fill);
      const ctl = el('div', 'ctl');
      const up = button(`${cv.name} hoch`, 'mdi:chevron-up', () => void this.call('cover', 'open_cover', { entity_id: cv.entity }), 'mini');
      const stop = button(`${cv.name} stopp`, 'mdi:stop', () => void this.call('cover', 'stop_cover', { entity_id: cv.entity }), 'mini');
      const down = button(`${cv.name} runter`, 'mdi:chevron-down', () => void this.call('cover', 'close_cover', { entity_id: cv.entity }), 'mini');
      ctl.append(up, stop, down);
      row.append(name, bar, ctl);
      list.append(row);
      this.rows.push({ id: cv.entity, state, fill, up, stop, down });
    }
    card.append(head, list);
  }

  protected render() {
    let open = 0, moving = 0;
    for (const r of this.rows) {
      const e = this.st(r.id);
      const s = e?.state ?? 'unavailable';
      const pos = Number(e?.attributes.current_position);
      // Anzeige folgt dem Zustand; die Position nur, wenn sie zum Zustand passt.
      const openPct = s === 'closed' ? 0 : s === 'open' ? (Number.isFinite(pos) && pos > 0 ? pos : 100) : Number.isFinite(pos) ? pos : 50;
      if (s === 'open') open++;
      if (s === 'opening' || s === 'closing') moving++;
      r.state.textContent = ({ open: openPct >= 99 ? 'Offen' : `${Math.round(openPct)} % offen`, closed: 'Geschlossen', opening: 'Fährt hoch …', closing: 'Fährt runter …', unavailable: 'Nicht erreichbar' } as Record<string, string>)[s] ?? s;
      r.fill.style.width = `${Math.max(0, Math.min(100, openPct))}%`;
      const off = s === 'unavailable';
      r.up.disabled = off || s === 'opening' || (s === 'open' && openPct >= 99);
      r.down.disabled = off || s === 'closing' || s === 'closed';
      r.stop.disabled = off || !(s === 'opening' || s === 'closing');
    }
    const total = this.rows.length;
    this.n.status.textContent = moving ? `${moving} ${moving === 1 ? 'fährt' : 'fahren'} gerade` : open === 0 ? 'Alle geschlossen' : open === total ? 'Alle offen' : `${open} von ${total} offen`;
  }
}

/* ---------- Heizung ---------- */
export interface ClimateConfig { type?: string; name?: string; rooms: { entity: string; name: string }[]; }
interface ClimateRow { id: string; root: HTMLElement; current: HTMLElement; target: HTMLElement; minus: HTMLButtonElement; plus: HTMLButtonElement; flame: HTMLElement; }

export class FlatwhiteClimateCard extends FwCard<ClimateConfig> {
  protected get kind() { return 'climate'; }
  protected get styles() { return css; }
  private rows: ClimateRow[] = [];
  private pending = new Map<string, { value: number; timer: number }>();
  private status?: HTMLElement;

  protected build(card: HTMLElement) {
    const c = this.config!;
    const head = el('header');
    const titles = el('div', 'titles');
    this.status = el('p', 'status');
    titles.append(el('h2', '', c.name || 'Heizung'), this.status);
    head.append(titles);
    const list = el('div', 'list');
    this.rows = [];
    for (const rm of c.rooms) {
      const root = el('div', 'item well climate-row');
      const name = el('button', 'item-name');
      name.type = 'button';
      name.addEventListener('click', () => moreInfo(this, rm.entity));
      const flame = el('span', 'item-icon'); flame.append(icon('mdi:radiator'));
      const text = el('span', 'item-text');
      const current = el('span', 'item-state');
      text.append(el('span', 'item-title', rm.name), current);
      name.append(flame, text);
      const ctl = el('div', 'ctl');
      const minus = button(`${rm.name} kälter`, 'mdi:minus', () => this.step(rm.entity, -1), 'mini');
      const target = el('span', 'target');
      const plus = button(`${rm.name} wärmer`, 'mdi:plus', () => this.step(rm.entity, 1), 'mini');
      ctl.append(minus, target, plus);
      root.append(name, ctl);
      list.append(root);
      this.rows.push({ id: rm.entity, root, current, target, minus, plus, flame });
    }
    card.append(head, list);
  }

  private step(id: string, dir: number) {
    const e = this.st(id); if (!e) return;
    const step = Number(e.attributes.target_temp_step) >= 0.5 ? Number(e.attributes.target_temp_step) : 0.5;
    const min = Number(e.attributes.min_temp ?? 5), max = Number(e.attributes.max_temp ?? 25);
    const p = this.pending.get(id);
    const base = p ? p.value : Number(e.attributes.temperature);
    const from = Number.isFinite(base) ? base : 20;
    const value = Math.max(min, Math.min(max, Math.round((from + dir * step) / step) * step));
    if (p) clearTimeout(p.timer);
    const timer = window.setTimeout(() => {
      this.pending.delete(id);
      const data: Record<string, unknown> = { entity_id: id, temperature: value };
      if (e.state === 'off') data.hvac_mode = 'heat';
      void this.call('climate', 'set_temperature', data);
    }, 900);
    this.pending.set(id, { value, timer });
    this.render();
  }

  protected render() {
    let heating = 0;
    for (const r of this.rows) {
      const e = this.st(r.id);
      const cur = Number(e?.attributes.current_temperature);
      const p = this.pending.get(r.id);
      const tgt = p ? p.value : Number(e?.attributes.temperature);
      const off = e?.state === 'off';
      const isHeating = e?.attributes.hvac_action === 'heating';
      if (isHeating) heating++;
      r.current.textContent = `${Number.isFinite(cur) ? `${fmt(cur)} °C` : '–'}${off ? ' · aus' : isHeating ? ' · heizt' : ''}`;
      r.target.textContent = off && !p ? 'Aus' : Number.isFinite(tgt) ? `${fmt(tgt)}°` : '–';
      r.root.classList.toggle('heating', isHeating);
      r.root.classList.toggle('off', off && !p);
      r.flame.replaceChildren(icon(isHeating ? 'mdi:fire' : off ? 'mdi:radiator-off' : 'mdi:radiator'));
      const unavailable = !e || e.state === 'unavailable';
      r.minus.disabled = unavailable || off;
      r.plus.disabled = unavailable;
    }
    if (this.status) this.status.textContent = heating ? `${heating} ${heating === 1 ? 'Raum heizt' : 'Räume heizen'} gerade` : 'Alle Räume auf Temperatur';
  }
}
