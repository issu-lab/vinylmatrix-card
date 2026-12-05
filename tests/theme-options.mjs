export async function themeOptionsChecks() {
  const assert=(ok,message)=>{if(!ok)throw Error(message)};
  const {cards,entities}=window.preview,card=cards[0];
  const settle=async()=>{await card.updateComplete;await new Promise(r=>setTimeout(r,60))};
  const root=card.shadowRoot;
  const editor=document.createElement('vinylmatrix-card-editor');editor.hass=card.hass;document.body.append(editor);
  let saved;editor.addEventListener('config-changed',e=>saved=e.detail.config);
  const pairs={minimal:['vinyl','minimal'],classic:['sl1200','classic'],cassette:['tape_deck','cassette'],minimal_small:['compact','minimal_small']};
  for(const [legacy,[canonical,css]] of Object.entries(pairs)) {
    editor.setConfig({type:'custom:vinylmatrix-card',entities,theme:legacy,artwork_background:false,show_playlists:false,name:'Keep me'});await editor.updateComplete;
    assert(editor.shadowRoot.querySelector('#theme').value===canonical,'legacy editor resolves '+legacy);
    const name=editor.shadowRoot.querySelector('#name');name.value='Still here';name.dispatchEvent(new Event('change',{bubbles:true}));
    assert(saved.theme===canonical && saved.artwork_background===false && saved.show_playlists===false && saved.entities.join()===entities.join(),'GUI writes canonical value and preserves options');
    for(const theme of [legacy,canonical]) {card.setConfig({...saved,theme});await settle();assert(root.querySelector('.card').classList.contains(css),'same layout for '+theme)}
    assert(!!editor.shadowRoot.querySelector('#artwork-background')===(['vinyl','compact'].includes(canonical)),'artwork option only on Vinyl and Compact');
    assert(!root.querySelector('.artwork-background'),'disabled artwork background');
  }
  editor.setConfig({type:'custom:vinylmatrix-card',entities,theme:'vinyl'});await editor.updateComplete;
  const setting=editor.shadowRoot.querySelector('#artwork-background');
  assert(setting.value==='true','artwork background defaults on');setting.value='false';setting.dispatchEvent(new Event('change',{bubbles:true}));assert(saved.artwork_background===false,'GUI disables artwork background');
  for(const theme of ['vinyl','compact']) for(const color of ['light','dark']) {
    card.setConfig({entities,theme,color_mode:color});await settle();
    const container=root.querySelector('.card');assert(container.classList.contains('artwork-background'),'Vinyl artwork gradient enabled '+color);
    if(theme==='vinyl') assert(getComputedStyle(container).borderTopLeftRadius==='12px','subtle fixed rounded corners');
    const backdrop=root.querySelector('.backdrop');assert(backdrop.src===root.querySelector('.cover img,.sleeve img').src,'background follows current artwork');
    const gradient=getComputedStyle(container,'::after').backgroundImage;
    card.setConfig({entities,theme,color_mode:color,artwork_background:false});await settle();
    assert(!container.classList.contains('artwork-background') && getComputedStyle(container,'::after').backgroundImage!==gradient,'toggle restores original neutral background');
  }
  for(const theme of ['sl1200','tape_deck']) {card.setConfig({entities,theme,artwork_background:true});await settle();assert(!root.querySelector('.artwork-background'),'other theme unaffected '+theme)}
  card.setConfig({entities,theme:'vinyl'});await settle();
  root.querySelector('.cover img').dispatchEvent(new Event('error'));await settle();
  assert(!root.querySelector('.artwork-background') && !root.querySelector('.backdrop'),'failed artwork restores neutral background');
  const states=structuredClone(window.preview.states);states[entities[0]].attributes.entity_picture='/dev/cover.svg?new';delete states[entities[0]].attributes.entity_picture_local;window.preview.setStates(states);await settle();
  assert(!!root.querySelector('.artwork-background'),'new artwork recovers color background');
  editor.remove();
  return 'Theme options: canonical names, legacy migration, preserved settings, Vinyl/Compact gradient, toggle, corners, artwork error and recovery passed';
}
