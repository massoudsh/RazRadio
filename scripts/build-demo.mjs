// Renders the real schedule page into one self-contained HTML file.
// Usage: npm run build && node scripts/build-demo.mjs [outFile]
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const PORT = Number(process.env.DEMO_PORT ?? 3987);
const BASE = `http://127.0.0.1:${PORT}`;
const OUT = resolve(process.argv[2] ?? "outputs/radio-raaz-schedule-demo.html");
const ROOT = resolve(import.meta.dirname, "..");
// Prefer the small demo copy; fall back to the site image so a fresh clone still builds.
const PHOTO = [
  resolve(ROOT, "outputs/assets/schedule-hero-demo.jpg"),
  resolve(ROOT, "public/schedule-hero.jpg"),
].find((candidate) => existsSync(candidate));

const { days } = JSON.parse(await readFile(resolve(ROOT, "content/schedule.json"), "utf8"));

if (!existsSync(resolve(ROOT, ".next/BUILD_ID"))) {
  console.error("No production build found. Run `npm run build` first.");
  process.exit(1);
}

function clockPlus(time, minutes) {
  const [h, m] = time.split(":").map(Number);
  const total = (h * 60 + m + minutes) % 1440;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

const fa = (value) => String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

async function waitForServer() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try {
      const response = await fetch(`${BASE}/schedule`);
      if (response.ok) return;
    } catch {
      // server is still starting
    }
    await new Promise((done) => setTimeout(done, 500));
  }
  throw new Error("The preview server did not start in time.");
}

function extract(html, pattern, label) {
  const match = html.match(pattern);
  if (!match) throw new Error(`${label} markup not found.`);
  return match[0];
}

const server = spawn(
  resolve(ROOT, "node_modules/.bin/next"),
  ["start", "-p", String(PORT), "-H", "127.0.0.1"],
  { cwd: ROOT, stdio: "ignore", env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" } },
);

try {
  await waitForServer();

  // Freeze the clock a couple of minutes into each day's first programme,
  // so every panel shows a live card and an upcoming one.
  const panels = [];
  for (const day of days) {
    const at = day.slots.length ? clockPlus(day.slots[0].start, 2) : "20:00";
    const html = await (await fetch(`${BASE}/schedule?day=${day.id}&at=${at}`)).text();
    const timeline = extract(html, /<div class="timeline-wrap">[\s\S]*?<\/ol>/, "Timeline");
    panels.push({
      day,
      // The demo has no archive page, so episode links become plain labels.
      timeline: `${timeline.replace(
        /<a href="\/#episodes">([\s\S]*?)<\/a>/g,
        "<span>$1</span>",
      )}</div>`,
    });
  }

  const first = await (await fetch(`${BASE}/schedule?at=20:05`)).text();
  const hero = extract(first, /<section class="schedule-hero"[\s\S]*?<\/section>/, "Hero");
  const legend = extract(first, /<ul class="legend"[\s\S]*?<\/ul>/, "Legend");
  const crumbs = extract(first, /<nav class="crumbs"[\s\S]*?<\/nav>/, "Breadcrumbs")
    .replace(/<a href="\/">خانه<\/a>/, "<span>خانه</span>");

  const photo = `data:image/jpeg;base64,${(await readFile(PHOTO)).toString("base64")}`;

  const cssHrefs = [...first.matchAll(/<link[^>]+href="(\/_next\/static\/[^"]+\.css)"/g)].map((m) => m[1]);
  let css = "";
  for (const href of new Set(cssHrefs)) {
    const text = await (await fetch(`${BASE}${href}`)).text();
    const refs = [...text.matchAll(/url\((['"]?)([^)'"]+)\1\)/g)]
      .map((match) => ({ from: match[0], ref: match[2] }))
      .filter((item) => !item.ref.startsWith("data:"));
    const inlined = await Promise.all(
      refs.map(async ({ from, ref }) => {
        const asset = await fetch(new URL(ref, `${BASE}${href}`).href);
        const type = asset.headers.get("content-type") ?? "font/woff";
        const body = Buffer.from(await asset.arrayBuffer()).toString("base64");
        return { from, to: `url(data:${type};base64,${body})` };
      }),
    );
    css += inlined.reduce((out, item) => out.replace(item.from, item.to), text);
  }
  // The hero photo is a public file; inline it so the demo works offline.
  css = css.replaceAll("url('/schedule-hero.jpg')", `url('${photo}')`);

  const tabs = panels
    .map(
      ({ day }, index) =>
        `<input type="radio" name="day" id="day-${day.id}"${index === 0 ? " checked" : ""}>` +
        `<label for="day-${day.id}">${day.name}<small>${fa(day.slots.length)} برنامه</small></label>`,
    )
    .join("");

  const panelMarkup = panels
    .map(({ day, timeline }) => `<section class="demo-panel" data-day="${day.id}">${timeline}</section>`)
    .join("");

  const switchCss = panels
    .map(
      ({ day }) =>
        `#day-${day.id}:checked+label{background:var(--lav);color:#191330}` +
        `#day-${day.id}:checked+label small{color:#3a2f60}` +
        `#day-${day.id}:checked~.demo-panels .demo-panel[data-day="${day.id}"]{display:block}`,
    )
    .join("\n");

  const demo = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>دموی برنامه‌های رادیو راز</title>
<style>
${css}
</style>
<style>
body{background:radial-gradient(ellipse at 20% 0%,#2c2247 0%,#18142c 55%,#120f22 100%);min-height:100vh}
.demo-shell{width:min(100% - 3.25rem,73rem);margin-inline:auto;padding-block:1.4rem 3rem}
.demo-week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:.3rem;padding:.3rem;border-radius:1rem;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);backdrop-filter:blur(18px);margin-bottom:1.4rem}
.demo-week input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
.demo-week label{display:grid;justify-items:center;gap:.1rem;padding:.55rem .2rem;border-radius:.72rem;font-size:.86rem;font-weight:700;color:var(--muted);cursor:pointer}
.demo-week label small{font-size:.64rem;font-weight:500;color:#9d93b5}
.demo-week label:hover{background:rgba(255,255,255,.06);color:var(--text)}
.demo-week input:focus-visible+label{outline:2px solid var(--accent);outline-offset:2px}
.demo-panels{grid-column:1/-1;display:grid}
.demo-panel{display:none;grid-column:1;grid-row:1}
.demo-banner{display:flex;flex-wrap:wrap;gap:.6rem 1rem;align-items:center;justify-content:space-between;border:1px solid rgba(213,250,104,.28);background:rgba(213,250,104,.07);border-radius:.8rem;padding:.5rem .85rem;margin-bottom:1.2rem;font-size:.76rem;color:#dfe9c8}
.demo-banner b{color:var(--accent)}
.demo-banner a{color:var(--accent);font-weight:700}
${switchCss}
@media(max-width:700px){.demo-week{grid-template-columns:repeat(4,minmax(0,1fr))}}
</style>
</head>
<body>
<div class="wrap">${crumbs}</div>
${hero}
<div class="demo-shell">
  <p class="demo-banner"><span><b>دمو:</b> ساعت هر روز روی چند دقیقه بعد از شروع برنامهٔ اول ثابت شده تا وضعیت «همین حالا» را ببینی.</span><a href="/schedule">صفحهٔ واقعی ↙</a></p>
  ${legend}
  <div class="demo-week">
  ${tabs}
  <div class="demo-panels">${panelMarkup}</div>
  </div>
</div>
</body>
</html>
`;

  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, demo, "utf8");
  console.log(`Demo written to ${OUT} (${(Buffer.byteLength(demo) / 1024).toFixed(0)} KB)`);
} finally {
  server.kill("SIGTERM");
}
