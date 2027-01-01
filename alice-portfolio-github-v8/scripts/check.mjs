import { readdir, readFile, access } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { execFileSync } from "node:child_process";
const root=resolve("dist");
let failures=[];
for(const name of await readdir(root)){
 const file=resolve(root,name);
 if(name.endsWith(".js")){try{execFileSync(process.execPath,["--check",file]);}catch{failures.push(name+" — syntax");}}
 if(name.endsWith(".html")){
   const code=await readFile(file,"utf8");
   for(const [,url] of code.matchAll(/(?:href|src)="([^"]+)"/g)){
     if(/^(?:https?:|mailto:|tel:|#|data:)/.test(url))continue;
     try{await access(resolve(dirname(file),url.split("#")[0]));}catch{failures.push(name+" → "+url);}
   }
 }
}
if(failures.length){console.error(failures.join("\n"));process.exit(1)}
console.log("All HTML page links, local assets and JavaScript syntax verified.");
