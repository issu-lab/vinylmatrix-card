import { LitElement, html, nothing, type PropertyValues } from "lit";
import { live } from "lit/directives/live.js";
import type { Config, HomeAssistant, LibraryType } from "./types.ts";
import { labels, type Label } from "./i18n.ts";
import { available, artworkUrl, text } from "./player.ts";
import { getLibrary, searchLibrary, browseLibrary, initialPlaylistTarget, playlistTargets, playLibraryItem, withTimeout, LIBRARY_PAGE_SIZE, LIBRARY_TABS, type LibraryItem, type PlaylistTarget } from "./music-assistant.ts";
import { playlistStyles } from "./playlist-styles.ts";
const listIcon=()=>html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h12M3 11h12M3 16h7M18 8v10"/><path d="M18 8l4 1"/><ellipse cx="15.5" cy="18" rx="2.5" ry="2"/></svg>`;
export class VinylMatrixPlaylists extends LitElement {
  static styles=playlistStyles;
  static properties={hass:{attribute:false},config:{attribute:false},activeEntity:{attribute:false},
    open:{type:Boolean,reflect:true},loading:{state:true},starting:{type:Boolean,reflect:true},targets:{state:true},selected:{state:true},items:{state:true},draft:{state:true},more:{state:true},error:{state:true},failedImages:{state:true},tab:{state:true},scope:{state:true},path:{state:true},limited:{state:true}};
  hass?: HomeAssistant;
  config?: Config;
  activeEntity?: string;
  private open=false;
  private loading=false;
  private starting=false;
  private targets: PlaylistTarget[]=[];
  private selected="";
  private items: LibraryItem[]=[];
  private draft="";
  private search="";
  private more=false;
  private offset=0;
  private error: Label | ""="";
  private generation=0;
  private failedImages=new Set<string>();
  private tab:LibraryType="playlists";
  private scope:"library"|"all"="library";
  private path:LibraryItem[]=[];
  private limited=false;
  private get target() { return this.targets.find(t=>t.entity === this.selected); }
  private get parent() { return this.path.at(-1); }
  private get needsQuery() { return this.scope === "all" && !this.search && !this.parent; }
  private reset() { this.generation++;this.open=false;this.loading=false;this.starting=false;this.items=[];this.path=[];this.error="";this.more=false;this.limited=false; }
  protected willUpdate(changes:PropertyValues) {
    const old=changes.get("hass") as HomeAssistant | undefined;
    if (changes.has("config")) {
      const previous=changes.get("config") as Config | undefined;
      if (!previous || previous.library_type!==this.config?.library_type) this.tab=this.config?.library_type ?? "playlists";
      this.reset();
    } else if (old && old.connection !== this.hass?.connection) this.reset();
  }
  protected updated(changes:PropertyValues) {
    if (changes.has("open")) this.dispatchEvent(new CustomEvent('playlist-open-changed',{detail:this.open}));
  }
  disconnectedCallback() { super.disconnectedCallback();this.reset(); }
  async toggle() {
    if (this.starting) return;
    if (this.open) { this.reset();return; }
    this.open=true;this.draft="";this.search="";this.failedImages=new Set();
    await this.discover();
    if (this.open) { await this.updateComplete;this.renderRoot.querySelector<HTMLInputElement>('input[type=search]')?.focus(); }
  }
  private async discover() {
    const hass=this.hass, config=this.config, id=++this.generation;
    this.loading=true;this.error="";this.items=[];this.targets=[];this.selected="";this.more=false;
    try {
      if (!hass?.callWS || !hass.services?.music_assistant?.get_library || !hass.services?.music_assistant?.play_media) throw Error("Music Assistant actions unavailable");
      const registry=await withTimeout(hass.callWS({type:"config/entity_registry/list"}));
      if (id !== this.generation || !this.open) return;
      this.targets=playlistTargets(registry,config?.entities ?? (config?.entity ? [config.entity] : []),config?.playlist_entity);
      this.selected=initialPlaylistTarget(this.targets,hass,this.activeEntity,config?.playlist_entity);
      if (!this.selected) { this.error="playlistNoTarget";return; }
      await this.load();
    } catch { if(id === this.generation) this.error="playlistConnectError"; }
    finally { if(id === this.generation) this.loading=false; }
  }
  private async load(append=false) {
    const target=this.target, hass=this.hass;
    if (!target || !hass || this.starting) return;
    const id=++this.generation,offset=append ? this.offset+LIBRARY_PAGE_SIZE : 0;
    this.loading=true;this.error="";this.limited=false;
    if (!append) {this.items=[];this.more=false;this.offset=0;this.search=this.draft.trim();}
    try {
      if (this.needsQuery) return;
      if (!this.parent && this.scope === "all" && !hass.services?.music_assistant?.search) {this.error="searchUnavailable";return;}
      const result=this.parent ? await browseLibrary(hass,target,this.parent)
        : this.scope === "all" ? await searchLibrary(hass,target,this.search,this.tab)
        : await getLibrary(hass,target,this.search,offset,this.tab);
      if (id !== this.generation || !this.open) return;
      this.items=append ? [...this.items,...result.items.filter(item=>!this.items.some(old=>old.uri === item.uri))] : result.items;
      this.offset=offset;this.more=result.more;this.limited="limited" in result && !!result.limited;
    } catch { if(id === this.generation) this.error="libraryLoadError"; }
    finally { if(id === this.generation) this.loading=false; }
  }
  private async switchTab(tab:LibraryType) {
    if(this.starting) return;
    this.tab=tab;this.path=[];
    await this.load();
  }
  private async tabKey(e:KeyboardEvent) {
    if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key) || this.starting) return;
    e.preventDefault();
    const index=LIBRARY_TABS.indexOf(this.tab);
    const next=e.key === "Home" ? 0 : e.key === "End" ? 3 : (index+(e.key === "ArrowRight" ? 1 : 3))%4;
    void this.switchTab(LIBRARY_TABS[next]);
    await this.updateComplete;
    this.renderRoot.querySelector<HTMLButtonElement>(`#tab-${this.tab}`)?.focus();
  }
  private async choose(item:LibraryItem) {
    if (this.loading || this.starting || !this.items.some(row=>row.uri===item.uri)) return;
    if (item.mediaType === "artist" || item.mediaType === "album") {
      this.path=[...this.path,item];await this.load();
      await this.updateComplete;this.renderRoot.querySelector<HTMLButtonElement>('.back')?.focus();
    } else await this.start(item);
  }
  private async back() {
    if(this.starting) return;
    const previous=this.parent;
    this.path=this.path.slice(0,-1);await this.load();await this.updateComplete;
    const row=[...this.renderRoot.querySelectorAll<HTMLButtonElement>('.playlist')].find(button=>button.dataset.uri===previous?.uri);
    (row ?? this.renderRoot.querySelector<HTMLButtonElement>(`#tab-${this.tab}`))?.focus();
  }
  private async start(item:LibraryItem) {
    const target=this.target,hass=this.hass;
    if (!target || !hass || this.loading || this.starting || !available(hass.states[target.entity]) ||
      !(this.items.some(row=>row.uri === item.uri) || (this.parent?.uri===item.uri && item.mediaType === "album"))) return;
    const id=++this.generation;
    this.starting=true;
    this.error="";
    this.open=false;
    this.dispatchEvent(new CustomEvent("playlist-focus-toggle"));
    try {
      await playLibraryItem(hass,target,item,this.tab);
      if (id === this.generation) this.reset();
    } catch {
      // Keep the original destination and results for recovery. Never replay automatically.
      if (id !== this.generation) return;
      this.starting=false;
      this.error="playlistPlayError";
      this.open=true;
    }
  }
  protected render() {
    const t=labels(this.config,this.hass), unavailable=!available(this.hass?.states[this.selected]);
    if (this.starting) return html`<p class="status" role="status">${t.playlistStarting}</p>`;
    const title=t[this.tab];
    return html`${this.open ? html`<section class="panel" id="playlist-panel" role="region" aria-label=${t.library} @keydown=${(e:KeyboardEvent)=>{if(e.key === "Escape"){e.stopPropagation();this.reset();this.dispatchEvent(new CustomEvent('playlist-focus-toggle'));}}}>
        <h3>Music Assistant</h3>
        ${this.targets.length ? html`<label for="playlist-player">${t.playlistPlayer}</label><select id="playlist-player" .value=${live(this.selected)} ?disabled=${this.starting}
          @change=${(e:Event)=>{this.selected=(e.target as HTMLSelectElement).value;this.draft="";this.path=[];void this.load();}}>
          ${!this.selected ? html`<option value="">${t.choosePlayer}</option>` : nothing}
          ${this.targets.map(target=>html`<option value=${target.entity}>${text(this.hass?.states[target.entity]?.attributes.friendly_name) || target.entity} · ${target.entity}</option>`)}
        </select>` : nothing}
        ${this.selected ? html`<div class="tabs" role="tablist" aria-label=${t.library} @keydown=${this.tabKey}>
          ${LIBRARY_TABS.map(tab=>html`<button role="tab" id=${`tab-${tab}`} aria-controls="library-results" aria-selected=${tab===this.tab} tabindex=${tab===this.tab ? 0 : -1} ?disabled=${this.starting} @click=${()=>this.switchTab(tab)}>${t[tab]}</button>`)}
        </div>
        <form @submit=${(e:Event)=>{e.preventDefault();this.path=[];void this.load();}}><input type="search" aria-label=${t.librarySearch} placeholder=${t.librarySearch} .value=${live(this.draft)} ?disabled=${this.starting} @input=${(e:Event)=>{this.draft=(e.target as HTMLInputElement).value;}}/><button aria-label=${t.librarySearch} ?disabled=${this.starting}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg></button></form>
        <div class="scope"><label for="library-scope">${t.libraryScope}</label><select id="library-scope" .value=${live(this.scope)} ?disabled=${this.starting} @change=${(e:Event)=>{this.scope=(e.target as HTMLSelectElement).value === "all" ? "all" : "library";this.path=[];void this.load();}}><option value="library">${t.myLibrary}</option><option value="all">${t.allServices}</option></select></div>
        <p class="hint">${t.libraryHint}</p>${unavailable ? html`<p class="status">${t.unavailable}</p>` : nothing}` : nothing}
        <div id="library-results" role="tabpanel" aria-labelledby=${`tab-${this.tab}`} aria-busy=${this.loading}>
        ${this.parent ? html`<div class="detail"><button class="back" ?disabled=${this.starting} @click=${this.back}>← ${t.back}</button><h4>${this.parent.name}</h4>
          ${this.parent.mediaType === "album" ? html`<button class="play-album" ?disabled=${this.loading || this.starting || unavailable} @click=${()=>this.start(this.parent!)}>▶ ${t.playAlbum}</button>` : nothing}</div>` : nothing}
        ${this.error ? html`<p class="status error" role="alert">${t[this.error]}</p><button class="retry" ?disabled=${this.loading || this.starting} @click=${()=>this.error === "playlistConnectError" || this.error === "playlistNoTarget" ? this.discover() : this.load()}>${t.retry}</button>` : nothing}
        <div role="status" aria-live="polite">${this.loading ? html`<p class="status">${t.libraryLoading}</p>` : nothing}</div>
        ${!this.loading && !this.error && this.selected && !this.items.length ? html`<p class="status">${this.needsQuery ? t.searchPrompt : t.libraryEmpty}</p>` : nothing}
        <ul aria-label=${this.parent?.name ?? title}>${this.items.map(item=>{
          const image=artworkUrl(item.image,path=>this.hass?.hassUrl?.(path) ?? path), browsable=item.mediaType === "artist" || item.mediaType === "album";
          return html`<li><button class="playlist" data-uri=${item.uri} title=${item.name} aria-label=${`${browsable ? t.browse : t.play}: ${item.name}`} ?disabled=${this.loading || this.starting || (!browsable && unavailable)} @click=${()=>this.choose(item)}>
            <span class="art">${image && !this.failedImages.has(image) ? html`<img src=${image} alt="" loading="lazy" referrerpolicy="no-referrer" @error=${()=>{this.failedImages=new Set([...this.failedImages,image]);}}/>` : listIcon()}</span><span class="text"><span class="name">${item.name}</span>${item.subtitle ? html`<span class="subtitle">${item.subtitle}</span>` : nothing}</span>
            ${browsable ? html`<span aria-hidden="true">›</span>` : html`<svg class="play" viewBox="0 0 16 16" aria-hidden="true"><path d="m5 2 8 6-8 6Z"/></svg>`}
          </button></li>`;
        })}</ul>
        ${this.limited ? html`<p class="status">${this.parent ? t.browseTruncated : t.searchLimited}</p>` : nothing}
        ${this.more ? html`<button class="more" ?disabled=${this.loading || this.starting} @click=${()=>this.load(true)}>${t.loadMore}</button>` : nothing}
        </div>
      </section>` : nothing}`;
  }
}
if(!customElements.get("vinylmatrix-playlists")) customElements.define("vinylmatrix-playlists",VinylMatrixPlaylists);
