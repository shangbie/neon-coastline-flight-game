const http=require('http'),fs=require('fs'),path=require('path');
const port=process.env.PORT||3000;
const file=path.join(__dirname,'public','index.html');
http.createServer((req,res)=>{fs.readFile(file,(e,d)=>{if(e){res.writeHead(500);res.end('error');}else{res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(d);}});}).listen(port,()=>console.log('listening on '+port));
