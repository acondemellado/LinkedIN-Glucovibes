// Uso: node componer_real.js <curvas.png> <salida.png> <titulo> <resaltado> <nota>
const { chromium } = require('playwright'); const fs = require('fs');
const [curvas, salida, titulo, rojo, nota] = process.argv.slice(2);
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const b64 = fs.readFileSync(curvas).toString('base64');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;background:#FAF8F6;font-family:'Inter',sans-serif;color:#141414;position:relative;overflow:hidden}
h1{position:absolute;top:60px;left:60px;width:960px;text-align:center;font-weight:800;font-size:62px;line-height:1.1;letter-spacing:-1px;text-wrap:balance}
h1 .r{color:#F2594B}
.card{position:absolute;top:290px;left:70px;width:940px;background:#fff;border-radius:28px;padding:24px;box-shadow:0 2px 14px rgba(0,0,0,.06)}
.card img{width:100%;display:block}
.nota{position:absolute;bottom:40px;left:80px;width:920px;text-align:center;font-size:21px;line-height:1.4;color:#6B6B6B;text-wrap:balance}
</style></head><body>
<h1>${esc(titulo)}<br><span class="r">${esc(rojo)}</span></h1>
<div class="card"><img src="data:image/png;base64,${b64}"></div>
<div class="nota">${esc(nota)}</div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
await p.setContent(html,{waitUntil:'load'});
console.log(JSON.stringify(await p.evaluate(()=>({card:document.querySelector('.card').getBoundingClientRect().bottom,nota:document.querySelector('.nota').getBoundingClientRect().top}))));
await p.screenshot({path:salida});await b.close();})();
