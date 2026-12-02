import { el, icon, moreInfo } from './types';
import { FwCard } from './base';
import css from './agenda.css' with { type: 'text' };

/* ---------- Kalender ---------- */
export interface CalendarConfig { type?: string; name?: string; calendars: { entity: string; name?: string; color?: string }[]; days?: number; max?: number; }
interface Ev { start: Date; end: Date; allDay: boolean; title: string; where?: string; color: string; cal: string; }

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
const hm = (d: Date) => new Intl.DateTimeFormat('de-DE', { hour: '2-digit', minute: '2-digit' }).format(d);

export class FlatwhiteCalendarCard extends FwCard<CalendarConfig> {
  protected get kind() { return 'calendar'; }
  protected get styles() { return css; }
  private list?: HTMLElement;
  private status?: HTMLElement;
  private events: Ev[] = [];
  private loadedAt = 0;
  private sig = '';
  private loading = false;

  protected build(card: HTMLElement) {
    const head = el('header');
    const titles = el('div', 'titles');
    this.status = el('p', 'status');
    titles.append(el('h2', '', this.config!.name || 'Termine'), this.status);
    head.append(titles);
    this.list = el('div', 'agenda');
    card.append(head, this.list);
  }

  private async load() {
    const h = this.data; const c = this.config!;
    if (!h?.callApi || this.loading) return;
    this.loading = true;
    const start = new Date(); start.setHours(0, 0, 0, 0);
    const end = new Date(start); end.setDate(end.getDate() + (c.days ?? 7));
    const out: Ev[] = [];
    const palette = ['#ff9f0a', '#5e5ce6', '#30d158', '#ff375f', '#64d2ff'];
    await Promise.all(c.calendars.map(async (cal, i) => {
      try {
        const res: any[] = await h.callApi!('GET', `calendars/${cal.entity}?start=${encodeURIComponent(start.toISOString())}&end=${encodeURIComponent(end.toISOString())}`);
        for (const e of res || []) {
          const allDay = !!e.start?.date && !e.start?.dateTime;
          const s = new Date(allDay ? `${e.start.date}T00:00:00` : e.start.dateTime);
          const en = new Date(allDay ? `${e.end.date}T00:00:00` : e.end.dateTime);
          out.push({ start: s, end: en, allDay, title: e.summary || '(ohne Titel)', where: e.location || undefined, color: cal.color || palette[i % palette.length], cal: cal.name || '' });
        }
      } catch { /* Kalender gerade nicht erreichbar */ }
    }));
    const now = Date.now();
    this.events = out.filter((e) => e.end.getTime() > now).sort((a, b) => (a.allDay === b.allDay ? 0 : a.allDay ? -1 : 1) || a.start.getTime() - b.start.getTime()).sort((a, b) => dayKey(a.start) === dayKey(b.start) ? 0 : a.start.getTime() - b.start.getTime());
    this.loadedAt = Date.now();
    this.loading = false;
    this.paint();
  }

  protected render() {
    // Neu laden, wenn sich ein Kalender-Zustand ändert, sonst alle 10 Minuten.
    const sig = this.config!.calendars.map((c) => { const e = this.st(c.entity); return `${e?.state}|${e?.attributes.message}|${e?.attributes.start_time}`; }).join(';');
    if (sig !== this.sig || Date.now() - this.loadedAt > 600000) { this.sig = sig; void this.load(); }
  }

  private paint() {
    const list = this.list!; const max = this.config!.max ?? 6;
    const today = new Date(); const tomorrow = new Date(); tomorrow.setDate(today.getDate() + 1);
    const label = (d: Date) => dayKey(d) === dayKey(today) ? 'Heute' : dayKey(d) === dayKey(tomorrow) ? 'Morgen' : new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: 'numeric', month: 'long' }).format(d);
    const shown = this.events.slice(0, max);
    const groups = new Map<string, Ev[]>();
    for (const e of shown) { const d = e.start.getTime() < today.setHours(0, 0, 0, 0) ? new Date() : e.start; const k = label(d); groups.set(k, [...(groups.get(k) || []), e]); }
    const nodes: HTMLElement[] = [];
    for (const [k, evs] of groups) {
      nodes.push(el('div', 'day', k));
      for (const e of evs) {
        const row = el('button', 'event well');
        (row as HTMLButtonElement).type = 'button';
        row.style.setProperty('--c', e.color);
        const time = el('span', 'time', e.allDay ? 'ganztägig' : hm(e.start));
        if (!e.allDay) time.append(el('small', '', hm(e.end)));
        const text = el('span', 'event-text');
        text.append(el('span', 'event-title', e.title));
        const sub = [e.where, e.cal].filter(Boolean).join(' · ');
        if (sub) text.append(el('span', 'event-sub', sub));
        row.append(el('i', 'bar'), time, text);
        if (!e.allDay && e.start.getTime() <= Date.now() && e.end.getTime() > Date.now()) row.classList.add('now');
        row.addEventListener('click', () => moreInfo(this, this.config!.calendars[0].entity));
        nodes.push(row);
      }
    }
    if (!nodes.length) { const empty = el('div', 'empty'); empty.append(icon('mdi:calendar-check-outline'), el('span', '', 'Die nächsten Tage ist nichts eingetragen')); nodes.push(empty); }
    list.replaceChildren(...nodes);
    const todayCount = this.events.filter((e) => dayKey(e.start) === dayKey(new Date()) || (e.start.getTime() < Date.now())).length;
    if (this.status) this.status.textContent = todayCount ? `${todayCount} ${todayCount === 1 ? 'Termin' : 'Termine'} heute` : this.events.length ? `Nächster: ${label(this.events[0].start)}` : 'Freie Tage';
  }
}

/* ---------- Einkaufsliste ---------- */
export interface TodoConfig { type?: string; name?: string; lists: { entity: string; name: string }[]; }
interface Item { uid: string; summary: string; status: string; }

export class FlatwhiteTodoCard extends FwCard<TodoConfig> {
  protected get kind() { return 'todo'; }
  protected get styles() { return css; }
  private active = 0;
  private items: Item[] = [];
  private sig = '';
  private n: Record<string, HTMLElement> = {};
  private pending = new Set<string>();

  protected build(card: HTMLElement) {
    const c = this.config!;
    const head = el('header');
    const titles = el('div', 'titles');
    this.n.status = el('p', 'status');
    titles.append(el('h2', '', c.name || 'Einkaufsliste'), this.n.status);
    head.append(titles);
    const tabs = el('div', 'tabs');
    c.lists.forEach((l, i) => {
      const b = el('button', 'tab', l.name) as HTMLButtonElement; b.type = 'button';
      b.addEventListener('click', () => { this.active = i; this.sig = ''; this.update(); });
      tabs.append(b);
    });
    tabs.hidden = c.lists.length < 2;
    this.n.tabs = tabs;
    const form = el('form', 'add well');
    const input = el('input') as HTMLInputElement; input.placeholder = 'Was fehlt?'; input.enterKeyHint = 'done'; input.autocomplete = 'off';
    const add = el('button', 'round') as HTMLButtonElement; add.type = 'submit'; add.setAttribute('aria-label', 'Hinzufügen'); add.append(icon('mdi:plus'));
    form.append(input, add);
    form.addEventListener('submit', (ev) => { ev.preventDefault(); const t = input.value.trim(); if (!t) return; input.value = ''; void this.call('todo', 'add_item', { entity_id: this.entityId, item: t }).then(() => this.load()); });
    this.n.list = el('div', 'items');
    card.append(head, tabs, form, this.n.list);
  }

  private get entityId() { return this.config!.lists[this.active]?.entity; }

  private async load() {
    const id = this.entityId; if (!this.data?.callWS || !id) return;
    try { const r = await this.data.callWS({ type: 'todo/item/list', entity_id: id }); this.items = r?.items ?? []; }
    catch { this.items = []; }
    this.paint();
  }

  protected render() {
    const sig = `${this.active}|${this.st(this.entityId)?.state}|${this.st(this.entityId)?.last_changed ?? ''}`;
    if (sig !== this.sig) { this.sig = sig; void this.load(); }
    [...this.n.tabs.children].forEach((b, i) => b.classList.toggle('selected', i === this.active));
  }

  private paint() {
    const open = this.items.filter((i) => i.status !== 'completed' && !this.pending.has(i.uid));
    const rows: HTMLElement[] = open.map((it) => {
      const b = el('button', 'item') as HTMLButtonElement; b.type = 'button';
      b.append(el('span', 'check'), el('span', 'item-text', it.summary));
      b.addEventListener('click', () => {
        this.pending.add(it.uid); b.classList.add('done');
        setTimeout(() => { void this.call('todo', 'update_item', { entity_id: this.entityId, item: it.uid, status: 'completed' }).then(() => { this.pending.delete(it.uid); return this.load(); }); }, 450);
      });
      return b;
    });
    if (!rows.length) { const e = el('div', 'empty'); e.append(icon('mdi:cart-check'), el('span', '', 'Alles da, nichts zu kaufen')); rows.push(e); }
    this.n.list.replaceChildren(...rows);
    this.n.status.textContent = open.length ? `${open.length} ${open.length === 1 ? 'Sache' : 'Sachen'} auf der Liste` : 'Liste ist leer';
  }
}
