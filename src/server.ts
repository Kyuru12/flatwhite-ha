import { el, icon, moreInfo } from './types';
import { FwCard, fmt } from './base';
import css from './server.css' with { type: 'text' };

/**
 * Homeserver-Karte (Proxmox-VE-Integration): Server online, Laufzeit, CPU, RAM,
 * Speicherplätze und die VMs/Container mit Status. Alle Teile sind optional.
 * Entitäten werden über Präfixe gefunden, z. B. prefix "fiktiv_pve" →
 * sensor.fiktiv_pve_cpu_auslastung, sensor.fiktiv_pve_arbeitsspeicher_auslastung,
 * sensor.fiktiv_pve_betriebszeit, binary_sensor.fiktiv_pve_status.
 */
export interface ServerGuest { prefix: string; name: string; icon?: string; }
export interface ServerStorage { prefix: string; name: string; }
export interface ServerConfig {
  type?: string;
  name?: string;
  prefix: string;
  guests?: ServerGuest[];
  storage?: ServerStorage[];
}

interface Meter { root: HTMLElement; value: HTMLElement; fill: HTMLElement; sub?: HTMLElement; }
interface GuestRow { g: ServerGuest; row: HTMLElement; state: HTMLElement; dot: HTMLElement; }

export class FlatwhiteServerCard extends FwCard<ServerConfig> {
  protected get kind() { return 'server'; }
  protected get styles() { return css; }
  private n: Record<string, HTMLElement> = {};
  private meters: Record<string, Meter> = {};
  private storage: { s: ServerStorage; m: Meter }[] = [];
  private guests: GuestRow[] = [];

  private ent(prefix: string, suffix: string, domain = 'sensor') { return `${domain}.${prefix}_${suffix}`; }

  private meter(label: string, glyph: string, entity: string): Meter {
    const root = el('button', 'meter well');
    root.type = 'button';
    root.addEventListener('click', () => moreInfo(this, entity));
    const top = el('span', 'meter-top');
    const ic = el('span', 'meter-icon'); ic.append(icon(glyph));
    top.append(ic, el('span', 'label', label));
    const value = el('span', 'value meter-value', '–');
    const bar = el('span', 'mbar'); const fill = el('span', 'mbar-fill'); bar.append(fill);
    root.append(top, value, bar);
    return { root, value, fill };
  }

  protected build(card: HTMLElement) {
    const c = this.config!;
    this.meters = {}; this.storage = []; this.guests = [];
    const head = el('header');
    const titles = el('div', 'titles');
    this.n.status = el('p', 'status');
    titles.append(el('h2', '', c.name || 'Homeserver'), this.n.status);
    this.n.badge = el('span', 'chip well online');
    head.append(titles, this.n.badge);

    const grid = el('div', 'meters');
    this.meters.cpu = this.meter('Prozessor', 'mdi:cpu-64-bit', this.ent(c.prefix, 'cpu_auslastung'));
    this.meters.ram = this.meter('Arbeitsspeicher', 'mdi:memory', this.ent(c.prefix, 'arbeitsspeicher_auslastung'));
    grid.append(this.meters.cpu.root, this.meters.ram.root);

    for (const s of c.storage ?? []) {
      const m = this.meter(s.name, 'mdi:harddisk', this.ent(s.prefix, 'speicherauslastung_in_prozent'));
      m.sub = el('span', 'meter-sub');
      m.root.append(m.sub);
      grid.append(m.root);
      this.storage.push({ s, m });
    }

    const list = el('div', 'guests');
    for (const g of c.guests ?? []) {
      const row = el('button', 'guest well');
      row.type = 'button';
      row.addEventListener('click', () => moreInfo(this, this.ent(g.prefix, 'status')));
      const gi = el('span', 'guest-icon'); gi.append(icon(g.icon || 'mdi:server'));
      const text = el('span', 'guest-text');
      const state = el('span', 'guest-state');
      text.append(el('span', 'guest-title', g.name), state);
      const dot = el('span', 'dot');
      row.append(gi, text, dot);
      list.append(row);
      this.guests.push({ g, row, state, dot });
    }
    card.append(head, grid);
    if (this.guests.length) card.append(el('p', 'section', 'Läuft darauf'), list);
  }

  private setMeter(m: Meter, pct: number, text?: string) {
    const ok = Number.isFinite(pct);
    m.value.textContent = text ?? (ok ? `${fmt(pct, pct < 10 ? 1 : 0)} %` : '–');
    m.fill.style.width = `${ok ? Math.max(2, Math.min(100, pct)) : 0}%`;
    m.root.classList.toggle('hot', ok && pct >= 85);
    m.root.classList.toggle('warm', ok && pct >= 70 && pct < 85);
  }

  private since(iso?: string) {
    const d = new Date(iso ?? '');
    if (Number.isNaN(d.getTime())) return '';
    const min = Math.max(0, Math.round((Date.now() - d.getTime()) / 60000));
    if (min < 60) return `läuft seit ${min} Min.`;
    const h = Math.round(min / 60);
    if (h < 48) return `läuft seit ${h} Std.`;
    return `läuft seit ${Math.round(h / 24)} Tagen`;
  }

  protected render() {
    const c = this.config!;
    const online = this.st(this.ent(c.prefix, 'status', 'binary_sensor'))?.state === 'on'
      || this.st(this.ent(c.prefix, 'status'))?.state === 'online';
    const up = this.st(this.ent(c.prefix, 'betriebszeit'))?.state;
    this.n.badge.textContent = online ? 'Online' : 'Offline';
    this.n.badge.classList.toggle('online', online);
    this.n.badge.classList.toggle('offline', !online);

    const cpu = this.num(this.ent(c.prefix, 'cpu_auslastung'));
    const ram = this.num(this.ent(c.prefix, 'arbeitsspeicher_auslastung'));
    const ramMax = this.num(this.ent(c.prefix, 'maximale_arbeitsspeicher_auslastung'));
    this.setMeter(this.meters.cpu, cpu);
    this.setMeter(this.meters.ram, ram, Number.isFinite(ram) && Number.isFinite(ramMax)
      ? `${fmt(ram * ramMax / 100, 1)} von ${fmt(ramMax, 0)} GB` : undefined);

    let warn = '';
    for (const { s, m } of this.storage) {
      const pct = this.num(this.ent(s.prefix, 'speicherauslastung_in_prozent'));
      const free = this.num(this.ent(s.prefix, 'verfugbarer_speicherplatz'));
      this.setMeter(m, pct);
      if (m.sub) m.sub.textContent = Number.isFinite(free) ? `${fmt(free, 0)} GB frei` : '';
      if (Number.isFinite(pct) && pct >= 85) warn = `${s.name} fast voll`;
    }

    let running = 0;
    for (const r of this.guests) {
      const s = this.st(this.ent(r.g.prefix, 'status'))?.state ?? 'unavailable';
      const on = s === 'running';
      if (on) running++;
      const gcpu = this.num(this.ent(r.g.prefix, 'cpu_auslastung'));
      const gram = this.num(this.ent(r.g.prefix, 'arbeitsspeicher_auslastung'));
      r.state.textContent = on
        ? [Number.isFinite(gcpu) ? `CPU ${fmt(gcpu, gcpu < 10 ? 1 : 0)} %` : '', Number.isFinite(gram) ? `RAM ${fmt(gram, 0)} %` : ''].filter(Boolean).join(' · ') || 'Läuft'
        : ({ stopped: 'Gestoppt', paused: 'Pausiert', unavailable: 'Nicht erreichbar' } as Record<string, string>)[s] ?? s;
      r.row.classList.toggle('on', on);
      r.dot.classList.toggle('on', on);
    }

    const parts = [online ? this.since(up) : 'nicht erreichbar'];
    if (this.guests.length) parts.push(`${running} von ${this.guests.length} Diensten aktiv`);
    if (warn) parts.push(warn);
    this.n.status.textContent = parts.filter(Boolean).join(' · ');
  }
}
