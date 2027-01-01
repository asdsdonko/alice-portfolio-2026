import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=n=>readFileSync('dist/'+n,'utf8');
const css=read('artwork.css');
assert.match(css,/\.art-lake \.art-frames\{grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
assert.match(css,/@media\(max-width:760px\)[\s\S]*\.art-lake \.art-frames\{grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
assert.match(read('adlibs.css'),/\.ad-merch-art\{grid-column:5\/13;grid-row:1/);
assert.match(read('adlibs.css'),/\.ad-video-slot \[hidden\]\{display:none!important\}/);
const lakeSection=read('project-artwork.html').match(/<section class="art-spread art-lake">([\s\S]*?)<\/section>/)[1];
assert.deepEqual([...lakeSection.matchAll(/href="assets\/artwork\/(lake-\d+)\.png"/g)].map(m=>m[1]),['lake-01','lake-02','lake-03']);
assert.doesNotMatch(lakeSection,/art-lake-final/);
assert.equal((lakeSection.match(/class="art-frames"/g)||[]).length,1);
for(const [status,type,expected] of [[200,'video/mp4',true],[404,'text/plain',false],[200,'text/html',false]]){
 const events={},video={hidden:true,addEventListener(k,v){events[k]=v},load(){events.loadedmetadata()}},pending={hidden:false},classes=new Set();
 const slot={classList:{add:s=>classes.add(s),remove:s=>classes.delete(s)}};
 vm.runInNewContext(read('commercial-video.js'),{document:{getElementById:id=>({adCommercialVideo:video,adVideoPending:pending,adVideo:slot}[id])},fetch:async()=>({ok:status===200,headers:{get:()=>type}})});
 await new Promise(r=>setImmediate(r));
 assert.equal(!video.hidden,expected);assert.equal(pending.hidden,expected);
 assert.equal(classes.has('has-video'),expected);
 assert.equal(Boolean(video.src),expected);
 if(expected){events.error();assert.ok(video.hidden&&!pending.hidden&&!classes.has('has-video'))}
}
console.log('Commercial player: present, missing, incorrect MIME and media-error fixtures passed.');

const artwork=read('project-artwork.html');
const fish=artwork.match(/<section class="art-spread art-fish">([\s\S]*?)<\/section>/)[1];
assert.deepEqual([...fish.matchAll(/href="assets\/artwork\/(fish-\d+)\.png"/g)].map(m=>m[1]),['fish-01','fish-02','fish-03','fish-04','fish-05']);
assert.match(css,/\.art-fish \.art-sequence\{grid-column:1\/13;grid-row:2\}/);
assert.match(css,/\.art-fish \.art-fish-final\{grid-column:4\/10;grid-row:3/);
assert.match(css,/@media\(max-width:760px\)[\s\S]*\.art-fish \.art-fish-final\{grid-column:2\/8;grid-row:3/);
assert.match(css,/@media\(max-width:760px\)[\s\S]*\.art-fish \.art-sequence\{grid-column:1\/9;grid-row:2/);
assert.match(read('about.html'),/href="about.css"/);
assert.doesNotMatch(read('index.html'),/href="about.css"/);
assert.match(read('about.css'),/--about-field:#334780/);
assert.match(read('assets/cover-about.svg'),/height="760" fill="#334780"/);
assert.match(read('assets/index-person.svg'),/M0 0H805L642 760H0Z" fill="#9b3152"/);
assert.match(read('assets/index-person.svg'),/cx="247" cy="340" r="310" fill="#29468c"/);
console.log('Fishbowl process precedes final in HTML and both layout breakpoints; About palette scoped to its page and desert backdrop restored to burgundy and blue.');
