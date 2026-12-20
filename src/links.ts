import { el, icon } from './types';
import { FwCard } from './base';
import css from './links.css' with { type: 'text' };

/** Liste von Weblinks (z. B. Server-Dienste), öffnet in neuem Tab. */
export interface LinkItem { name: string; url: string; icon?: string; sub?: string; }
export interface LinksConfig { type?: string; name?: string; items: LinkItem[]; }

export class FlatwhiteLinksCard extends FwCard<LinksConfig> {
  protected get kind() { return 'links'; }
  protected get styles() { return css; }

  protected build(card: HTMLElement) {
    const c = this.config!;
    const head = el('header');
    const titles = el('div', 'titles');
    titles.append(el('h2', '', c.name || 'Dienste'), el('p', 'status', `${(c.items || []).length} Weboberflächen`));
    head.append(titles);
    const list = el('div', 'links');
    for (const it of c.items || []) {
      const a = el('a', 'link well');
      a.href = it.url; a.target = '_blank'; a.rel = 'noopener';
      const ic = el('span', 'link-icon'); ic.append(icon(it.icon || 'mdi:open-in-new'));
      const text = el('span', 'link-text');
      text.append(el('span', 'link-title', it.name), el('span', 'link-sub', it.sub || it.url.replace(/^https?:\/\//, '')));
      const go = el('span', 'link-go'); go.append(icon('mdi:arrow-top-right'));
      a.append(ic, text, go);
      list.append(a);
    }
    card.append(head, list);
  }

  protected render() {}
}

/** Eingebettete Webseite (z. B. BlueMap). */
export interface FrameConfig { type?: string; name?: string; url: string; height?: number; sub?: string; }

export class FlatwhiteFrameCard extends FwCard<FrameConfig> {
  protected get kind() { return 'frame'; }
  protected get styles() { return css; }

  protected build(card: HTMLElement) {
    const c = this.config!;
    const head = el('header');
    const titles = el('div', 'titles');
    titles.append(el('h2', '', c.name || 'Webseite'), el('p', 'status', c.sub || ''));
    const open = el('a', 'chip well', 'Öffnen');
    open.href = c.url; open.target = '_blank'; open.rel = 'noopener';
    head.append(titles, open);
    const wrap = el('div', 'frame-wrap');
    wrap.style.height = `${c.height || 520}px`;
    const f = el('iframe');
    f.src = c.url; f.loading = 'lazy'; f.title = c.name || 'Webseite';
    f.setAttribute('allow', 'fullscreen');
    wrap.append(f);
    card.append(head, wrap);
  }

  protected render() {}
}
