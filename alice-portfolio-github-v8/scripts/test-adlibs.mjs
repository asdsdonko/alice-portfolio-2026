import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const read=name=>readFileSync('dist/'+name,'utf8');
const html=read('project-adlibs.html'),design=read('design.html');
assert.match(design,/href="project-adlibs\.html"/);
const items=[...html.matchAll(/<a href="(assets\/adlibs\/[^"]+)" class="ad-zoom"[^>]*><img src="([^"]+)"[^>]*width="(\d+)" height="(\d+)"/g)];
assert.equal(items.length,8);assert.equal(new Set(items.map(m=>m[1])).size,8);
const hashes={
 'logo-development.png':'2d4ed77d367b6ec9bcdec96fea9636e3555016090883d4e65a17bac9b84e8c26',
 'final-logo.png':'f9bc40952f18ec0a9717518d5e5eb456da5369fed293c1f25742fa4b31ca68bd',
 'website-mockup.png':'e240e73d37e10421cc2f47605edbaefe61feef3d2ca5073a4cb2c8fba4e776a9',
 'orange-chocolate-01.png':'6e3d5ae0251abae70dd6fabfdd173d7b3ca593a28dfc901a725db178c00dc18d',
 'orange-chocolate-02.png':'4d5cc21fed5f75daf1aaba24543eb171af337a29fb9efeeb94b5508767a59a4d',
 'shirt-mockup.png':'21d1453ece07d05b199dbb78dfcfd7c759c00362a72aeb9e5b4522869b9e159c',
 'mug-mockup.png':'4585efb434d5e9fdb8eb8c284189266830bbfb3d646f999658fdf06a009651b9',
 'merchandise-artwork-landscape.png':'01f8769b8042dda1f1ed882a56027c12a3acd28544b7cc8c33a3e8b27f854974'
};
for(const [,href,src,w,h] of items){
 assert.equal(href,src);
 const bytes=readFileSync('dist/'+src);
 assert.equal(bytes.readUInt32BE(16),+w);assert.equal(bytes.readUInt32BE(20),+h);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),hashes[src.split('/').at(-1)]);
}
assert.equal(createHash("sha256").update(readFileSync("dist/assets/adlibs/merchandise-artwork.png")).digest("hex"),"df70e4564ebf4e0c9546304a9e84fc33d1cbae6a68b519b2ca96503098936bfa");
assert.match(html,/id="adCommercialVideo" controls playsinline preload="metadata" hidden/);
const handlers={},linkHandlers={};let opened=false,focused=false,prevented=false;
const large={removeAttribute(name){delete this[name]}},caption={},original={},close={focus(){},addEventListener(name,fn){handlers['close-'+name]=fn}};
const dialog={showModal(){opened=true},close(){opened=false;handlers.close()},addEventListener(name,fn){handlers[name]=fn}};
const link={href:'http://localhost/'+items[0][1],getAttribute(){return items[0][1]},querySelector(){return {alt:'Artwork'}},closest(){return {querySelector(){return {textContent:'Caption'}}}},addEventListener(name,fn){linkHandlers[name]=fn},focus(){focused=true}};
const translations={en:{},pt:{},it:{}};let language;
vm.runInNewContext(read('adlibs.js'),{translations,lang:'en',setLanguage(l){language=l},document:{getElementById(id){return {adLightbox:dialog,adLarge:large,adImageCaption:caption,adOriginal:original,adClose:close}[id]},querySelectorAll(){return [link]}}});
assert.equal(language,'en');
for(const key of new Set([...html.matchAll(/data-t="(ad[^"]+)"/g),...design.matchAll(/data-t="(ad[^"]+)"/g)].map(m=>m[1]))){
 for(const l of ['en','pt','it'])assert.ok(translations[l][key],l+' '+key);
}
assert.match(translations.en.adResults,/1st place — logo round\n2nd place — final commercial round/);
linkHandlers.click({preventDefault(){prevented=true}});
assert.ok(opened&&prevented);assert.equal(large.src,items[0][1]);assert.equal(caption.textContent,'Caption');assert.equal(original.href,link.href);
handlers['close-click']();assert.ok(!opened&&focused);assert.equal(large.src,undefined);
assert.match(read('index.html'),/What I do and what I like\./);
assert.match(read('script.js'),/O que faço e do que gosto\./);
assert.match(read('script.js'),/Quello che faccio e quello che mi piace\./);
console.log('AdLibs: 8 displayed image hashes/dimensions and untouched original merchandise, all new translation keys, award text, homepage tagline and lightbox fixture verified.');
