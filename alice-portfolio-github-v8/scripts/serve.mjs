import { createServer } from "node:http";
import { stat } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { resolve, extname, sep } from "node:path";
const root = resolve("dist");
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".svg":"image/svg+xml",".jpg":"image/jpeg",".jpeg":"image/jpeg",".png":"image/png",".webp":"image/webp",".ttf":"font/ttf",".mp4":"video/mp4",".vtt":"text/vtt; charset=utf-8"};
createServer(async (req,res)=>{
  try {
    const pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
    let path=resolve(root,"."+pathname);
    if(path!==root&&!path.startsWith(root+sep)){res.writeHead(403);return res.end();}
    if((await stat(path)).isDirectory())path=resolve(path,"index.html");
    const info=await stat(path);
    if(!info.isFile())throw new Error("Not a file");
    const headers={"content-type":types[extname(path)]||"application/octet-stream","accept-ranges":"bytes","content-length":info.size};
    let start=0,end=info.size-1,status=200;
    if(req.headers.range && req.method==="GET"){
      const match=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
      if(!match || (!match[1]&&!match[2])){res.writeHead(416,{"content-range":"bytes */"+info.size});return res.end();}
      if(match[1]){start=Number(match[1]);if(match[2])end=Math.min(Number(match[2]),end);}
      else start=Math.max(0,info.size-Number(match[2]));
      if(start>end||start>=info.size){res.writeHead(416,{"content-range":"bytes */"+info.size});return res.end();}
      status=206;headers["content-range"]="bytes "+start+"-"+end+"/"+info.size;headers["content-length"]=end-start+1;
    }
    res.writeHead(status,headers);
    if(req.method==="HEAD"||!info.size)return res.end();
    createReadStream(path,{start,end}).on("error",()=>res.destroy()).pipe(res);
  } catch {res.writeHead(404,{"content-type":"text/plain"});res.end("Not found");}
}).listen(Number(process.env.PORT)||3000,()=>console.log("Portfolio at http://localhost:3000"));
