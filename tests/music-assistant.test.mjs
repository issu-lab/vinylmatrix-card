import test from 'node:test';
import assert from 'node:assert/strict';
import { browseLibrary, searchLibrary, getLibrary, initialPlaylistTarget, libraryPage, playlistTargets, playLibraryItem, withTimeout } from '../src/music-assistant.ts';
import { normalizeConfig } from '../src/player.ts';
const a='media_player.room',b='media_player.office';
const targets=[{entity:a,entry:'server-a'},{entity:b,entry:'server-b'}];
const hass={states:{[a]:{state:'playing'},[b]:{state:'idle'}}};
test('playlist destinations use integration registry ownership, never friendly names',()=>{
 const registry=[{entity_id:a,platform:'music_assistant',config_entry_id:'server-a'}, {entity_id:b,platform:'other',config_entry_id:'server-b'}, {entity_id:'media_player.disabled',platform:'music_assistant',config_entry_id:'server-a',disabled_by:'user'}];
 assert.deepEqual(playlistTargets(registry,[a,b,a,'media_player.disabled']),[targets[0]]);
 assert.deepEqual(playlistTargets(registry,[],a),[targets[0]]);
 assert.throws(()=>playlistTargets({},[a]));
});
test('initial target prefers explicit choice then active MA player and never redirects invalid explicit choice',()=>{
 assert.equal(initialPlaylistTarget(targets,hass,b),b);
 assert.equal(initialPlaylistTarget(targets,hass,b,a),a);
 assert.equal(initialPlaylistTarget(targets,hass,a,'media_player.missing'),'');
 assert.equal(initialPlaylistTarget(targets,{states:{[a]:{state:'unavailable'},[b]:{state:'idle'}}},a),b);
});
test('library response uses the WebSocket response envelope and top-level image',()=>{
 const item={media_type:'playlist',uri:'library://playlist/1',name:'Evening',image:'/api/cover'};
 assert.deepEqual(libraryPage({response:{items:[item,item,{...item,media_type:'track'},{media_type:'playlist'}]}}),{items:[{uri:item.uri,name:item.name,image:item.image,mediaType:"playlist",subtitle:undefined}],more:false});
 assert.equal(libraryPage({response:{items:Array.from({length:25},(_,i)=>({...item,uri:`library://playlist/${i}`}))}}).more,true);
 assert.throws(()=>libraryPage({service_response:{items:[]}}));
 assert.throws(()=>libraryPage({response:{}}));
});
test('library reads are scoped to selected server and paginated; no playback call',async()=>{
 let message;const client={...hass,callWS:async value=>{message=value;return {response:{items:[]}}},callService:()=>assert.fail('Read must not play')};
 await getLibrary(client,targets[1],' jazz ',25);
 assert.deepEqual(message,{type:'call_service',domain:'music_assistant',service:'get_library',return_response:true,service_data:{config_entry_id:'server-b',media_type:'playlist',limit:25,offset:25,order_by:'name',search:'jazz'}});
});
test('playlist playback targets exact entity and URI with replace queue semantics',async()=>{
 let call;await playLibraryItem({...hass,callService:async(...args)=>{call=args}},targets[0],{uri:'library://playlist/53',name:'Evening'});
 assert.deepEqual(call,['music_assistant','play_media',{entity_id:a,media_id:'library://playlist/53',media_type:'playlist',enqueue:'replace'}]);
 await assert.rejects(playLibraryItem({...hass,states:{[a]:{state:'unavailable'}},callService:()=>assert.fail('Unavailable must not play')},targets[0],{uri:'x',name:'x'}));
});
test('timeouts and service errors reject without retries',async()=>{
 await assert.rejects(withTimeout(new Promise(()=>{}),5),/timed out/);
 await assert.rejects(getLibrary({...hass,callWS:async()=>{throw Error('Denied')}},targets[0],''),/Denied/);
 assert.equal(await withTimeout(Promise.resolve('ok'),5),'ok');
});
test('playlist configuration is optional and validates entity and boolean types',()=>{
 assert.equal(normalizeConfig({entity:a}).show_playlists,undefined);
 assert.equal(normalizeConfig({entity:a,show_playlists:false,playlist_entity:b}).playlist_entity,b);
 for(const patch of [{show_playlists:'true'},{playlist_entity:'light.office'},{playlist_entity:''}]) assert.throws(()=>normalizeConfig({entity:a,...patch}));
});

test('album reads filter and deduplicate mixed results and use raw page size for pagination',async()=>{
 const album={media_type:'album',uri:'library://album/7',name:'Blue',image:'/api/blue'};
 const unrelated={media_type:'playlist',uri:'library://playlist/7',name:'Other'};
 const response={response:{items:[album,album,{...album,name:''},...Array(22).fill(unrelated)]}};
 let message;
 const result=await getLibrary({...hass,callWS:async value=>{message=value;return response}},targets[1],' blue ',25,'albums');
 assert.deepEqual(result,{items:[{uri:album.uri,name:album.name,image:album.image,mediaType:"album",subtitle:undefined}],more:true});
 assert.deepEqual(message.service_data,{config_entry_id:'server-b',media_type:'album',limit:25,offset:25,order_by:'name',search:'blue'});
 assert.deepEqual(libraryPage(response).items,[{uri:unrelated.uri,name:unrelated.name,image:undefined,mediaType:"playlist",subtitle:undefined}]);
});
test('album playback sends the exact album URI to the selected player with replace semantics',async()=>{
 let call;
 await playLibraryItem({...hass,callService:async(...args)=>{call=args}},targets[1],{uri:'library://album/7',name:'Blue'},'albums');
 assert.deepEqual(call,['music_assistant','play_media',{entity_id:b,media_id:'library://album/7',media_type:'album',enqueue:'replace'}]);
});
test('library type defaults to playlists and only accepts supported choices',()=>{
 assert.equal(normalizeConfig({entity:a}).library_type,'playlists');
 for (const library_type of ['playlists','albums','artists','tracks']) assert.equal(normalizeConfig({entity:a,library_type}).library_type,library_type);
 for (const library_type of ['album','',false,null,{}]) assert.throws(()=>normalizeConfig({entity:a,library_type}),/library_type/);
});

test('global search scopes type/server and never invents offset pagination',async()=>{
 let message;const rows=Array.from({length:25},(_,i)=>({uri:`provider://track/${i}`,name:'Song',media_type:'track',artists:[{name:'Queen'}],album:{name:'Jazz'}}));
 const result=await searchLibrary({...hass,services:{music_assistant:{search:{}}},callWS:async value=>{message=value;return {response:{tracks:rows}}}},targets[1],' queen ','tracks');
 assert.deepEqual(message.service_data,{config_entry_id:'server-b',name:'queen',media_type:'track',limit:25,library_only:false});
 assert.equal(result.more,false);assert.equal(result.limited,true);assert.equal(result.items[0].subtitle,'Queen · Jazz');
 await assert.rejects(searchLibrary({...hass,callWS:()=>assert.fail()},targets[0],'q','artists'),/unavailable/);
});
test('browse uses pinned entity and exact URI, preserves track order and skips unrelated children',async()=>{
 let message;const item={uri:'provider://album/2',name:'Album',mediaType:'album'};
 const result=await browseLibrary({...hass,callWS:async value=>{message=value;return {children:[null,{media_class:'track',media_content_id:'provider://track/9',title:'Second',thumbnail:'/cover'},{media_class:'album',media_content_id:'wrong',title:'Other'},{media_class:'track',media_content_id:'provider://track/4',title:'First'}],not_shown:1}}},targets[1],item);
 assert.deepEqual(message,{type:'media_player/browse_media',entity_id:b,media_content_type:'album',media_content_id:item.uri});
 assert.deepEqual(result.items.map(x=>x.uri),['provider://track/9','provider://track/4']);assert.equal(result.limited,true);
 await assert.rejects(browseLibrary({...hass,callWS:async()=>({})},targets[0],item),/Invalid/);
});
test('artist browse returns albums and track playback uses item type, not the current artist tab',async()=>{
 const result=await browseLibrary({...hass,callWS:async()=>({children:[{media_class:'album',media_content_id:'library://album/5',title:'Jazz'}]})},targets[0],{uri:'library://artist/9',name:'Queen',mediaType:'artist'});
 assert.equal(result.items[0].mediaType,'album');
 let call;await playLibraryItem({...hass,callService:async(...args)=>{call=args}},targets[0],{uri:'library://track/3',name:'Song',mediaType:'track'},'artists');
 assert.equal(call[2].media_type,'track');assert.equal(call[2].media_id,'library://track/3');
});
