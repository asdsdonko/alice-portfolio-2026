import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
const root = resolve("dist");
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".svg":"image/svg+xml",".jpg":"image/jpeg",".jpeg":"image/jpeg",".png":"image/png",".webp":"image/webp",".ttf":"font/ttf",".mp4":"video/mp4",".vtt":"text/vtt; charset=utf-8"};
createServer(async (req,res)=>{
  try {
    const pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
    let path=resolve(root,"."+pathname);
    if(path!==root&&!path.startsWith(root+sep)){res.writeHead(403);return res.end();}
    if((await stat(path)).isDirectory())path=resolve(path,"index.html");
    res.writeHead(200,{"content-type":types[extname(path)]||"application/octet-stream"});res.end(await readFile(path));
  } catch {res.writeHead(404,{"content-type":"text/plain"});res.end("Not found");}
}).listen(Number(process.env.PORT)||3000,()=>console.log("Portfolio at http://localhost:3000"));
