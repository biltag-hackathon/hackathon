// Precache the complete static shell, never API requests or student data.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
const files = (await readdir("out", { recursive: true })).filter(
  (f) =>
    (/\.(js|css|woff2|jpg|wasm)$/.test(f) && f !== "sw.js") ||
    f === "index.html",
);
const hash = createHash("sha256");
for (const file of files) hash.update(await readFile("out/" + file));
const paths = files.map((f) => (f === "index.html" ? "/" : "/" + f));
await writeFile(
  "out/sw.js",
  `
const name='esitai-${hash.digest("hex").slice(0, 16)}'
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(${JSON.stringify(paths)}))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('esitai-')&&key!==name)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return
 e.respondWith((async()=>{
 const cache=await caches.open(name)
 // A navigation must use the same release as its cached JS, even on a stalled connection.
 if(e.request.mode==='navigate' && new URL(e.request.url).pathname==='/')return await cache.match('/')||fetch(e.request)
 return await cache.match(e.request)||fetch(e.request)
 })())
})
`,
);
