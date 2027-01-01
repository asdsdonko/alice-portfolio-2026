// Optional real-browser smoke test. See README for installing Playwright locally.
import { createRequire } from 'node:module';
const { chromium }=createRequire(import.meta.url)('playwright');
import { spawn } from 'node:child_process';
import { mkdir, readdir } from 'node:fs/promises';
const base='http://localhost:3137';
const server=spawn(process.execPath,['scripts/serve.mjs'],{env:{...process.env,PORT:'3137'},stdio:'ignore'});
let browser;
try{
  for(let i=0;i<100;i++){try{if((await fetch(base)).ok)break}catch{}await new Promise(r=>setTimeout(r,100))}
  browser=await chromium.launch(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {});
  const pages=(await readdir('dist')).filter(x=>x.endsWith('.html'));
  const warnings=[];
  await mkdir('responsive-previews',{recursive:true});
  for(const width of [320,390,430,760,768,1440]){
    const mobile=width<=760;
    const page=await browser.newPage({viewport:{width,height:844},isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
    page.on('pageerror',e=>warnings.push(width+' '+page.url()+': '+e.message));
    await page.addInitScript(()=>{localStorage.setItem('alice-design-drafts','[{"id":"private","title":"Private design draft"}]');localStorage.setItem('alice-writing-drafts-v1','[{"id":"private","title":"Private essay","body":"Not published.","category":"essay"}]')});
    await page.route('**/writing-posts.js',r=>r.fulfill({contentType:'text/javascript',body:'window.alicePublishedWriting=[{id:"fixture",title:"Test publication",category:"essay",language:"en",date:"2026-01-01",body:"Test paragraph."}];'}));
    for(const name of pages){
      await page.goto(base+'/'+name);
      const result=await page.evaluate(()=>({
        viewport:matchMedia('(max-width:760px)').matches,
        over:document.documentElement.scrollWidth>innerWidth+1,
        drafts:!!document.querySelector('#draftGallery,#designDialog,#draftWriting,#writingEditor,#openDesignForm,#newWriting'),
        privateText:document.body.innerText.includes('Private design draft')||document.body.innerText.includes('Private essay'),
        broken:[...document.images].filter(i=>i.complete&&i.naturalWidth===0).length
      }));
      if(result.viewport!==mobile||result.over||result.drafts||result.privateText||result.broken)warnings.push(width+' '+name+' '+JSON.stringify(result));
      if(name==='index.html'){
        for(const language of ['pt','it','en']){
          await page.locator('.language [data-lang="'+language+'"]').click();
          await page.evaluate(()=>document.fonts.ready);
          const problems=await page.evaluate(()=>{
            const links=[...document.querySelectorAll('.poster a[href]')];
            const w=innerWidth, bad=[];
            for(const a of links){
              a.scrollIntoView({block:'center',behavior:'instant'});
              const r=a.getBoundingClientRect(), s=getComputedStyle(a);
              const pt=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
              if(!a.innerText.trim()||s.display==='none'||r.left<-1||r.right>w+1||
                !pt||!(a===pt||a.contains(pt)))bad.push(a.className+' invisible, clipped, or covered');
            }
            return bad;
          });
          if(problems.length)warnings.push(width+' '+language+' opening: '+problems.join('; '));
        }
        await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      }
      if(name==='writing.html'){
        await page.getByRole('button',{name:'Test publication'}).click();
        if(!await page.locator('#writingReader').isVisible())warnings.push(width+' writing reader failed');
        await page.locator('#closeReader').click();
        await page.locator('[data-category="film"]').click();
        if(await page.locator('.writing-entry').count())warnings.push(width+' archive filter failed');
        await page.locator('[data-category="all"]').click();
      }
      if(name==='project-adlibs.html'){
        const figures=page.locator('.ad-zoom');
        if(await figures.count()!==8)warnings.push(width+' AdLibs figure count');
        const merch=await page.locator('.ad-merch-art img').evaluate(async image=>{await image.decode();return {w:image.naturalWidth,h:image.naturalHeight,ratio:image.getBoundingClientRect().width/image.getBoundingClientRect().height}});
        if(merch.w!==1034||merch.h!==780||merch.ratio<1.2)warnings.push(width+' merchandise is not landscape');
        const player=page.locator('#adCommercialVideo');
        if((await fetch(base+'/assets/adlibs/commercial.mp4',{method:'HEAD'})).ok){
          await player.waitFor({state:'visible',timeout:10000});
          if(!await player.evaluate(async v=>{v.muted=true;await v.play();await new Promise(r=>setTimeout(r,300));const ok=v.currentTime>0;v.pause();return ok}))warnings.push(width+' commercial playback failed');
        }else if(await player.isVisible()||!await page.locator('#adVideoPending').isVisible())warnings.push(width+' commercial fallback failed');
        for(const figure of await figures.all()){
          await figure.scrollIntoViewIfNeeded();
          if(!await figure.locator('img').evaluate(async image=>{try{await image.decode();return image.naturalWidth>0}catch{return false}}))warnings.push(width+' AdLibs image failed');
        }
        for(const language of ['pt','it','en']){
          await page.locator('.chapter-language [data-lang="'+language+'"]').first().click();
          if(await page.locator('html').getAttribute('lang')!==language)warnings.push(width+' AdLibs language failed');
          const first=figures.first();
          await first.click();
          if(!await page.locator('#adLightbox').isVisible()||!await page.locator('#adLarge').getAttribute('src'))warnings.push(width+' AdLibs lightbox failed');
          await page.locator('#adClose').click();
        }
        await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      }
      if(name==='project-artwork.html'){
        const correctOrder=await page.locator('.art-fish').evaluate(s=>s.querySelector('.art-sequence').getBoundingClientRect().bottom<s.querySelector('.art-fish-final').getBoundingClientRect().top+20);
        if(!correctOrder)warnings.push(width+' fishbowl process order failed');
        const lakeFrames=page.locator('.art-lake .art-frames .ad-zoom');
        if(await lakeFrames.count()!==3)warnings.push(width+' lake triptych count');
        const rects=await lakeFrames.evaluateAll(links=>links.map(l=>{const r=l.getBoundingClientRect();return {y:r.top,w:r.width}}));
        if(rects.some(r=>Math.abs(r.y-rects[0].y)>2||Math.abs(r.w-rects[0].w)>2))warnings.push(width+' lake strip alignment');
        await lakeFrames.last().click();
        if(!await page.locator('#adLightbox').isVisible())warnings.push(width+' artwork expansion failed');
        await page.locator('#adClose').click();
      }
      if(name==='about.html'){
        const wine=await page.locator('.chapter-collage-about').evaluate(e=>getComputedStyle(e).backgroundColor);
        if(wine!=='rgb(120, 46, 64)')warnings.push(width+' about palette failed: '+wine);
        for(const language of ['pt','it','en']){
          await page.locator('[data-lang="'+language+'"]').first().click();
          if(await page.locator('html').getAttribute('lang')!==language)warnings.push(width+' about language failed');
        }
      }
      if(width===390||width===1440)await page.screenshot({path:'responsive-previews/'+width+'-'+name.replace('.html','.png'),fullPage:true});
    }
    await page.close();
  }
  if(warnings.length){console.error(warnings.join('\n'));process.exitCode=1}
  else console.log('All '+pages.length*6+' page/viewport combinations passed; previews saved.');
}finally{await browser?.close();server.kill()}
