import { el, icon, moreInfo } from './types';
import { FwCard, power, fmt } from './base';
import css from './energy.css' with { type: 'text' };

/** PV-Anlage mit Speicher (z. B. SigenStor): Energiefluss Sonne/Netz/Akku/Haus und Tageswerte. */
export interface EnergyConfig {
  type?: string;
  name?: string;
  soc: string;            // Akku-Ladestand %
  pv: string;             // PV-Leistung kW
  load: string;           // Hausverbrauch kW
  grid_import: string;    // Netzbezug kW
  grid_export: string;    // Einspeisung kW
  battery: string;        // Akkuleistung kW (+ = laden)
  battery_invert?: boolean;
  pv_today?: string; load_today?: string; import_today?: string; export_today?: string;
}

type Node = 'pv' | 'grid' | 'battery';
const POS: Record<Node | 'home', [number, number]> = { pv: [50, 16], grid: [14, 56], battery: [86, 56], home: [50, 84] };

export class FlatwhiteEnergyCard extends FwCard<EnergyConfig> {
  protected get kind() { return 'energy'; }
  protected get styles() { return css; }
  private n: Record<string, HTMLElement> = {};
  private lines: Partial<Record<Node, SVGPathElement>> = {};

  protected build(card: HTMLElement) {
    const c = this.config!;
    const head = el('header');
    const titles = el('div', 'titles');
    this.n.title = el('h2', '', c.name || 'Energie');
    this.n.status = el('p', 'status');
    titles.append(this.n.title, this.n.status);
    this.n.autarky = el('span', 'chip');
    head.append(titles, this.n.autarky);

    const flow = el('div', 'flow');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.classList.add('wires');
    for (const k of ['pv', 'grid', 'battery'] as Node[]) {
      const [x, y] = POS[k]; const [hx, hy] = POS.home;
      const base = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const d = k === 'pv' ? `M${x} ${y} L${hx} ${hy}` : `M${x} ${y} Q${x} ${hy} ${hx} ${hy}`;
      base.setAttribute('d', d); base.classList.add('wire');
      const live = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      live.setAttribute('d', d); live.classList.add('pulse', `pulse-${k}`);
      svg.append(base, live);
      this.lines[k] = live;
    }
    flow.append(svg);
    const node = (key: string, glyph: string, label: string, entity: string) => {
      const b = el('button', `node node-${key}`);
      b.type = 'button';
      const [x, y] = POS[key as Node | 'home'];
      b.style.left = `${x}%`; b.style.top = `${y}%`;
      const bubble = el('span', 'bubble');
      bubble.append(icon(glyph));
      const value = el('span', 'node-value');
      const sub = el('span', 'node-label', label);
      b.append(bubble, value, sub);
      b.addEventListener('click', () => moreInfo(this, entity));
      this.n[`${key}Value`] = value; this.n[`${key}Label`] = sub; this.n[key] = b;
      flow.append(b);
    };
    node('pv', 'mdi:solar-power-variant', 'Sonne', c.pv);
    node('grid', 'mdi:transmission-tower', 'Netz', c.grid_import);
    node('battery', 'mdi:home-battery-outline', 'Akku', c.soc);
    node('home', 'mdi:home-outline', 'Haus', c.load);
    // Ladestand als Ring um den Akku
    const ring = el('span', 'soc-ring');
    this.n.battery.querySelector('.bubble')!.append(ring);
    this.n.ring = ring;

    const stats = el('div', 'stats');
    const stat = (key: string, label: string, entity?: string) => {
      if (!entity) return;
      const s = el('button', 'stat well');
      s.type = 'button';
      s.append(el('span', 'label', label), (this.n[key] = el('span', 'value')));
      s.addEventListener('click', () => moreInfo(this, entity));
      stats.append(s);
    };
    stat('pvToday', 'PV heute', c.pv_today);
    stat('loadToday', 'Verbrauch', c.load_today);
    stat('importToday', 'Bezug', c.import_today);
    stat('exportToday', 'Einspeisung', c.export_today);
    card.append(head, flow, stats);
  }

  protected render() {
    const c = this.config!;
    const pv = Math.max(0, this.num(c.pv) || 0);
    const load = Math.max(0, this.num(c.load) || 0);
    const imp = Math.max(0, this.num(c.grid_import) || 0);
    const exp = Math.max(0, this.num(c.grid_export) || 0);
    let bat = this.num(c.battery) || 0; if (c.battery_invert) bat = -bat;
    const soc = this.num(c.soc);

    this.n.pvValue.textContent = power(pv);
    this.n.homeValue.textContent = power(load);
    this.n.gridValue.textContent = imp > 0.01 ? power(imp) : exp > 0.01 ? power(exp) : '0 W';
    this.n.gridLabel.textContent = imp > 0.01 ? 'Bezug' : exp > 0.01 ? 'Einspeisung' : 'Netz';
    this.n.batteryValue.textContent = Number.isFinite(soc) ? `${Math.round(soc)} %` : '–';
    this.n.batteryLabel.textContent = bat > 0.01 ? `lädt ${power(bat)}` : bat < -0.01 ? `liefert ${power(bat)}` : 'Akku';
    this.n.ring.style.setProperty('--soc', `${Number.isFinite(soc) ? soc : 0}`);

    const flows: [Node, number, boolean][] = [['pv', pv, false], ['grid', imp > 0.01 ? imp : exp, exp > 0.01 && imp <= 0.01], ['battery', Math.abs(bat), bat > 0.01]];
    for (const [k, value, reverse] of flows) {
      const line = this.lines[k]!;
      const active = value > 0.01;
      line.classList.toggle('on', active);
      line.classList.toggle('reverse', reverse);
      // Mehr Leistung = schnellerer Fluss
      line.style.setProperty('--dur', `${Math.max(.6, 3.2 - Math.min(value, 6) * .45)}s`);
      this.n[k].classList.toggle('active', active);
    }
    this.n.home.classList.toggle('active', load > 0.01);

    this.n.status.textContent = pv > 0.05
      ? (exp > 0.05 ? `Sonne liefert ${power(pv)} · ${power(exp)} gehen ins Netz` : `Sonne liefert ${power(pv)}`)
      : imp > 0.05 ? `Haus braucht ${power(load)}, ${power(imp)} aus dem Netz` : bat < -0.05 ? `Akku versorgt das Haus` : 'Gerade ruhig';

    const lt = this.num(c.load_today), it = this.num(c.import_today);
    if (Number.isFinite(lt) && Number.isFinite(it) && lt > 0.1) {
      const aut = Math.max(0, Math.min(100, Math.round((1 - it / lt) * 100)));
      this.n.autarky.textContent = `${aut} % autark heute`;
      this.n.autarky.hidden = false;
    } else this.n.autarky.hidden = true;

    const kwh = (id?: string) => { const v = this.num(id); return Number.isFinite(v) ? `${fmt(v, v < 10 ? 1 : 0)} kWh` : '–'; };
    if (this.n.pvToday) this.n.pvToday.textContent = kwh(c.pv_today);
    if (this.n.loadToday) this.n.loadToday.textContent = kwh(c.load_today);
    if (this.n.importToday) this.n.importToday.textContent = kwh(c.import_today);
    if (this.n.exportToday) this.n.exportToday.textContent = kwh(c.export_today);
  }
}
