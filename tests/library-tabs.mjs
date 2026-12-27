export async function libraryTabsChecks() {
  const assert=(v,m)=>{if(!v)throw Error(m)};
  const p=window.preview,c=p.cards[0],entities=p.entities;
  const panel=()=>c.shadowRoot.querySelector('vinylmatrix-playlists');
  const find=s=>panel().shadowRoot.querySelector(s),all=s=>[...panel().shadowRoot.querySelectorAll(s)];
  const until=async fn=>{for(let n=0;n<400;n++){await c.updateComplete;await panel()?.updateComplete;if(fn())return;await new Promise(r=>setTimeout(r,5));}throw Error('Library tabs did not settle')};
  const artist={media_type:'artist',uri:'library://artist/9',name:'Queen'};
  const album={media_type:'album',uri:'library://album/2',name:'Jazz',artists:[{name:'Queen'}],image:'/dev/cover.svg'};
  const track={media_type:'track',uri:'library://track/4',name:'Dreamers Ball',artists:[{name:'Queen'}],album:{name:'Jazz'}};
  const playlist={media_type:'playlist',uri:'library://playlist/7',name:'Evening Jazz'};
  const records={artist,album,track,playlist};
  const slowReplies=[];let failBrowse=false;
  const handler=async msg=>{
    if(msg.type==='config/entity_registry/list')return entities.map((entity_id,i)=>({entity_id,platform:'music_assistant',config_entry_id:`server-${i+1}`}));
    if(msg.type==='media_player/browse_media') {
      if(failBrowse){failBrowse=false;throw Error('browse failed')}
      if(msg.media_content_type==='artist')return {children:[{media_class:'album',media_content_id:album.uri,title:album.name}]};
      return {children:[{media_class:'track',media_content_id:track.uri,title:track.name}]};
    }
    if(msg.service_data.search==='slow')return new Promise(resolve=>{slowReplies.push(resolve)});
    const item=records[msg.service_data.media_type];
    return msg.service==='search' ? {response:{[msg.service_data.media_type+'s']:Array.from({length:25},(_,i)=>({...item,uri:item.uri+i}))}} : {response:{items:[item]}};
  };
  p.setMAHandler(handler);p.setPlaylistsEnabled(true);
  c.setConfig({entities,theme:'minimal',language:'en'});await c.updateComplete;await panel().updateComplete;
  const toggle=()=>c.shadowRoot.querySelector('.playlist-toggle').click();
  toggle();await until(()=>all('.playlist').length===1);
  const tab=id=>find('#tab-'+id).click();
  const search=value=>{find('input').value=value;find('input').dispatchEvent(new Event('input',{bubbles:true}));find('form').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}))};
  const scope=value=>{find('#library-scope').value=value;find('#library-scope').dispatchEvent(new Event('change',{bubbles:true}))};
  assert(find('[aria-selected=true]').textContent==='Playlists','first open defaults to playlists');
  assert(all('[role=tab]').length===4,'exactly four tabs');
  search('Queen');await until(()=>!find('[aria-busy=true]'));
  tab('artists');await until(()=>all('.name')[0]?.textContent==='Queen');
  assert(find('input').value==='Queen','shared query survives tab switch');
  assert(p.wsCalls.at(-1).service_data.media_type==='artist','correct artist filter');
  const plays=p.calls.length;all('.playlist')[0].click();await until(()=>!!find('.back') && all('.name')[0]?.textContent==='Jazz');
  assert(p.calls.length===plays,'artist browse sends no playback');
  all('.playlist')[0].click();await until(()=>!!find('.play-album') && !find('.play-album').disabled);
  assert(p.calls.length===plays,'album browse sends no playback');
  assert(p.wsCalls.at(-1).entity_id===entities[0] && p.wsCalls.at(-1).media_content_id===album.uri,'browse pins selected entity and exact URI');
  all('.playlist')[0].click();await until(()=>p.calls.length===plays+1);
  assert(p.calls.at(-1).data.media_type==='track' && p.calls.at(-1).data.media_id===track.uri,'track click plays exact track from artist path');
  const reopenAlbum=async()=>{
    await until(()=>!find('.panel') && !find('.status'));
    toggle();await until(()=>all('.name')[0]?.textContent==='Queen');
    search('Queen');await until(()=>!find('[aria-busy=true]'));
    all('.playlist')[0].click();await until(()=>all('.name')[0]?.textContent==='Jazz');
    all('.playlist')[0].click();await until(()=>!!find('.play-album') && !find('.play-album').disabled);
  };
  await reopenAlbum();find('.play-album').click();await until(()=>p.calls.length===plays+2);
  assert(p.calls.at(-1).data.media_type==='album' && p.calls.at(-1).data.media_id===album.uri,'play album targets album rather than artist');
  await reopenAlbum();find('.back').click();await until(()=>!find('.play-album') && all('.name')[0]?.textContent==='Jazz');
  find('.back').click();await until(()=>!find('.back') && all('.name')[0]?.textContent==='Queen');
  assert(find('input').value==='Queen','back restores root query');
  scope('all');await until(()=>all('.playlist').length===25);
  assert(p.wsCalls.at(-1).service==='search' && p.wsCalls.at(-1).service_data.library_only===false,'all services uses search contract');
  assert(!find('.more') && panel().shadowRoot.textContent.includes('Showing up to 25'),'provider search has a visible limit, not invented pagination');
  tab('tracks');await until(()=>all('.name')[0]?.textContent==='Dreamers Ball');
  assert(find('.subtitle').textContent==='Queen · Jazz','track subtitle identifies artist and album');
  search('');await until(()=>all('.playlist').length===0);const requestCount=p.wsCalls.length;
  assert(panel().shadowRoot.textContent.includes('Enter a search'),'empty global search asks for query');
  tab('albums');await until(()=>find('[aria-selected=true]').textContent==='Albums');assert(p.wsCalls.length===requestCount,'empty global tab sends no unbounded request');
  scope('library');await until(()=>all('.name')[0]?.textContent==='Jazz');
  failBrowse=true;all('.playlist')[0].click();await until(()=>!!find('[role=alert]'));
  find('.retry').click();await until(()=>!find('[role=alert]') && all('.name')[0]?.textContent==='Dreamers Ball');
  assert(p.wsCalls.at(-1).type==='media_player/browse_media','retry repeats browse, not playback');
  find('.back').click();await until(()=>!find('.back'));
  search('slow');await until(()=>slowReplies.length>0);tab('tracks');await until(()=>find('[aria-selected=true]').textContent==='Tracks');
  // Changing the query supersedes the pending tab/search as well.
  search('new');await until(()=>all('.name')[0]?.textContent==='Dreamers Ball');slowReplies.forEach(resolve=>resolve({response:{items:[album]}}));
  await new Promise(r=>setTimeout(r,20));assert(all('.name')[0]?.textContent==='Dreamers Ball','late response cannot replace current tab');
  toggle();await until(()=>!find('.panel'));toggle();await until(()=>all('.playlist').length===1);
  assert(find('[aria-selected=true]').textContent==='Tracks','reopening remembers tab for this card instance');
  find('#tab-tracks').dispatchEvent(new KeyboardEvent('keydown',{key:'Home',bubbles:true}));await until(()=>find('[aria-selected=true]').textContent==='Playlists');
  assert(panel().shadowRoot.activeElement===find('#tab-playlists'),'keyboard moves focus with selected tab');
  find('#tab-playlists').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));await until(()=>find('[aria-selected=true]').textContent==='Albums');
  // A stale artist browse cannot replace a different tab, scope, or target.
  tab('artists');await until(()=>all('.name')[0]?.textContent==='Queen');
  let finishBrowse;
  p.setMAHandler(msg=>msg.type==='media_player/browse_media'?new Promise(resolve=>{finishBrowse=resolve}):handler(msg));
  all('.playlist')[0].click();await until(()=>!!finishBrowse);tab('tracks');await until(()=>all('.name')[0]?.textContent==='Dreamers Ball');
  finishBrowse({children:[{media_class:'album',title:'Late album',media_content_id:'library://album/999'}]});
  await new Promise(r=>setTimeout(r,20));assert(!find('.back') && all('.name')[0]?.textContent==='Dreamers Ball','late browse cannot replace tab');
  p.setMAHandler(handler);
  const oldHass=c.hass;
  c.hass={...oldHass,services:{music_assistant:{get_library:{},play_media:{}}}};await c.updateComplete;await panel().updateComplete;
  scope('all');search('Queen');await until(()=>!!find('[role=alert]'));
  assert(find('[role=alert]').textContent.includes('Global search is not available'),'missing search action is explicit');
  c.hass=oldHass;await c.updateComplete;await panel().updateComplete;find('.retry').click();await until(()=>all('.playlist').length===25 && !find('[role=alert]'));
  scope('library');await until(()=>all('.playlist').length===1);
  for(const theme of ['minimal','classic','cassette','minimal_small']) for(const color of ['light','dark']) {
    c.setConfig({entities,theme,color_mode:color,language:'it'});await c.updateComplete;await panel().updateComplete;
    c.parentElement.style.width='240px';toggle();await until(()=>all('.playlist').length===1);
    assert(find('.tabs').scrollWidth>=find('.tabs').clientWidth,'tabs scroll at narrow width');
    assert(all('[role=tab]').map(x=>x.textContent).join(',')==='Playlist,Album,Artisti,Brani','Italian tabs');
    for(const node of all('.panel,.tabs,form,input,select,.playlist')){const b=node.getBoundingClientRect(),card=c.getBoundingClientRect();assert(b.left>=card.left-1 && b.right<=card.right+1,theme+'/'+color+' contained at 240px');}
    toggle();await until(()=>!find('.panel'));
  }
  return 'Library tabs: shared search/scope, artist→album→track, exact playback, retry, stale responses, remembered tab, keyboard and eight narrow theme/color layouts passed';
}
