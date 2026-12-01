import { el, emitError, type Hass, type Entity } from './types';
import glass from './glass.css' with { type: 'text' };
import baseCss from './fw.css' with { type: 'text' };

/** Gemeinsame Basis für die eigenen Karten (Energie, Katzen, Rollläden, Heizung, Roborock). */
export abstract class FwCard<C extends object> extends HTMLElement {
  protected root = this.attachShadow({ mode: 'open' });
  protected config?: C;
  protected data?: Hass;
  protected card?: HTMLElement;
  protected busy = false;

  static get observedAttributes() { return ['appearance']; }
  attributeChangedCallback() { this.applyAppearance(); }

  protected abstract get kind(): string;
  protected abstract get styles(): string;
  protected abstract build(card: HTMLElement): void;
  protected abstract render(): void;

  setConfig(config: C) { this.config = { ...config }; this.card = undefined; this.mount(); this.update(); }
  set hass(value: Hass) { this.data = value; this.update(); }
  get hass() { return this.data as Hass; }
  connectedCallback() { this.mount(); this.update(); }
  getCardSize() { return 5; }

  private mount() {
    if (this.card || !this.config) return;
    const style = el('style');
    style.textContent = baseCss + this.styles + glass;
    const card = el('article', `fw ${this.kind} light`);
    this.card = card;
    this.build(card);
    this.root.replaceChildren(style, card);
    this.applyAppearance();
  }
  protected update() { if (this.card && this.data) this.render(); }
  private applyAppearance() {
    if (!this.card) return;
    const dark = this.getAttribute('appearance') === 'dark';
    this.card.classList.toggle('dark', dark);
    this.card.classList.toggle('light', !dark);
  }
  protected st(id?: string): Entity | undefined { return id ? this.data?.states[id] : undefined; }
  protected num(id?: string) { const v = Number.parseFloat(this.st(id)?.state ?? ''); return Number.isFinite(v) ? v : NaN; }
  protected ok(id?: string) { const s = this.st(id)?.state; return !!s && s !== 'unavailable' && s !== 'unknown'; }
  protected async call(domain: string, service: string, data: Record<string, unknown>) {
    if (!this.data) return;
    try { await this.data.callService(domain, service, data); }
    catch (err) { emitError(this, `Das hat nicht geklappt: ${(err as Error)?.message || 'bitte nochmal versuchen'}`); }
  }
}

const de = () => new Intl.NumberFormat('de-DE', { maximumFractionDigits: 1, minimumFractionDigits: 0 });
export function fmt(value: number, digits = 1) {
  return new Intl.NumberFormat('de-DE', { maximumFractionDigits: digits, minimumFractionDigits: 0 }).format(value);
}
/** Leistung hübsch: unter 1 kW in W, sonst kW mit Komma. */
export function power(kw: number) {
  if (!Number.isFinite(kw)) return '–';
  const a = Math.abs(kw);
  return a < 1 ? `${Math.round(a * 1000)} W` : `${de().format(a)} kW`;
}
export function timeOf(iso?: string) {
  const d = new Date(iso ?? '');
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat('de-DE', { hour: '2-digit', minute: '2-digit' }).format(d);
}
export function ago(iso?: string) {
  const d = new Date(iso ?? '');
  if (Number.isNaN(d.getTime())) return '';
  const m = Math.round((Date.now() - d.getTime()) / 60000);
  if (m < 1) return 'gerade eben';
  if (m < 60) return `vor ${m} Min.`;
  const h = Math.round(m / 60);
  if (h < 24) return `vor ${h} Std.`;
  const days = Math.round(h / 24);
  return days === 1 ? 'gestern' : `vor ${days} Tagen`;
}
/** Uhrzeit, mit "morgen"/Wochentag wenn nicht heute. */
export function when(iso?: string) {
  const d = new Date(iso ?? '');
  if (Number.isNaN(d.getTime())) return '';
  const t = timeOf(iso);
  const today = new Date();
  const tomorrow = new Date(); tomorrow.setDate(today.getDate() + 1);
  if (d.toDateString() === today.toDateString()) return `${t} Uhr`;
  if (d.toDateString() === tomorrow.toDateString()) return `morgen ${t}`;
  return `${new Intl.DateTimeFormat('de-DE', { weekday: 'short' }).format(d)} ${t}`;
}
