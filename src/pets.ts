import { el, icon, moreInfo } from './types';
import { FwCard, when, ago, fmt } from './base';
import css from './pets.css' with { type: 'text' };
import { PET_PHOTOS, BOTH } from './pets-photos';

/** Futterautomaten (Petlibro): pro Katze Avatar, heute gefüttert, nächste Mahlzeit, Jetzt füttern. */
export interface Pet { name: string; prefix: string; avatar?: string; photo?: string; feed?: string; }
export interface PetsConfig { type?: string; name?: string; pets: Pet[]; battery_warning?: boolean; }

interface PetNodes { root: HTMLElement; img: HTMLImageElement; glyph: HTMLElement; today: HTMLElement; next: HTMLElement; last: HTMLElement; warn: HTMLElement; feed: HTMLButtonElement; armed: number; fed: number; }

export class FlatwhitePetsCard extends FwCard<PetsConfig> {
  protected get kind() { return 'pets'; }
  protected get styles() { return css; }
  private nodes: PetNodes[] = [];
  private summary?: HTMLElement;

  protected build(card: HTMLElement) {
    const head = el('header');
    const titles = el('div', 'titles');
    this.summary = el('p', 'status');
    titles.append(el('h2', '', this.config!.name || 'Katzen'), this.summary);
    const duo = el('img', 'duo') as HTMLImageElement; duo.alt = ''; duo.src = BOTH;
    head.append(titles, duo);
    const grid = el('div', 'pets-grid');
    this.nodes = [];
    for (const pet of this.config!.pets || []) {
      const p = pet.prefix;
      const root = el('div', 'pet well');
      const top = el('button', 'pet-top');
      top.type = 'button';
      top.addEventListener('click', () => moreInfo(this, `sensor.${p}_nachste_futterungszeit`));
      const avatar = el('span', 'avatar');
      const img = el('img'); img.alt = '';
      const glyph = el('span', 'avatar-glyph'); glyph.append(icon('mdi:cat'));
      img.addEventListener('error', () => { img.hidden = true; glyph.hidden = false; });
      img.addEventListener('load', () => { img.hidden = false; glyph.hidden = true; });
      avatar.append(img, glyph);
      const text = el('span', 'pet-text');
      text.append(el('span', 'pet-name', pet.name));
      const today = el('span', 'pet-today');
      text.append(today);
      top.append(avatar, text);
      const rows = el('div', 'pet-rows');
      const next = el('div', 'row');
      const last = el('div', 'row');
      rows.append(next, last);
      const warn = el('div', 'pet-warn');
      const feed = el('button', 'secondary feed') as HTMLButtonElement;
      feed.type = 'button';
      const n: PetNodes = { root, img, glyph, today, next, last, warn, feed, armed: 0, fed: 0 };
      feed.addEventListener('click', () => this.feed(pet, n));
      root.append(top, rows, warn, feed);
      grid.append(root);
      this.nodes.push(n);
    }
    card.append(head, grid);
  }

  private feed(pet: Pet, n: PetNodes) {
    const id = pet.feed || `button.${pet.prefix}_manuell_futtern`;
    if (Date.now() - n.armed > 4000) { n.armed = Date.now(); this.render(); setTimeout(() => this.render(), 4100); return; }
    n.armed = 0; n.fed = Date.now();
    void this.call('button', 'press', { entity_id: id });
    this.render();
    setTimeout(() => this.render(), 3100);
  }

  protected render() {
    let fedToday = 0;
    (this.config!.pets || []).forEach((pet, i) => {
      const n = this.nodes[i]; if (!n) return;
      const p = pet.prefix;
      const pic = pet.photo || PET_PHOTOS[p] || (this.st(pet.avatar || `image.${p}_avatar`)?.attributes.entity_picture as string | undefined);
      if (pic && n.img.getAttribute('src') !== pic) n.img.src = pic;
      if (!pic) { n.img.hidden = true; n.glyph.hidden = false; }
      const g = this.num(`sensor.${p}_heutige_futtermenge_gewicht`);
      const times = this.num(`sensor.${p}_futterzeiten_heute`);
      if (g > 0) fedToday++;
      n.today.textContent = Number.isFinite(g) ? (g > 0 ? `heute ${fmt(g, 0)} g${times > 0 ? ` · ${times}×` : ''}` : 'heute noch nichts') : '–';
      const nextT = this.st(`sensor.${p}_nachste_futterungszeit`)?.state;
      const nextG = this.num(`sensor.${p}_nachste_futtermenge_gewicht`);
      n.next.replaceChildren(icon('mdi:clock-outline'), el('span', '', nextT && when(nextT) ? `Nächste: ${when(nextT)}${Number.isFinite(nextG) ? ` · ${fmt(nextG, 0)} g` : ''}` : 'Kein Plan aktiv'));
      const lastT = this.st(`sensor.${p}_last_feed_time`)?.state;
      const lastG = this.num(`sensor.${p}_letzte_futtermenge_gewicht`);
      n.last.replaceChildren(icon('mdi:history'), el('span', '', lastT && ago(lastT) ? `Zuletzt ${ago(lastT)}${Number.isFinite(lastG) ? ` · ${fmt(lastG, 0)} g` : ''}` : '–'));
      const warns: string[] = [];
      const level = this.st(`sensor.${p}_batterielevel`)?.state;
      const bat = this.num(`sensor.${p}_batterie`);
      // Standardmäßig aus: die Automaten hängen am Netzteil, die Batterie ist nur Reserve.
      if (this.config!.battery_warning && (level === 'low' || (Number.isFinite(bat) && bat > 0 && bat < 20))) warns.push('Batterie schwach');
      const dry = this.num(`sensor.${p}_verbleibende_tage_trockenmittel`);
      if (Number.isFinite(dry) && dry <= 0) warns.push('Trockenmittel wechseln');
      n.warn.replaceChildren(...(warns.length ? [icon('mdi:alert-circle-outline'), el('span', '', warns.join(' · '))] : []));
      n.warn.hidden = !warns.length;
      const armed = Date.now() - n.armed < 4000;
      const fed = Date.now() - n.fed < 3000;
      n.feed.replaceChildren(icon(fed || armed ? 'mdi:check' : 'mdi:food-drumstick-outline'), el('span', '', fed ? 'Futter kommt' : armed ? 'Nochmal tippen zum Füttern' : 'Jetzt füttern'));
      n.feed.classList.toggle('armed', armed);
      n.feed.disabled = this.st(pet.feed || `button.${p}_manuell_futtern`)?.state === 'unavailable';
    });
    const total = (this.config!.pets || []).length;
    if (this.summary) this.summary.textContent = fedToday === total && total ? 'Alle haben heute schon gefressen' : fedToday ? `${fedToday} von ${total} heute gefüttert` : 'Heute noch keine Mahlzeit';
  }
}
