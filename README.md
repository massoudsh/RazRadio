# Radio Raaz — رادیو راز

A Persian, right-to-left website for Radio Raaz, built with Next.js (App Router) and TypeScript. The layout, brand tokens, and page sections are the same design as the earlier static preview; the content now lives in typed files instead of markup.

## Run locally

Requires Node.js 20.9 or newer.

```sh
npm install
npm run dev
```

The site is served at `http://localhost:3000`. Other scripts:

```sh
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
```

## Run with Docker

```sh
docker compose up -d --build
curl -fsS -o /dev/null http://127.0.0.1:3000/
docker compose down
```

Or without Compose:

```sh
docker build -t radio-raaz:local .
docker run -d --rm --name radio-raaz -p 127.0.0.1:3000:3000 radio-raaz:local
curl -fsS -o /dev/null http://127.0.0.1:3000/
```

The `curl` command exits successfully when the page is served; retry it if the server is still starting. Stop the container with `docker stop radio-raaz`. If host port 3000 is occupied, change the first port in the mapping and in the check (for example to 3001). The image uses the Next.js standalone server as a non-root user, contains no source or uploads, and is bound to the Docker host only; this recipe does not deploy the site publicly.

### If the dependency install times out

The build downloads npm packages inside the container, so a slow or proxied connection can fail with `ETIMEDOUT` on `registry.npmjs.org`. The install stage retries up to eight times and its npm cache is kept between builds, so simply running the build again resumes from where it stopped instead of starting over.

To use a faster mirror, pass a registry (any npm-compatible mirror works):

```sh
NPM_REGISTRY=https://registry.npmmirror.com docker compose up -d --build
```

or, without Compose, `docker build --build-arg NPM_REGISTRY=https://registry.npmmirror.com -t radio-raaz:local .`. If your machine reaches the internet through a proxy or VPN, set the same proxy in Docker Desktop under Settings → Resources → Proxies; a proxy configured only in the host shell is not visible to the build.

## Layout

| Path | Purpose |
|---|---|
| `app/layout.tsx` | Root shell: `<html lang="fa" dir="rtl">`, local Vazirmatn + Estedad fonts, base metadata |
| `app/(site)/layout.tsx` | Brand header, `<main>`, footer, title template |
| `app/(site)/page.tsx` | Home page; reads `?kind=story` or `?kind=talk` to filter the archive |
| `app/(site)/schedule/page.tsx` | Weekly programme timeline; `?day=` picks a day, `?at=HH:MM` freezes the clock |
| `app/(site)/journey/page.tsx` | The seventeen stages of Campbell's hero's journey, in three acts |
| `app/globals.css` | Design tokens and responsive styles |
| `components/` | `Hero`, `ListenRoom` (client player), `EpisodeArchive`, `EpisodeCover`, `About`, `Future` |
| `content/episodes.ts` | Typed episode list and season state |
| `content/schedule.json` | Weekly programme table: day, start time, length, kind, status |
| `content/journey.json` | The 17 stages, their acts, listener questions, and the source credit |
| `content/schedule.ts` | Types, labels, and helpers for the schedule |
| `components/schedule/` | Timeline, tilt cards, live/next state, day tabs, week rhythm |
| `content/site.ts` | Brand text, navigation, contact channels, and roadmap items |
| `lib/format.ts` | Persian number formatting and audio file checks |
| `public/` | Logo and favicon |
| `outputs/` | Planning and brand documents (not served) |

Typography is one system: Vazirmatn for body and UI, Estedad for headings and large numerals, with a shared `--step-*` scale used on every page. Programme cards are layered 3D surfaces; the pointer tilt and specular highlight only run on fine pointers and are disabled under `prefers-reduced-motion`.

The archive filter is a URL parameter, so it works without JavaScript and can be shared. On the schedule page, `?day=sat` selects a day and `?at=20:05` freezes "now" for previews and screenshots. The preview player and the live-clock strip are the only client components; the player reads a file chosen on the device and never uploads it.

## Demo

```sh
npm run build
npm run demo
npm run deck
```

`npm run demo` writes `outputs/radio-raaz-schedule-demo.html`: one self-contained file with the real hero, breadcrumbs, day tabs, and timelines for all seven days. `npm run deck` writes `outputs/hero-journey-deck.html`, a 23-slide deck (title, intro, three act dividers, seventeen stages, closing) with arrow-key navigation, `F` for fullscreen, and a print stylesheet that puts one slide per page. Fonts and the hero photo are inlined, so it opens offline with no server and no external requests. Each panel's clock is frozen a couple of minutes into that day's first programme so the "live" and "next" states are visible.

The schedule content is a proposal for the pilot season, not a confirmed broadcast grid. Times are Tehran time and the note on the page says so.

## Before publishing

- `content/site.ts` still has a placeholder `url`; set the real domain before enabling indexing.
- The contact address in `content/site.ts` uses the reserved `.example` domain on purpose, so nothing is delivered. Replace `contact.email` with the real inbox, then set `href` on the social channel once its handle exists.
- `app/layout.tsx` sets `robots: { index: false }` for the preview. Remove it only with an explicit publishing decision.
- Episodes are marked `in-production` and have no audio. Add an approved `audioSrc` per episode and wire it to the player in the `22` board task.
- `content/schedule.json` holds proposed slots. Confirm each time with the editorial owner before publishing, and keep `status` honest: `ready`, `in-production`, or `draft`.
- `outputs/hero-journey-story.md` is the episode script for the journey programme; it is a production draft, not an approved broadcast script.
- The journey programme sits on Friday 19:00 as a `draft` slot. Move or retime it in `content/schedule.json` once the schedule is agreed.
- `public/schedule-hero.jpg` is an AI-generated placeholder for the schedule hero. Replace it with a licensed photo before launch if the brand direction changes.
- The footer and the "Listen room" copy still say the site is a preview. Update both when the first episode ships.

## Documents

- [Brand guide](outputs/radio-raaz-brand.md)
- [Launch roadmap](outputs/radio-raaz-roadmap.md)
- [Production playbook](outputs/radio-raaz-playbook.md)
- [Starter kit](outputs/radio-raaz-starter.md)
