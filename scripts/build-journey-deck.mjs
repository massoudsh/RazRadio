// Builds a self-contained slide deck from content/journey.json.
// Usage: node scripts/build-journey-deck.mjs [outFile]
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const OUT = resolve(process.argv[2] ?? "outputs/hero-journey-deck.html");

const data = JSON.parse(await readFile(resolve(ROOT, "content/journey.json"), "utf8"));
const font = async (name) =>
  `data:font/woff;base64,${(await readFile(resolve(ROOT, "app/fonts", name))).toString("base64")}`;

const [regular, medium, bold, semi, extra] = await Promise.all([
  font("Vazirmatn-Regular.woff"),
  font("Vazirmatn-Medium.woff"),
  font("Vazirmatn-Bold.woff"),
  font("Estedad-SemiBold.woff"),
  font("Estedad-ExtraBold.woff"),
]);

const logo = (await readFile(resolve(ROOT, "public/radio-raaz-logo.svg"), "utf8"))
  .replace(/<\?xml[^>]*\?>/g, "")
  .replace(/\s*<title[^>]*>[\s\S]*?<\/title>/g, "")
  .trim();

const fa = (value) => String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
const esc = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const slides = [];

slides.push(`
<section class="slide slide-title" data-act="title">
  <div class="mark">${logo}</div>
  <p class="kicker">رادیو راز · پروندهٔ اسطوره</p>
  <h1>${esc(data.title)}</h1>
  <p class="sub">${esc(data.subtitle)}</p>
  <p class="meta">${fa(data.stages.length)} ایستگاه · ${fa(data.acts.length)} پرده · برنامهٔ ۳۵ دقیقه‌ای</p>
</section>`);

slides.push(`
<section class="slide" data-act="intro">
  <p class="kicker">چرا این نقشه</p>
  <h2 class="big">نقشه است،<br><em>نه چک‌لیست.</em></h2>
  <p class="lead">کمبل قصه‌های فرهنگ‌های مختلف را کنار هم گذاشت و یک مسیر مشترک دید: جدا شدن، آزمون دادن، برگشتن با چیزی گران‌بها.</p>
  <p class="note">${esc(data.caveat)}</p>
</section>`);

for (const act of data.acts) {
  const stages = data.stages.filter((stage) => stage.act === act.id);
  slides.push(`
<section class="slide slide-act" data-act="${act.id}">
  <span class="act-num">${esc(act.number)}</span>
  <p class="kicker">پردهٔ ${esc(act.number)} · ${esc(act.range)}</p>
  <h2 class="act-title">${esc(act.title)}</h2>
  <p class="act-en" lang="en" dir="ltr">${esc(act.english)}</p>
  <p class="lead">${esc(act.summary)}</p>
  <ol class="act-list">
    ${stages.map((stage) => `<li><span>${fa(stage.number)}</span>${esc(stage.title)}</li>`).join("")}
  </ol>
</section>`);

  for (const stage of stages) {
    slides.push(`
<section class="slide slide-stage" data-act="${act.id}">
  <header class="stage-head">
    <span class="stage-num">${fa(stage.number)}</span>
    <span class="stage-act">${esc(act.title)}</span>
    <span class="stage-en" lang="en" dir="ltr">${esc(stage.english)}</span>
  </header>
  <h2 class="stage-title">${esc(stage.title)}</h2>
  <p class="stage-lead">${esc(stage.lead)}</p>
  <p class="stage-body">${esc(stage.body)}</p>
  <p class="stage-q"><span aria-hidden="true">؟</span>${esc(stage.question)}</p>
</section>`);
  }
}

slides.push(`
<section class="slide slide-close" data-act="close">
  <p class="kicker">سؤال این هفته</p>
  <h2 class="big">کدام ایستگاه<br><em>شبیه الان توست؟</em></h2>
  <p class="lead">لازم نیست جوابش را برای ما بفرستی. اما یک بار، برای خودت جوابش را بده.</p>
  <p class="credit">${esc(data.source.title)} · ${esc(data.source.publisher)} · ${esc(data.source.note)}</p>
</section>`);

const html = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${esc(data.title)} — ${esc(data.subtitle)}</title>
<style>
@font-face{font-family:Vazirmatn;src:url(${regular}) format('woff');font-weight:400;font-display:swap}
@font-face{font-family:Vazirmatn;src:url(${medium}) format('woff');font-weight:500;font-display:swap}
@font-face{font-family:Vazirmatn;src:url(${bold}) format('woff');font-weight:700;font-display:swap}
@font-face{font-family:Estedad;src:url(${semi}) format('woff');font-weight:600;font-display:swap}
@font-face{font-family:Estedad;src:url(${extra}) format('woff');font-weight:800;font-display:swap}

:root{
  --ink:#171331;--deep:#100d1f;--text:#f8f5ff;--muted:#c3b8da;--accent:#d5fa68;--lav:#bfa5ff;
  --body:Vazirmatn,Tahoma,sans-serif;--display:Estedad,Vazirmatn,Tahoma,sans-serif;
  --glow:#7a5ad6;
}
*,*::before,*::after{box-sizing:border-box}
html,body{height:100%}
body{margin:0;background:var(--deep);color:var(--text);font-family:var(--body);line-height:1.8;overflow:hidden;
  -webkit-font-smoothing:antialiased}
.deck{position:relative;height:100dvh;width:100%;display:grid;place-items:center;overflow:hidden}
.bg{position:absolute;inset:0;z-index:0;background:
  radial-gradient(60rem 40rem at 15% 10%,var(--glow-soft) 0%,transparent 62%),
  radial-gradient(50rem 34rem at 85% 92%,rgba(63,127,99,.32) 0%,transparent 60%),
  linear-gradient(180deg,#1d1838 0%,var(--ink) 55%,var(--deep) 100%);
  transition:background .7s ease;filter:saturate(1.05)}
body{--glow-soft:rgba(122,90,214,.42)}
body[data-act="separation"]{--glow-soft:rgba(122,90,214,.45)}
body[data-act="initiation"]{--glow-soft:rgba(150,96,190,.42)}
body[data-act="return"]{--glow-soft:rgba(74,150,120,.38)}
body[data-act="close"]{--glow-soft:rgba(191,165,255,.34)}
.bg::after{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.055) 1px,transparent 1px);
  background-size:3px 3px;opacity:.5}

.slide{position:absolute;inset:0;z-index:1;display:none;flex-direction:column;justify-content:center;
  padding:clamp(2rem,6vw,5rem) clamp(1.5rem,7vw,7rem) clamp(4.5rem,9vw,6rem);max-width:78rem;margin-inline:auto;width:100%}
.slide[data-active]{display:flex;animation:enter .5s cubic-bezier(.2,.7,.25,1)}
@keyframes enter{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}

.kicker{margin:0 0 .8rem;color:var(--lav);font-size:clamp(.75rem,1.5vw,.95rem);font-weight:500;letter-spacing:.02em}
.kicker::before{content:"";display:inline-block;width:.45rem;height:.45rem;border-radius:50%;background:var(--accent);
  margin-inline-end:.5rem;vertical-align:.08em}
h1,h2{font-family:var(--display);font-weight:800;letter-spacing:-.04em;line-height:1.12;margin:0 0 .6rem}
h1{font-size:clamp(3rem,9vw,7rem)}
.sub{margin:0 0 1.4rem;color:var(--lav);font-size:clamp(1.1rem,2.6vw,1.9rem);font-weight:500}
.meta{margin:0;color:var(--muted);font-size:clamp(.8rem,1.6vw,1rem)}
.big{font-size:clamp(2.2rem,6vw,4.6rem);line-height:1.16}
.big em{font-style:normal;color:var(--accent)}
.lead{margin:.9rem 0 0;color:var(--muted);font-size:clamp(1rem,2.1vw,1.35rem);line-height:2;max-width:44rem}
.note{margin:1.4rem 0 0;padding-inline-start:.9rem;border-inline-start:2px solid rgba(213,250,104,.5);
  color:#a99fc0;font-size:clamp(.8rem,1.5vw,.95rem);max-width:40rem}

/* title slide */
.slide-title .mark{width:clamp(3.4rem,7vw,5rem);margin-bottom:1.2rem}
.slide-title .mark svg{display:block;width:100%;height:auto}

/* act dividers */
.slide-act .act-num{font-family:var(--display);font-weight:800;font-size:clamp(5rem,16vw,12rem);line-height:.9;
  color:transparent;-webkit-text-stroke:1.5px rgba(191,165,255,.55);margin-bottom:.4rem}
.act-title{font-size:clamp(2.6rem,7vw,5rem)}
.act-en{margin:-.2rem 0 1rem;color:#8d84a3;font-size:clamp(.8rem,1.5vw,.95rem);letter-spacing:.06em}
.act-list{list-style:none;display:flex;flex-wrap:wrap;gap:.4rem;margin:1.6rem 0 0;padding:0}
.act-list li{display:inline-flex;align-items:center;gap:.45rem;padding:.3rem .8rem;border-radius:999px;
  border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:var(--muted);
  font-size:clamp(.72rem,1.4vw,.88rem)}
.act-list li span{color:var(--accent);font-weight:700;font-size:.85em}

/* stage slides */
.stage-head{display:flex;align-items:center;gap:.7rem;flex-wrap:wrap;margin-bottom:1rem}
.stage-num{display:grid;place-items:center;min-width:2.9rem;height:2.9rem;padding-inline:.5rem;border-radius:.8rem;
  font-family:var(--display);font-weight:800;font-size:1.3rem;color:#191330;
  background:linear-gradient(180deg,#e2ff8f,#c9f15a);box-shadow:0 8px 20px -10px rgba(213,250,104,.9)}
.stage-act{font-size:clamp(.75rem,1.5vw,.9rem);color:var(--lav)}
.stage-en{margin-inline-start:auto;color:#8d84a3;font-size:clamp(.68rem,1.3vw,.82rem);letter-spacing:.04em}
.stage-title{font-size:clamp(2rem,5.4vw,3.8rem);margin:0 0 .5rem}
.stage-lead{margin:0 0 .8rem;font-size:clamp(1rem,2.2vw,1.4rem);line-height:1.9;color:var(--text);max-width:46rem}
.stage-body{margin:0;color:var(--muted);font-size:clamp(.85rem,1.7vw,1.05rem);line-height:2;max-width:46rem}
.stage-q{margin:1.4rem 0 0;padding-top:.9rem;border-top:1px solid rgba(255,255,255,.1);
  color:var(--lav);font-size:clamp(.85rem,1.7vw,1.05rem);max-width:46rem}
.stage-q span{margin-inline-end:.45rem;color:var(--accent);font-weight:700}
.slide-close .credit{margin-top:1.8rem;color:#8d84a3;font-size:clamp(.7rem,1.4vw,.85rem);max-width:40rem}

/* chrome */
.chrome{position:absolute;inset-block-end:0;inset-inline:0;z-index:2;display:flex;align-items:center;gap:1rem;
  padding:.9rem clamp(1rem,4vw,2.2rem);background:linear-gradient(0deg,rgba(16,13,31,.9),transparent)}
.counter{font-family:var(--display);font-weight:600;font-size:.9rem;color:var(--muted);font-variant-numeric:tabular-nums;direction:ltr}
.progress{flex:1;height:3px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden}
.progress span{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--accent),#9fe05a);
  box-shadow:0 0 12px rgba(213,250,104,.7);transition:width .35s ease}
.buttons{display:flex;gap:.4rem}
.buttons button{width:2.4rem;height:2.4rem;border-radius:.6rem;border:1px solid rgba(255,255,255,.16);
  background:rgba(255,255,255,.06);color:var(--text);font-size:1rem;cursor:pointer;
  display:grid;place-items:center;transition:background .2s,border-color .2s}
.buttons button:hover{background:rgba(255,255,255,.12);border-color:rgba(191,165,255,.5)}
.buttons button:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.brandline{position:absolute;inset-block-start:1rem;inset-inline-start:clamp(1rem,4vw,2.2rem);z-index:2;
  display:flex;align-items:center;gap:.5rem;color:#8d84a3;font-size:.75rem}
.brandline svg{width:22px;height:22px}
.hint{position:absolute;inset-block-start:1rem;inset-inline-end:clamp(1rem,4vw,2.2rem);z-index:2;
  color:#6f6390;font-size:.7rem}

/* print: one slide per page */
@media print{
  @page{size:A4 landscape;margin:0}
  body{overflow:visible;background:#fff}
  .deck{display:block;height:auto}
  .bg,.chrome,.brandline,.hint{display:none!important}
  .slide{position:static;display:flex!important;page-break-after:always;height:100vh;animation:none;
    background:#100d1f;-webkit-print-color-adjust:exact;print-color-adjust:exact}
}
@media (prefers-reduced-motion:reduce){
  .slide[data-active]{animation:none}
  .bg{transition:none}
}
@media (max-width:560px){
  .stage-en{margin-inline-start:0;width:100%}
  .brandline .name{display:none}
}
</style>
</head>
<body>
<div class="deck">
  <div class="bg" aria-hidden="true"></div>
  <div class="brandline">${logo}<span class="name">رادیو راز</span></div>
  <p class="hint">← → برای جابه‌جایی · F برای تمام‌صفحه</p>
${slides.map((slide) => slide.trim()).join("\n")}
  <div class="chrome">
    <span class="counter" id="counter">۱ / ${fa(slides.length)}</span>
    <div class="progress"><span id="bar"></span></div>
    <div class="buttons">
      <button type="button" id="prev" aria-label="اسلاید قبلی">→</button>
      <button type="button" id="next" aria-label="اسلاید بعدی">←</button>
    </div>
  </div>
</div>
<script>
(function(){
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var counter = document.getElementById('counter');
  var bar = document.getElementById('bar');
  var fa = function(n){ return String(n).replace(/\\d/g, function(d){ return '۰۱۲۳۴۵۶۷۸۹'[+d]; }); };
  var index = 0;

  function show(next, push){
    index = Math.max(0, Math.min(slides.length - 1, next));
    slides.forEach(function(slide, i){ slide.toggleAttribute('data-active', i === index); });
    document.body.dataset.act = slides[index].dataset.act || 'intro';
    counter.textContent = fa(index + 1) + ' / ' + fa(slides.length);
    bar.style.width = ((index + 1) / slides.length * 100) + '%';
    if (push !== false) history.replaceState(null, '', '#' + (index + 1));
  }

  function go(step){ show(index + step); }

  document.getElementById('next').addEventListener('click', function(){ go(1); });
  document.getElementById('prev').addEventListener('click', function(){ go(-1); });

  document.addEventListener('keydown', function(event){
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    switch (event.key){
      case 'ArrowLeft': case 'ArrowDown': case 'PageDown': case ' ':
        event.preventDefault(); go(1); break;
      case 'ArrowRight': case 'ArrowUp': case 'PageUp':
        event.preventDefault(); go(-1); break;
      case 'Home': event.preventDefault(); show(0); break;
      case 'End': event.preventDefault(); show(slides.length - 1); break;
      case 'f': case 'F':
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen();
        break;
    }
  });

  var startX = null;
  document.addEventListener('touchstart', function(e){ startX = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', function(e){
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) go(dx > 0 ? -1 : 1);
    startX = null;
  }, { passive: true });

  var fromHash = parseInt(location.hash.replace('#', ''), 10);
  show(Number.isFinite(fromHash) && fromHash > 0 ? fromHash - 1 : 0, false);
})();
</script>
</body>
</html>
`;

await mkdir(dirname(OUT), { recursive: true });
await writeFile(OUT, html, "utf8");
console.log(`Deck written to ${OUT} (${(Buffer.byteLength(html) / 1024).toFixed(0)} KB, ${slides.length} slides)`);
