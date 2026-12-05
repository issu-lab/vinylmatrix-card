// Simulate missing container units in a modern engine; this is not a real S8 WebView.
export async function legacyLayoutChecks() {
  const assert=(ok,message)=>{if(!ok)throw Error(message)};
  const card=window.preview.cards[0], parent=card.parentElement;
  document.querySelector('#grid').style.display='block';
  const settle=async()=>{await card.updateComplete;await new Promise(r=>setTimeout(r,100))};
  const root=card.shadowRoot, find=s=>root.querySelector(s);
  const supports=CSS.supports;
  const forceLegacy=()=>{CSS.supports=(...args)=>args.includes('1cqi')||args.includes('inline-size')?false:supports.apply(CSS,args)};
  const reconnect=()=>{card.remove();parent.append(card)};
  const rect=s=>{const r=find(s).getBoundingClientRect();return [r.x,r.y,r.width,r.height]};
  const snapshot=()=>Object.fromEntries(['.card','.record','.title','.artist','.transport','.primary',...(find('.tonearm')?['.tonearm']:[])].filter(s=>find(s)).map(s=>[s,[...rect(s),parseFloat(getComputedStyle(find(s)).fontSize)]]));
  parent.style.width='360px';card.setConfig({entities:window.preview.entities,theme:'minimal',color_mode:'light'});await settle();
  // Unknown units invalidate the same declarations that a legacy parser discards.
  const original=Array.from(root.adoptedStyleSheets);
  root.adoptedStyleSheets=original.map(sheet=>{const copy=new CSSStyleSheet();copy.replaceSync(Array.from(sheet.cssRules,r=>r.cssText).join('\n').replace(/cqi\b/g,'unsupportedunit'));return copy});
  await settle();
  assert(rect('.deck')[3]<1,'reproduced zero-height Vinyl deck when cqi declarations are rejected');
  assert(rect('.record')[1]+rect('.record')[3]>rect('.title')[1],'reproduced record overlapping metadata');
  root.adoptedStyleSheets=original;
  let count=0;
  try {
    for(const theme of ['minimal','classic','cassette','minimal_small']) for(const color of ['light','dark']) for(const width of [240,320,360,480]) {
      CSS.supports=supports;reconnect();parent.style.width=width+'px';card.setConfig({entities:window.preview.entities,theme,color_mode:color});await settle();
      assert(!find('style[data-legacy-layout]'),'modern engine keeps native CSS');
      const modern=snapshot();forceLegacy();reconnect();await settle();
      assert(!!find('style[data-legacy-layout]'),'legacy stylesheet installed');
      const legacy=snapshot();
      for(const selector of Object.keys(modern)) modern[selector].forEach((value,i)=>assert(Math.abs(value-legacy[selector][i])<1.1,`${theme}/${color}/${width} ${selector}[${i}]: ${value} vs ${legacy[selector][i]}`));
      if(theme==='minimal') assert(rect('.deck')[3]>width*.83 && rect('.title')[1]>rect('.record')[1]+rect('.record')[3], 'Vinyl reserves space above metadata');
      count++;
    }
    parent.style.width='360px';card.setConfig({entities:window.preview.entities,theme:'minimal',color_mode:'light'});await settle();
    // ResizeObserver delivery is asynchronous and can be throttled in mobile WebKit.
    // Wait for the observable geometry, rather than assuming a fixed 100 ms delay.
    const waitForDeck=async(width)=>{
      const deadline=Date.now()+4000;
      while(Math.abs(rect('.deck')[3]-width*.837)>=1 && Date.now()<deadline) await new Promise(r=>setTimeout(r,50));
      assert(Math.abs(rect('.deck')[3]-width*.837)<1,`fallback resize to ${width}: host=${card.clientWidth}, deck=${rect('.deck')[3]}`);
    };
    await waitForDeck(360);const before=rect('.deck')[3];parent.style.width='280px';await waitForDeck(280);
    assert(rect('.deck')[3]<before,'fallback responds to resize');
    parent.style.display='none';await settle();parent.style.display='';await settle();
    assert(rect('.deck')[3]>230,'fallback survives hidden and shown card');
    reconnect();await settle();assert(root.querySelectorAll('style[data-legacy-layout]').length===1,'reconnect does not duplicate fallback');
  } finally { CSS.supports=supports;reconnect();await settle(); }
  return `Legacy regression: collapsed deck reproduced; ${count} modern/fallback layouts match; resize, visibility and reconnect passed`;
}
