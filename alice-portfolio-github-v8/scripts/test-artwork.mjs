import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=n=>readFileSync('dist/'+n,'utf8'), html=read('project-artwork.html'), design=read('design.html');
assert.match(design,/href="project-artwork\.html"/);
assert.doesNotMatch(design,/href="project-flo\.html"/);
assert.match(design,/href="project-adlibs\.html"/);
const expected=['joe','pen-pencil','tulips','fish-01','fish-02','fish-03','fish-04','fish-05','bainbridge','lake-01','lake-02','lake-03'];
const figures=[...html.matchAll(/<a class="ad-zoom" href="assets\/artwork\/([^"]+)\.png"><img src="assets\/artwork\/previews\/([^"]+)\.webp" width="(\d+)" height="(\d+)"/g)];
assert.equal(figures.length,12);
assert.deepEqual(figures.map(m=>m[1]).sort(),expected.sort());
for(const [,name,preview,w,h] of figures){
 assert.equal(name,preview);
 const bytes=readFileSync('dist/assets/artwork/'+name+'.png');
 assert.equal(bytes.readUInt32BE(16),+w);assert.equal(bytes.readUInt32BE(20),+h);
 assert.equal(readFileSync('dist/assets/artwork/previews/'+preview+'.webp').subarray(8,12).toString(),'WEBP');
}
const translations={en:{},pt:{},it:{}};
vm.runInNewContext(read('artwork.js'),{translations,setLanguage(){},lang:'en'});
for(const key of new Set([...html.matchAll(/data-t="(art[^"]+)"/g),...design.matchAll(/data-t="(art[^"]+)"/g)].map(m=>m[1])))
 for(const l of ['en','pt','it'])assert.ok(translations[l][key],l+' '+key);
assert.match(translations.en.artFishText,/Studio Ghibli/);
assert.match(translations.en.artRoadText,/Bainbridge Island/);
assert.match(translations.en.artLakeText,/Claude Monet/);
assert.match(translations.en.artTulipMeta,/Unfinished/);
assert.match(read('artwork.css'),/@media\(max-width:760px\)/);
console.log('Artwork: 12 unique full-size crops and preview files; all language strings, artwork captions, Design navigation and mobile styles verified.');
