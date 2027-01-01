const writingDict={
 en:{writingHead:"Writing",writingPublished:"Published writing",writingSubtitle:"Essays, film notes & other writing.",writingAll:"All",writingEssay:"Essays",writingFilm:"Film & culture",writingNote:"Notes",writingEmpty:"Nothing published yet.",writingNoMatch:"No published writing in this category yet.",writingDrafts:"Draft notebook",writingLocal:"Drafts stay in this browser; export one or send it to ChatGPT to publish it on the site.",writingNew:"New draft +",writingTitle:"Title",writingKind:"Category",writingLanguage:"Language",writingBody:"Text",writingExport:"Export text",writingEdit:"Edit draft",writingDelete:"Remove",writingRead:"Read",writingConfirm:"Remove this draft from this browser?",writingError:"Could not save the draft. Check available browser storage.",writingDraftTag:"Local draft"},
 pt:{writingHead:"Escrita",writingPublished:"Textos publicados",writingSubtitle:"Ensaios, notas de cinema e outros textos.",writingAll:"Todos",writingEssay:"Ensaios",writingFilm:"Cinema e cultura",writingNote:"Notas",writingEmpty:"Ainda não há textos publicados.",writingNoMatch:"Ainda não há textos publicados nesta categoria.",writingDrafts:"Caderno de rascunhos",writingLocal:"Os rascunhos ficam neste navegador; exporte ou envie um ao ChatGPT para publicá-lo no site.",writingNew:"Novo rascunho +",writingTitle:"Título",writingKind:"Categoria",writingLanguage:"Idioma",writingBody:"Texto",writingExport:"Exportar texto",writingEdit:"Editar rascunho",writingDelete:"Remover",writingRead:"Ler",writingConfirm:"Remover este rascunho deste navegador?",writingError:"Não foi possível salvar. Verifique o armazenamento disponível.",writingDraftTag:"Rascunho local"},
 it:{writingHead:"Scrittura",writingPublished:"Testi pubblicati",writingSubtitle:"Saggi, appunti sul cinema e altri testi.",writingAll:"Tutti",writingEssay:"Saggi",writingFilm:"Cinema e cultura",writingNote:"Appunti",writingEmpty:"Non ci sono ancora testi pubblicati.",writingNoMatch:"Non ci sono ancora testi in questa categoria.",writingDrafts:"Quaderno delle bozze",writingLocal:"Le bozze restano in questo browser; esportane una o inviala a ChatGPT per pubblicarla sul sito.",writingNew:"Nuova bozza +",writingTitle:"Titolo",writingKind:"Categoria",writingLanguage:"Lingua",writingBody:"Testo",writingExport:"Esporta testo",writingEdit:"Modifica bozza",writingDelete:"Rimuovi",writingRead:"Leggi",writingConfirm:"Rimuovere questa bozza dal browser?",writingError:"Impossibile salvare la bozza. Controlla lo spazio disponibile.",writingDraftTag:"Bozza locale"}
};
for(const language of Object.keys(writingDict))Object.assign(translations[language],writingDict[language]);
setLanguage(lang);
const writingList=document.getElementById("publishedWriting");
if(writingList){
 const w=(key)=>writingDict[lang][key]||key;
 const validItem=x=>x&&typeof x.id==="string"&&typeof x.title==="string"&&typeof x.body==="string"&&["essay","film","note"].includes(x.category);
 const published=(Array.isArray(window.alicePublishedWriting)?window.alicePublishedWriting:[]).filter(validItem);
 let filter="all",reading=null;
 const reader=document.getElementById("writingReader"),empty=document.getElementById("writingEmpty");
 const categoryName=category=>w({essay:"writingEssay",film:"writingFilm",note:"writingNote"}[category]);
 function node(tag,cls,value){let n=document.createElement(tag);if(cls)n.className=cls;if(value!==undefined)n.textContent=value;return n}
 function button(text,fn,cls){let b=node("button",cls,text);b.type="button";b.addEventListener("click",fn);return b}
 function dateText(d){if(!d)return "";try{return new Intl.DateTimeFormat(lang==="pt"?"pt-BR":lang,{year:"numeric",month:"short",day:"numeric"}).format(new Date(d+"T12:00:00"))}catch{return d}}
 function entry(item){
  const row=node("article","writing-entry"),meta=node("div","entry-meta",[categoryName(item.category),item.language?.toUpperCase(),dateText(item.date)].filter(Boolean).join(" · "));
  const copy=node("div");let title=button(item.title,()=>openReader(item),"entry-title");copy.append(title,node("p","entry-excerpt",item.body.trim().replace(/\s+/g," ").slice(0,180)+(item.body.length>180?"…":"")));
  const actions=node("div","entry-actions");
  actions.append(button(w("writingRead"),()=>openReader(item)));
  row.append(meta,copy,actions);return row;
 }
 function render(){
  writingList.replaceChildren();
  const result=published.filter(x=>filter==="all"||x.category===filter);
  for(const x of result)writingList.append(entry(x));
  empty.hidden=result.length>0;empty.querySelector("p").textContent=w(filter==="all"?"writingEmpty":"writingNoMatch");
 }
 function openReader(item){reading=item;document.getElementById("readerTitle").textContent=item.title;document.getElementById("readerMeta").textContent=[categoryName(item.category),item.language?.toUpperCase(),dateText(item.date)].filter(Boolean).join(" · ");let body=document.getElementById("readerBody");body.replaceChildren();body.lang=item.language||lang;for(const para of item.body.trim().split(/\n\s*\n/)){if(para.trim())body.append(node("p","",para))}reader.showModal()}
 document.getElementById("closeReader").addEventListener("click",()=>reader.close());
 document.getElementById("exportWriting").addEventListener("click",()=>{if(!reading)return;const markdown="# "+reading.title+"\n\n"+reading.date+" · "+categoryName(reading.category)+" · "+reading.language+"\n\n"+reading.body+"\n";let a=document.createElement("a");let url=URL.createObjectURL(new Blob([markdown],{type:"text/markdown;charset=utf-8"}));a.href=url;a.download=reading.title.replace(/[^a-zA-Z0-9_-]+/g,"-").slice(0,70)||"writing";a.download+=".md";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
 document.querySelectorAll("#archiveFilters button").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.category;document.querySelectorAll("#archiveFilters button").forEach(btn=>btn.setAttribute("aria-pressed",String(btn===b)));render()}));
 document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",render));render();
}
