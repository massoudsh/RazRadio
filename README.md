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
| `app/(site)/programmes/page.tsx` | The twelve programme ideas from the planning sheet, split into scheduled and unscheduled |
| `app/api/contact/route.ts` | `POST /api/contact` — validates and stores a message |
| `app/api/schedule/route.ts` | `GET /api/schedule[?day=fri]` — the weekly programme |
| `app/api/episodes/route.ts` | `GET /api/episodes[?kind=story|talk]` — the season |
| `app/api/programmes/route.ts` | `GET /api/programmes[?scheduled=true|false]` — the twelve ideas |
| `components/ContactForm.tsx` | The contact dialog: native `<dialog>`, inline validation, submit states |
| `lib/submissions.ts` | JSON-lines storage and the in-memory rate limiter |
| `lib/validate-contact.ts` | Server-side validation and normalisation |
| `app/globals.css` | Design tokens and responsive styles |
| `components/` | `Hero`, `ListenRoom` (client player), `EpisodeArchive`, `EpisodeCover`, `About`, `Future` |
| `content/episodes.ts` | Typed episode list and season state |
| `content/schedule.json` | Weekly programme table: day, start time, length, kind, status |
| `content/journey.json` | The 17 stages, their acts, listener questions, and the source credit |
| `content/schedule.ts` | Types, labels, and helpers for the schedule |
| `content/programmes.json` | The twelve programmes read off the planning sheet, with reading confidence |
| `content/programmes.ts` | Types and helpers for the programme list |
| `components/schedule/` | Timeline, tilt cards, live/next state, day tabs, week rhythm |
| `content/site.ts` | Brand text, navigation, contact channels, and roadmap items |
| `lib/format.ts` | Persian number formatting and audio file checks |
| `public/` | Logo and favicon |
| `outputs/` | Planning and brand documents (not served) |

Typography is one system: Vazirmatn for body and UI, Estedad for headings and large numerals, with a shared `--step-*` scale used on every page. Programme cards are layered 3D surfaces; the pointer tilt and specular highlight only run on fine pointers and are disabled under `prefers-reduced-motion`.

The archive filter is a URL parameter, so it works without JavaScript and can be shared. On the schedule page, `?day=sat` selects a day and `?at=20:05` freezes "now" for previews and screenshots. The preview player and the live-clock strip are the only client components; the player reads a file chosen on the device and never uploads it.

## API

| Endpoint | Method | Notes |
|---|---|---|
| `/api/contact` | POST | JSON body `{channel, name, email, message}`. `201` on success, `422` with per-field errors, `415` for the wrong content type, `413` when the body exceeds 16 KB, `429` when rate limited. |
| `/api/schedule` | GET | The whole week, or one day with `?day=fri`. Unknown day returns `404`. |
| `/api/episodes` | GET | All episodes, or `?kind=story` / `?kind=talk`. Unknown kind returns `400`. |
| `/api/programmes` | GET | All twelve programmes, or `?scheduled=true` / `?scheduled=false`. Any other value returns `400`. |

```sh
curl -X POST http://localhost:3000/api/contact \
  -H 'Content-Type: application/json' \
  -d '{"channel":"hello","name":"نام","email":"you@example.com","message":"یک پیام آزمایشی."}'

curl http://localhost:3000/api/schedule?day=fri
curl http://localhost:3000/api/episodes?kind=talk
curl http://localhost:3000/api/programmes?scheduled=true
```

Submissions are appended to `data/submissions.jsonl`, which is git-ignored. Read them with:

```sh
npm run inbox          # newest first, Tehran time
npm run inbox -- --json
```

Set `SUBMISSIONS_DIR` to store them elsewhere. In Docker, `docker-compose.yml` mounts `./data` so messages survive a rebuild.

**Rate limiting** is in-memory: 20 attempts per client per 10 minutes, and at most 5 saved messages in the same window. Invalid submissions count only toward the attempt limit, so mistyping an email a few times does not lock anyone out. It resets on restart and is per instance — put a shared limiter in front before running more than one replica.

**The endpoint stores messages; it does not send email.** No mail service is configured, so nothing is forwarded anywhere. Wire an email provider or a notification into `saveSubmission` when you have credentials.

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
- Contact messages are written to disk on the server running the app. There is no email delivery yet; see the API section.
- The contact address in `content/site.ts` uses the reserved `.example` domain on purpose, so nothing is delivered. Replace `contact.email` with the real inbox, then set `href` on the social channel once its handle exists.
- `app/layout.tsx` sets `robots: { index: false }` for the preview. Remove it only with an explicit publishing decision.
- Episodes are marked `in-production` and have no audio. Add an approved `audioSrc` per episode and wire it to the player in the `22` board task.
- `content/schedule.json` holds proposed slots. Confirm each time with the editorial owner before publishing, and keep `status` honest: `ready`, `in-production`, or `draft`.
- `outputs/hero-journey-story.md` is the episode script for the journey programme; it is a production draft, not an approved broadcast script.
- The journey programme sits on Friday 19:00 as a `draft` slot. Move or retime it in `content/schedule.json` once the schedule is agreed.
- The twelve programmes on `/programmes` are read off the handwritten planning sheet. Their titles are proposals and the hours are only what the sheet seemed to say. Four readings are uncertain and need the sheet's author to confirm them: سلطنت‌نامه and پل are marked `low` in `content/programmes.json`, while پایش محلی and معاملهٔ خوب are `medium`.
- The English names in `content/programmes.json` are internal labels for filenames and IDs, not approved public translations.
- `public/schedule-hero.jpg` is no longer used: the schedule page opens straight into the week table. The file is kept in case the band comes back; delete it if it does not.
- The footer and the "Listen room" copy still say the site is a preview. Update both when the first episode ships.

## Documents

- [Brand guide](outputs/radio-raaz-brand.md)
- [Launch roadmap](outputs/radio-raaz-roadmap.md)
- [Production playbook](outputs/radio-raaz-playbook.md)
- [Starter kit](outputs/radio-raaz-starter.md)
