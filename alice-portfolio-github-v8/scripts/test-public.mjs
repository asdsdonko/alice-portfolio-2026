// Dependency-free regression checks: no browser required.
import assert from 'node:assert/strict';
import {readdir,readFile,access} from 'node:fs/promises';
import vm from 'node:vm';
const read=name=>readFile(new URL('../dist/'+name,import.meta.url),'utf8');
const files=(await readdir(new URL('../dist/',import.meta.url))).filter(x=>x.endsWith('.html'));
const forbidden=/\bid="(?:draftGallery|designDialog|designForm|openDesignForm|draftWriting|writingEditor|writingForm|newWriting)"|class="(?:design-add|writing-workbench)"/;
for(const file of files){
  const html=await read(file);
  assert.match(html, /edition7\.css">\s*<link rel="stylesheet" href="edition8\.css">\s*<link rel="stylesheet" href="mobile\.css">/);
  assert.doesNotMatch(html,forbidden);
}
const opener=await read('index.html');
assert.doesNotMatch(opener, /class="(?:link-mark|link-symbol|gate-link-mark)"|✳/);
for (const name of ['work','about','design','writing','inspiration']) assert.match(opener,new RegExp('href="'+name+'\\.html"'));
const mobile=await read('mobile.css');
const montage=await read('edition8.css');
for(const [,url] of montage.matchAll(/url\(['"]?(assets\/[^'")]+)['"]?\)/g)){
  await access(new URL('../dist/'+url,import.meta.url));
}
assert.match(montage,/\.front-page \.contact-cut\{[^}]*margin-top:[^}]*clip-path:/);
assert.match(montage,/\.front-page \.writing-gate\{[^}]*border-top:0[^}]*clip-path:/);
assert.match(mobile,/--opening-art/);
assert.match(mobile,/--label-transform/);
assert.match(mobile, /@media screen and \(max-width:760px\)/);
assert.match(mobile, /max-width:380px/);
for(const selector of ['.front-page','.work-gallery','.design-gallery','.about-bio','.writing-cover','.inspo-page','.case-cover']){
  assert.ok(mobile.includes(selector),'No mobile art direction for '+selector);
}
for(const [,url] of mobile.matchAll(/url\(['"]?(assets\/[^'")]+)['"]?\)/g)){
  await access(new URL('../dist/'+url,import.meta.url));
}
const writing=await read('edition4.js');
const design=await read('edition2.js');
assert.doesNotMatch(writing,/alice-writing-drafts-v1|writingForm|openEditor|draftWriting/);
assert.doesNotMatch(design,/alice-design-drafts|designForm|renderDrafts|draftGallery/);
// Exercise published archive and its reader with a minimal DOM fixture.
class Node {
  constructor(){this.children=[];this.events={};this.dataset={};this.textContent='';this.hidden=false;}
  append(...n){this.children.push(...n)}
  replaceChildren(...n){this.children=n}
  addEventListener(name,fn){this.events[name]=fn}
  setAttribute(name,value){this[name]=value}
  querySelector(){return this.p??=new Node()}
  showModal(){this.open=true}
  close(){this.open=false}
}
const ids=Object.fromEntries(['publishedWriting','writingEmpty','writingReader','readerTitle','readerMeta','readerBody','closeReader','exportWriting'].map(s=>[s,new Node()]));
const filters=['all','essay','film','note'].map(category=>Object.assign(new Node(),{dataset:{category}}));
const languages=[new Node(),new Node(),new Node()];
const document={getElementById:id=>ids[id]??null,createElement:()=>new Node(),querySelectorAll:s=>s==='#archiveFilters button'?filters:languages};
const sample={id:'fixture',title:'Test essay',category:'essay',language:'en',date:'2026-01-01',body:'First paragraph.\n\nSecond paragraph.'};
const context={document,window:{alicePublishedWriting:[sample]},translations:{en:{},pt:{},it:{}},lang:'en',setLanguage:()=>{},Intl,Date,console,localStorage:{getItem(){throw Error('Public reader must not read local drafts')}}};
vm.createContext(context);vm.runInContext(writing,context);
assert.equal(ids.publishedWriting.children.length,1);
assert.equal(ids.writingEmpty.hidden,true);
ids.publishedWriting.children[0].children[1].children[0].events.click();
assert.equal(ids.writingReader.open,true);
assert.equal(ids.readerTitle.textContent,sample.title);
assert.equal(ids.readerBody.children.length,2);
ids.closeReader.events.click();assert.equal(ids.writingReader.open,false);
filters[2].events.click();assert.equal(ids.publishedWriting.children.length,0);assert.equal(ids.writingEmpty.hidden,false);
filters[1].events.click();assert.equal(ids.publishedWriting.children.length,1);
context.lang='pt';languages[1].events.click();assert.match(ids.publishedWriting.children[0].children[0].textContent,/Ensaios/);
console.log('Public controls absent; all '+files.length+' pages load mobile.css; published reader, filtering and translation fixture passed.');
