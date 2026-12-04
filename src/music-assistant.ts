import type { HomeAssistant, LibraryType } from "./types.ts";
import { available, text } from "./player.ts";

export interface PlaylistTarget { entity: string; entry: string }
export type MediaType = "playlist" | "album" | "artist" | "track";
export interface LibraryItem { uri: string; name: string; image?: string; mediaType?: MediaType; subtitle?: string }
export const LIBRARY_TABS: LibraryType[] = ["playlists", "albums", "artists", "tracks"];
export const LIBRARY_PAGE_SIZE = 25;
export const mediaType=(libraryType:LibraryType):MediaType => ({playlists:"playlist",albums:"album",artists:"artist",tracks:"track"} as const)[libraryType];
export function hasMusicAssistant(hass?: HomeAssistant): boolean {
  return !!hass?.services?.music_assistant;
}
export function playlistTargets(registry: unknown, entities: string[], preferred?: string): PlaylistTarget[] {
  if (!Array.isArray(registry)) throw Error("Invalid entity registry response");
  return [...new Set([...entities, ...(preferred ? [preferred] : [])])].flatMap(entity=>{
    const row=registry.find(row=>row?.entity_id === entity && row.platform === "music_assistant" && !row.disabled_by);
    return row && typeof row.config_entry_id === "string" && row.config_entry_id ? [{entity,entry:row.config_entry_id}] : [];
  });
}
export function initialPlaylistTarget(targets: PlaylistTarget[], hass: HomeAssistant, active?: string, preferred?: string): string {
  // An explicit destination must never silently fall back to a different speaker.
  if (preferred) return targets.some(t=>t.entity === preferred) ? preferred : "";
  return targets.find(t=>t.entity === active && available(hass.states[t.entity]))?.entity
    ?? targets.find(t=>available(hass.states[t.entity]))?.entity ?? targets[0]?.entity ?? "";
}
export function libraryPage(result: unknown, libraryType: LibraryType = "playlists"): { items: LibraryItem[]; more: boolean } {
  const response=(result as {response?:{items?:unknown}})?.response;
  if (!Array.isArray(response?.items)) throw Error("Invalid Music Assistant library response");
  const items: LibraryItem[]=[];
  for (const value of response.items) {
    if (!value || value.media_type !== mediaType(libraryType) || !text(value.uri) || !text(value.name)) continue;
    if (!items.some(item=>item.uri === value.uri)) items.push(normalizeItem(value));
  }
  return {items,more:response.items.length >= LIBRARY_PAGE_SIZE};
}
export async function withTimeout<T>(operation: Promise<T>, milliseconds=15000): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try { return await Promise.race([operation,new Promise<never>((_,reject)=>{timer=setTimeout(()=>reject(Error("Music Assistant timed out")),milliseconds);})]); }
  finally { if (timer) clearTimeout(timer); }
}
export async function getLibrary(hass: HomeAssistant, target: PlaylistTarget, search: string, offset=0, libraryType: LibraryType = "playlists") {
  if (!hass.callWS) throw Error("Home Assistant connection unavailable");
  const response=await withTimeout(hass.callWS({type:"call_service",domain:"music_assistant",service:"get_library",return_response:true,
    service_data:{config_entry_id:target.entry,media_type:mediaType(libraryType),limit:LIBRARY_PAGE_SIZE,offset,order_by:"name",...(search.trim() ? {search:search.trim()} : {})}}));
  return libraryPage(response,libraryType);
}
export async function playLibraryItem(hass: HomeAssistant, target: PlaylistTarget, item: LibraryItem, libraryType: LibraryType = "playlists") {
  if (!available(hass.states[target.entity])) throw Error("Music Assistant player unavailable");
  return withTimeout(hass.callService("music_assistant","play_media",{
    entity_id:target.entity,media_id:item.uri,media_type:item.mediaType ?? mediaType(libraryType),enqueue:"replace",
  }));
}

function normalizeItem(value: Record<string, unknown>): LibraryItem {
  const artists=Array.isArray(value.artists) ? value.artists.map(a=>typeof a === "string" ? a : text(a?.name)).filter(Boolean).join(", ") : text(value.artist);
  const album=typeof value.album === "string" ? value.album : text((value.album as {name?:unknown})?.name);
  return {uri:text(value.uri),name:text(value.name),image:text(value.image) || undefined,
    mediaType:value.media_type as MediaType,subtitle:[artists,album].filter(Boolean).join(" · ") || undefined};
}
export async function searchLibrary(hass:HomeAssistant,target:PlaylistTarget,query:string,type:LibraryType) {
  if (!hass.callWS || !hass.services?.music_assistant?.search) throw Error("Search unavailable");
  const result=await withTimeout(hass.callWS<{response?:Record<string,unknown>}>({type:"call_service",domain:"music_assistant",service:"search",return_response:true,
    service_data:{config_entry_id:target.entry,name:query.trim(),media_type:mediaType(type),limit:LIBRARY_PAGE_SIZE,library_only:false}}));
  const rows=result.response?.[type];
  if (!Array.isArray(rows)) throw Error("Invalid Music Assistant search response");
  const page=libraryPage({response:{items:rows}},type);
  // Search has a per-type limit, but no offset contract. Never emulate pagination.
  return {...page,more:false,limited:rows.length>=LIBRARY_PAGE_SIZE};
}
export async function browseLibrary(hass:HomeAssistant,target:PlaylistTarget,item:LibraryItem) {
  if (!hass.callWS || (item.mediaType!=="artist" && item.mediaType!=="album")) throw Error("Item cannot be browsed");
  const result=await withTimeout(hass.callWS<{children?:unknown;not_shown?:number}>({type:"media_player/browse_media",entity_id:target.entity,
    media_content_type:item.mediaType,media_content_id:item.uri}));
  if (!Array.isArray(result.children)) throw Error("Invalid media browser response");
  const expected=item.mediaType === "artist" ? "album" : "track";
  const items:LibraryItem[]=[];
  for (const child of result.children) {
    if (!child || child.media_class!==expected || !text(child.media_content_id) || !text(child.title)) continue;
    if (!items.some(i=>i.uri===child.media_content_id)) items.push({uri:child.media_content_id,name:child.title,image:text(child.thumbnail)||undefined,mediaType:expected});
  }
  return {items,more:false,limited:!!result.not_shown};
}
