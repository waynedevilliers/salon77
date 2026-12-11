# Salon77 Website

The website of Salon77, the Würzburger Künstlerinitiative e.V. It presents
the courses, teachers, events and rooms, and takes registrations for the
Klein-Montmartre market. It is built with Next.js, React and TypeScript and
is published as a static site, with a few pages rendered per request.

## Requirements and commands

Requirements: Node.js 22 (see `.nvmrc`; run `nvm use`), npm.

```bash
npm install          # install dependencies
cp .env.example .env.local   # fill in the email settings (never commit this)
npm run dev          # development server on http://localhost:3001
npm run build        # production build
npm start            # run the production build
npm run lint         # lint
npm run type-check   # TypeScript
npm run format:check # formatting (Prettier)
npm run knip         # unused files, exports and dependencies
npm test             # unit tests
npm run test:coverage # unit tests with coverage (thresholds as in CI)
npx playwright install chromium   # once, before e2e and the two scripts below
npm run e2e          # browser tests (Playwright)
npm run mobile-check -- http://localhost:3001  # phone view numbers and screenshots
npm run privacy-scan -- http://localhost:3300  # cookies, storage and outside requests (production build)
```

Ports: the dev server uses 3001, `npm start` uses 3000 unless set otherwise,
and the privacy scan and Lighthouse use a production build on 3300.

## Deployment

The site needs a Node.js server; a static export is not enough. It is built
for Vercel but runs on any host with Node.js.

Requirements: Node.js 22 (`.nvmrc`) and npm. About 2 GB of memory for the
build. The `.next` folder must be writable at runtime (page and image cache).

```bash
npm ci                       # exact versions from package-lock.json
npm run build
npm start                    # port 3000
npm start -- -p 8080         # another port (or set PORT=8080)
```

Environment variables (see `.env.example`; set them on the host, never in the
repository):

| Variable | Meaning |
| --- | --- |
| `EMAIL_HOST` | SMTP server for registration emails (required for the form) |
| `EMAIL_PORT` | SMTP port, usually 587 |
| `EMAIL_SECURE` | `true` for port 465, otherwise `false` |
| `EMAIL_USER` | SMTP login; empty if the server needs none |
| `EMAIL_PASS` | SMTP password; empty if the server needs none |
| `EMAIL_FROM` | Sender, for example `Salon77 <info@salon77.de>` (required) |
| `REGISTRATION_EMAIL` | Address that receives Klein-Montmartre registrations (required) |

They are read at runtime, so a change needs a restart, not a new build.
Without the required email variables the form shows an error with a short
code instead of sending. The form can be switched off in
`content/registration.ts` (`enabled`); emails go through Resend (see
`docs/DECISIONS.md`).

What needs the server:

- The Klein-Montmartre registration (`/veranstaltungen/klein-montmartre/anmelden`)
  sends its data through a server action.
- The home page, the Klein-Montmartre page and teacher profiles are partly
  prerendered and stream the rest per request.
- All pages are prerendered and refreshed once a day (`cacheLife('days')` in
  `lib/current-year.ts`).

Images are optimised by next/image with `sharp`, which npm installs with
Next.js for the host's platform (glibc and musl builds are in the lockfile).
Run `npm ci` on the host or in a build image of the same platform, not on a
different machine.

Reverse proxy: the registration rate limit reads the visitor address from the
last entry of `X-Forwarded-For` (`lib/client-key.ts`). The proxy in front of
the app must append the visitor address there (nginx:
`proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;`). With more
than one proxy or a CDN in front, adjust `lib/client-key.ts`. The app must be
reachable only through the proxy (for example `npm start -- -H 127.0.0.1`, or
a firewall rule), or visitors could send their own `X-Forwarded-For` and avoid
the limit. Run one process: the limit is kept in memory per process. Security headers
come from the app (`next.config.ts`); the proxy should not remove them. HTTPS
ends at the proxy. The app sends HSTS with `includeSubDomains; preload`
(`lib/security-headers.ts`), so every subdomain of the domain must serve HTTPS.

Updates: changes reach `main` through a pull request with green CI. To deploy,
pull `main` on the host, then `npm ci`, `npm run build` and restart the
process.

## Folder structure

- `app/`: pages (one folder per route) and global styles in `globals.css`
- `components/`: reusable UI components, with their tests
- `content/`: texts and data: site facts, teachers, courses, events, routes
- `lib/`: helpers (dates, metadata, slugs, structured data), with their tests
- `e2e/`: browser tests
- `scripts/`: dev server helpers and the agents' check scripts
- `public/`: images and files served as they are
- `docs/`: design decisions, remaining work and review reports, see below

## Where content lives

Change texts, dates and images in `content/` rather than in components:

- `content/site.ts`: name, address, phone, email, map link
- `content/instructors.ts`: teachers (name, subject, bio, contact, photo)
- `content/courses.ts`: courses and their times
- `content/weekly-courses.ts`: the Wochenkurse timetable (also sets the order
  of "Unsere Dozenten")
- `content/events.ts`: event dates and teaser text
- `content/home.ts`: home page text and cards
- `content/map.ts`: texts around the Google Maps map (notice, buttons)
- `content/routes.ts`: public pages for the sitemap and breadcrumbs
- `content/registration.ts`: Klein-Montmartre registration form: texts, limits,
  and `enabled` to switch the online form off

Photos go in the folder of their page in `public/`, for example
`public/kontakt_images/`. Teacher photos are named after the teacher's slug,
for example `public/dozenten_images/michael-roethlein.jpg`.

## Workflow

- Work in small steps. Each change gets its own commit and is pushed after review.
- Commit messages follow Conventional Commits (`feat:`, `fix:`, `style:`, `docs:` ...).
- Never commit directly to `main`. Changes reach `main` through a pull request.

## Agents (Claude Code)

Read only agents in `.claude/agents/`. Each writes one report to
`docs/reviews/`, which stays local and is not committed.

| Agent | Checks | When |
|---|---|---|
| `reviewer` | security, correctness, data consistency, tests, performance, accessibility, docs, recorded decisions | before every pull request |
| `visual-checker` | screenshots at 375 and 1440 against a fixed list | after layout or styling changes |
| `mobile-view` | `npm run mobile-check`: sideways scroll, first screen, tap targets, text size | after layout or navigation changes |
| `performance` | Lighthouse on the production build, images, JavaScript, fonts | after image or external changes, before launch |
| `datenschutz` | `npm run privacy-scan` vs the Datenschutz text, services, the registration form | before launch, after any new service or form field, monthly |
| `seo` | search engines, local search and AI assistants (GEO): metadata, JSON-LD, sitemap, robots, llms.txt, consistent facts, redirects | before launch, after new or renamed pages or changed texts, monthly |

The command `/client-list` writes a German message for the club with every
open question. Next steps are in [docs/REMAINING.md](docs/REMAINING.md).

## Why things are the way they are

See [docs/DECISIONS.md](docs/DECISIONS.md) for the design decisions and the
reasons for them.

## Maintainer and hosting

Maintained by Wayne de Villiers. Hosted by Amadeus (TODO(client): confirm
name). Contact through the club: info@salon77.de.

## Copyright

© 2026 Salon 77 e.V. (Würzburger Künstlerinitiative e.V.). All rights
reserved. The code, texts and images may not be reused without permission.

TODO(client): confirm the exact legal name.
