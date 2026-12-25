import { el, icon, moreInfo } from './types';
import { FwCard, power, fmt } from './base';
import css from './scenes.css' with { type: 'text' };

/* ---------- Szenen-Knöpfe ---------- */
export interface SceneItem { entity: string; name: string; icon?: string; sub?: string; confirm?: boolean; }
export interface ScenesConfig { type?: string; items: SceneItem[]; }
interface SceneNode { item: SceneItem; root: HTMLButtonElement; glyph: HTMLElement; sub: HTMLElement; armed: number; done: number; }

/** Ein Tipp startet Skript oder Szene; mit `confirm` braucht es einen zweiten Tipp. */
export class FlatwhiteScenesCard extends FwCard<ScenesConfig> {
  protected get kind() { return 'scenes'; }
  protected get styles() { return css; }
  private items: SceneNode[] = [];

  protected build(card: HTMLElement) {
    this.items = [];
    for (const item of this.config!.items || []) {
      const root = el('button', 'scene well');
      root.type = 'button';
      const glyph = el('span', 'scene-icon');
      const text = el('span', 'scene-text');
      const sub = el('span', 'scene-sub');
      text.append(el('span', 'scene-title', item.name), sub);
      root.append(glyph, text);
      const n: SceneNode = { item, root, glyph, sub, armed: 0, done: 0 };
      root.addEventListener('click', () => void this.start(n));
      card.append(root);
      this.items.push(n);
    }
  }

  private async start(n: SceneNode) {
    if (n.item.confirm && Date.now() - n.armed > 4000) {
      n.armed = Date.now(); this.update(); window.setTimeout(() => this.update(), 4100); return;
    }
    n.armed = 0; n.done = Date.now(); this.update(); window.setTimeout(() => this.update(), 3100);
    await this.call(n.item.entity.split('.')[0], 'turn_on', { entity_id: n.item.entity });
  }

  protected render() {
    for (const n of this.items) {
      const ok = this.ok(n.item.entity) || (n.item.entity.startsWith('scene.') && this.st(n.item.entity)?.state === 'unknown');
      const armed = Date.now() - n.armed < 4000, done = Date.now() - n.done < 3000;
      n.root.disabled = !ok;
      n.root.classList.toggle('armed', armed);
      n.root.classList.toggle('done', done);
      const glyph = armed || done ? 'mdi:check' : n.item.icon || 'mdi:play';
      if (n.glyph.dataset.i !== glyph) { n.glyph.dataset.i = glyph; n.glyph.replaceChildren(icon(glyph)); }
      n.sub.textContent = !ok ? 'Nicht erreichbar' : armed ? 'Nochmal tippen' : done ? 'Läuft …' : n.item.sub || '';
    }
  }
}

/* ---------- Steckdose mit Messung (nur Anzeige) ---------- */
export interface PlugConfig { type?: string; name?: string; switch: string; power: string; energy?: string; voltage?: string; }

/** Zeigt den Verbrauch. Bewusst ohne Schalter: an dieser Dose hängt der Server mit Home Assistant. */
export class FlatwhitePlugCard extends FwCard<PlugConfig> {
  protected get kind() { return 'plug'; }
  protected get styles() { return css; }
  private n: Record<string, HTMLElement> = {};

  protected build(card: HTMLElement) {
    const c = this.config!;
    const head = el('header');
    const titles = el('div', 'titles');
    this.n.status = el('p', 'status');
    titles.append(el('h2', '', c.name || 'Steckdose'), this.n.status);
    this.n.chip = el('span', 'chip well');
    head.append(titles, this.n.chip);
    const watt = el('button', 'plug-main well');
    watt.type = 'button';
    watt.setAttribute('aria-label', 'Verlauf öffnen');
    watt.addEventListener('click', () => moreInfo(this, c.power));
    const glyph = el('span', 'scene-icon'); glyph.append(icon('mdi:power-socket-de'));
    this.n.watt = el('span', 'big');
    watt.append(glyph, this.n.watt);
    card.append(head, watt);
    const facts = el('div', 'plug-facts');
    for (const [key, label, id] of [['energy', 'Gesamt', c.energy], ['voltage', 'Spannung', c.voltage]] as const) {
      if (!id) continue;
      const box = el('div', 'well plug-fact');
      this.n[key] = el('span', 'value');
      box.append(el('span', 'label', label), this.n[key]);
      facts.append(box);
    }
    if (facts.childElementCount) card.append(facts);
  }

  protected render() {
    const c = this.config!;
    const s = this.st(c.switch)?.state;
    const w = this.num(c.power);
    this.n.chip.textContent = s === 'on' ? 'An' : s === 'off' ? 'Aus' : 'Offline';
    this.n.chip.classList.toggle('warn', s !== 'on');
    this.n.status.textContent = s === 'on' ? 'Verbrauch gerade' : s === 'off' ? 'Steckdose ist aus' : 'Nicht erreichbar';
    this.n.watt.textContent = Number.isFinite(w) ? power(w / 1000) : '–';
    if (this.n.energy) { const v = this.num(c.energy); this.n.energy.textContent = Number.isFinite(v) ? `${fmt(v, 2)} kWh` : '–'; }
    if (this.n.voltage) { const v = this.num(c.voltage); this.n.voltage.textContent = Number.isFinite(v) ? `${fmt(v, 0)} V` : '–'; }
  }
}
