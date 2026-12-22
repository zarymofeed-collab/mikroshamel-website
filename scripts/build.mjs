import fs from "node:fs";
const dir=new URL("../",import.meta.url);const f=p=>new URL(p,dir);
const types={"/":"text/html; charset=utf-8","/admin":"text/html; charset=utf-8","/style.css":"text/css; charset=utf-8","/admin.css":"text/css; charset=utf-8","/app.js":"text/javascript; charset=utf-8","/articles.js":"text/javascript; charset=utf-8","/admin.js":"text/javascript; charset=utf-8","/network-hero.webp":"image/webp"};
const assets={};for(const [path,type] of Object.entries(types)){const file=path==="/"?"index.html":path==="/admin"?"admin.html":path.slice(1);const binary=type.startsWith("image/");assets[path]={type,binary,data:binary&&!fs.existsSync(f("public/"+file))?fs.readFileSync(f("public/network-hero.b64"),"utf8").trim():fs.readFileSync(f("public/"+file),binary?"base64":"utf8")}}
const seed=fs.readFileSync(f("public/articles.js"),"utf8").replace(/^const articles\s*=/,"const initialArticles =");
const source="const ASSETS="+JSON.stringify(assets)+";\n"+seed+"\n"+fs.readFileSync(f("worker/core.mjs"),"utf8");
fs.rmSync(f("dist"),{recursive:true,force:true});fs.mkdirSync(f("dist/server"),{recursive:true});fs.mkdirSync(f("dist/.openai"),{recursive:true});fs.writeFileSync(f("dist/server/index.js"),source);if(fs.existsSync(f(".openai/hosting.json")))fs.copyFileSync(f(".openai/hosting.json"),f("dist/.openai/hosting.json"));fs.cpSync(f("drizzle"),f("dist/.openai/drizzle"),{recursive:true});
fs.mkdirSync(f("build"),{recursive:true});fs.writeFileSync(f("build/worker.mjs"),source);
console.log("Worker generated");
