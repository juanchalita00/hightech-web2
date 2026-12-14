import fs from "node:fs";
import path from "node:path";
import url from "node:url";

const root=path.resolve(path.dirname(url.fileURLToPath(import.meta.url)),"..");
const routes=JSON.parse(fs.readFileSync(path.join(root,"content/routes.json"),"utf8"));
const known=new Set(routes.map(r=>r.path));
known.add("/sitemap.xml");known.add("/robots.txt");known.add("/rss.xml");
// Páginas reales en src/app (también las que no van en el registry público, como /certificados/).
function addAppPaths(dir, prefix=""){
  for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
    if(entry.name.startsWith(".") || entry.name.startsWith("_")) continue;
    const full=path.join(dir,entry.name);
    if(entry.isDirectory()){
      if(entry.name.startsWith("[")) continue;
      addAppPaths(full, `${prefix}/${entry.name}`);
    } else if(/^page\.(tsx|ts|jsx|js)$/.test(entry.name)){
      known.add(prefix ? `${prefix}/` : "/");
    }
  }
}
addAppPaths(path.join(root,"src/app"));
function blogPostExists(clean){
  const match=clean.match(/^\/blog\/([^/]+)\/$/);
  if(!match) return false;
  return ["md","mdx"].some((ext)=>fs.existsSync(path.join(root,"content/blog",`${match[1]}.${ext}`)));
}
function publicFileExists(clean){
  if(clean.includes("..")) return false;
  return fs.existsSync(path.join(root,"public",clean.replace(/^\//,"")));
}
const files=[];
function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const full=path.join(dir,entry.name);if(entry.isDirectory())walk(full);else if(/\.(tsx|ts)$/.test(entry.name))files.push(full);}}
walk(path.join(root,"src"));
const errors=[];let count=0;
for(const file of files){const text=fs.readFileSync(file,"utf8");const rx=/(?:href|sourcePage)=[{]?\s*["'`]([^"'`$]+)["'`]/g;let m;while((m=rx.exec(text))){const href=m[1];if(!href.startsWith("/"))continue;count++;const clean=href.split(/[?#]/)[0];if(clean.includes("["))continue;if(!known.has(clean) && !clean.startsWith("/proyectos/") && !blogPostExists(clean) && !publicFileExists(clean)) errors.push(`${path.relative(root,file)} -> ${clean}`);}}
if(errors.length){console.error("\nLINK GATE FAILED\n");errors.forEach(e=>console.error(`- ${e}`));process.exit(1);}
console.log(`Link gate OK: ${count} rutas internas literales comprobadas.`);
