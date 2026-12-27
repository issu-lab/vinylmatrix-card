import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=path=>readFileSync(new URL('../'+path,import.meta.url));
const readme=read('README.md').toString();
test('README uses banner first, status and shared public structure without duplicate H1',()=>{
  assert.ok(readme.startsWith('<picture>'));
  const base='https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/main/assets/vinylmatrix-banner';
  assert.ok(readme.includes(`media="(prefers-color-scheme: dark)" srcset="${base}-dark.png"`));
  assert.ok(readme.includes(`<img src="${base}-light.png"`));
  assert.equal(/^# /m.test(readme),false);
  const titles=['Project Status','Why It Exists','Features','How It Works','Interface','Installation','Configuration','Known Limitations','Documentation','License'];
  const positions=titles.map(title=>readme.indexOf('## '+title));
  assert.ok(positions.every((p,i)=>p>=0 && (i===0 || p>positions[i-1])));
  const version=JSON.parse(read('package.json')).version;
  assert.ok(readme.includes('`'+version+'` — '+(version.includes('-')?'beta':'stable')));
  assert.equal(/status-experimental|Live Home Assistant validation is still pending|simulated players only/.test(readme),false);
});
test('footer has exact HACS-safe raw URL, destination and width',()=>{
  assert.match(readme,/<a href="https:\/\/github.com\/issu-lab\/Open-Homelab">\s*<img src="https:\/\/raw.githubusercontent.com\/issu-lab\/vinylmatrix-card\/main\/assets\/issu-open-homelab-badge.png"\s+alt="Explore iSSU Open Homelab"\s+width="480">/);
  assert.equal(/<img\b[^>]*\bsrc=["'](?:\.\/)?assets\//i.test(readme),false);
  assert.ok(readme.trimEnd().endsWith('</div>'));
});
test('footer bytes match the approved shared magenta badge',()=>{
  assert.equal(createHash('sha256').update(read('assets/issu-open-homelab-badge.png')).digest('hex'),'7a6d2a978911eaf8f3928a837b888f2d193144a7953bd4d33c65c3f2e2d3b88d');
});
test('banner and social preview use canonical dimensions and geometry',()=>{
  for(const [file,w,h] of [['vinylmatrix-banner',5120,1280],['vinylmatrix-social-preview',1280,640]]) {
    const png=read('assets/'+file+'.png');assert.equal(png.readUInt32BE(16),w);assert.equal(png.readUInt32BE(20),h);
    const source=read('source/'+file+'.svg').toString();
    assert.match(source,/stroke="#F800FF"/);
    assert.match(source,/<tspan[^>]*fill="#F800FF">MATRIX<\/tspan>/);
  }
  for (const mode of ['light','dark']) {
    const png=read(`assets/vinylmatrix-banner-${mode}.png`);
    assert.equal(png.readUInt32BE(16),5120);assert.equal(png.readUInt32BE(20),1280);assert.equal(png[25],6);
  }
  const svg=read('source/vinylmatrix-banner.svg').toString();
  assert.match(svg,/x="1650" y="685" font-family="Exo2" font-size="250" font-weight="700"/);
  assert.match(svg,/x="1650" y="835" font-family="Inter" font-size="88" font-weight="600"/);
  for(const x of [4200,4480,4760]) assert.ok(svg.includes(`cx="${x}" cy="590" r="70"`));
  assert.match(svg,/stroke-width="140" opacity="0.18"/);
  assert.match(svg,/M 4740 1280 A 380 380 0 0 1 5120 900/);
  assert.match(svg,/M 4910 1280 A 210 210 0 0 1 5120 1070/);
});

test('installation links support Marketplace and legacy HACS without implying catalog inclusion',()=>{
  for (const route of ['marketplace_repository']) {
    const badge=`https://my.home-assistant.io/badges/${route}.svg`;
    const target=`https://my.home-assistant.io/redirect/${route}/?owner=issu-lab&repository=vinylmatrix-card&category=plugin`;
    assert.ok(readme.includes(`](${badge})](${target})`));
  }
  assert.equal(readme.includes('https://my.home-assistant.io/badges/hacs_repository.svg'),false);
  assert.ok(readme.includes('/local/community/vinylmatrix-card/vinylmatrix-card.js'));
  assert.ok(readme.includes('installation on 2026.11 has not yet been tested'));
  assert.ok(readme.includes('/hacsfiles/vinylmatrix-card/vinylmatrix-card.js'));
  assert.ok(readme.includes('not included in the shared default catalog'));
});

test('README gallery uses eight equally sized theme previews without legacy collages',()=>{
  for(const theme of ['vinyl','sl1200','tape-deck','compact']) for(const color of ['light','dark']) {
    const file=`assets/${theme}-${color}.png`,png=read(file);
    assert.equal(png.readUInt32BE(16),640,file);
    assert.equal(png.readUInt32BE(20),640,file);
    assert.equal(readme.split(`](https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/v${JSON.parse(read('package.json')).version}/${file})`).length-1,1,file);
  }
  assert.ok(readme.includes('| Light | Dark |'));
  assert.equal(/!\[[^\]]*\]\((?:\.\/)?assets\//.test(readme),false,'README images must use direct URLs');
  assert.equal(readme.includes('assets/themes-'),false);
});

test('library panel preview uses a release-pinned raw image URL',()=>{
 const png=read('assets/library-tabs-dark.png');
 assert.equal(png.readUInt32BE(16),520);assert.ok(png.readUInt32BE(20)>500);
 assert.ok(readme.includes('https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/v'+JSON.parse(read('package.json')).version+'/assets/library-tabs-dark.png'));
});

test('both animated demos appear together before the project status',()=>{
  const intro=readme.split('## Project Status')[0];
  for(const name of ['vinyl-in-action','vinylmatrix-themes']) {
    const gif=read('assets/'+name+'.gif');
    assert.equal(gif.toString('ascii',0,6),'GIF89a');
    assert.equal(gif.readUInt16LE(6),480);
    assert.equal(gif.readUInt16LE(8),644);
    assert.ok(gif.includes('NETSCAPE2.0'));
    assert.ok(intro.includes('https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/main/assets/'+name+'.gif'));
  }
});
