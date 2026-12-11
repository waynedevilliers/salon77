# Remaining work

Status as of 2026-12-11. The site is built. The Datenschutz text covers the
new site and the registration form is switched on, sending through Resend to
kmm@salon77.de. Before launch: the club's two Datenschutz facts, the redirects
from the old addresses and the hosting with Julius. Tooling, tests and agents
are in place.

## Start here (next session)

1. `git checkout main && git pull`, then Node 22 (see "Workflow" in
   `CLAUDE.md`).
2. `gh pr list` for open pull requests, including Dependabot.
3. Ask the owner whether the club has answered (list below). Answers first,
   then the code steps in "When we resume".
4. Every step on its own feature branch from a fresh `main`: say which files
   change, screenshots at 375x667 and 1440x900, wait for "ok", reviewer
   agent, then the pull request. The full list is "Definition of done" and
   "Git" in `CLAUDE.md`.

Waiting on the club (send with `/client-list`):

- Datenschutz: the missing sections are added (2026-12-03). The club
  still names the hosting provider and confirms how long registrations are
  kept (TODO(client) in `app/datenschutz/page.tsx`); a legal check is
  advisable.
- Registration emails: done. Julius added the Resend DNS entries and
  salon77.de is verified (2026-12-11); a test registration was delivered.
  Replace the API key (it was shared in a chat) with a sending-only key.
- Hosting with Julius: Vercel or his DomainFactory servers; he needs the DNS
  target values and a go-ahead for the switch.
- Board titles and names in Kontakt and Impressum.
- The other open questions in `docs/DECISIONS.md`, and the details in
  `docs/private.local.md` (local only, git-ignored).

Leave the untracked `public/images/`, `public/logo/` and
`public/dozenten_images/Andre_200x0.png` alone unless the owner asks.

Last agent reports: `docs/reviews/2026-11-24-*.md` (full run) and
`2026-11-26-review.md` (PR #45). They are local only.

## Next steps

### 1. Collect from the client

- The open questions in `docs/DECISIONS.md` ("Open questions (for the
  client)"). Run `/client-list` for a message to send.
- Confirm the three home card descriptions (`PLACEHOLDER(client)` in
  `content/home.ts`).
- Profiles for the teachers without one (`TODO(client)` in
  `components/CourseCard.tsx`).
- Course cards vs the Wochenkurse timetable (owner to decide):
  - Kindertanz & -Ballett card shows Freitag 15:00 - 16:20 Uhr; the
    timetable has two slots (15:00 - 16:00 and 15:30 - 16:20 Uhr).
  - Bass (Montag and Freitag ab 14:00 Uhr) is not in the timetable.
  - Akkordeon: the timetable has two groups (Crash-Gruppe, leicht
    Fortgeschrittene, and Fortgeschrittene); the card shows only the times.
  - Ages differ: card "Modernes Kinderballett (ab 5 Jahre)", timetable
    "ab 6"; card "Kreativer Kindertanz (4-5 Jahre)", timetable "ab 4"; the
    timetable also has "Kinderballett (ab 8 mit Vorkenntnisse)".
  - Is the Friday "Ballet" (19:00 - 20:30 Uhr) the same "Ballett für
    Erwachsene" class? The card now lists it.
- Course texts in "Sie" instead of "du": Akkordeon ("Erlernen Sie"),
  Fotografie ("Erlernen Sie"), Moderner Tanz ("Erkunden Sie Ihr").

### 2. Owner

- Email settings for the registration form on the host, through Resend:
  `EMAIL_HOST=smtp.resend.com`, `EMAIL_PORT=465`, `EMAIL_SECURE=true`,
  `EMAIL_USER=resend`, `EMAIL_PASS=<API key>`,
  `EMAIL_FROM="Salon77 Formular <formular@salon77.de>"`,
  `REGISTRATION_EMAIL=kmm@salon77.de`. Test locally in `.env.local` first.
- Dependabot: merge the major updates one at a time, letting CI run after
  each. vitest and `@vitest/*` come as one group; @types/node majors are
  skipped (it follows Node 22). If `npm install` of a vitest major fails with
  "Cannot read properties of null (reading 'edgesOut')", run it with
  `npx npm@11.21.2 install` (an npm 10 bug), then check the `libc` lines.

### 3. When we resume (code, in this order)

1. Once the club has filled the Datenschutz TODOs (hosting provider, how long
   registrations are kept): run the datenschutz agent. The form is already
   on (owner's decision, 2026-12-11).
2. Hand-typed facts outside `content/`: `info@salon77.de` (Kontakt, Footer,
   teacher profiles), the Instagram URL on Klein-Montmartre, and the
   Klein-Montmartre dates on Klein-Montmartre and /veranstaltungen (they stay
   after 8 May 2027; past dates still get Event JSON-LD).
3. Board titles and names on Kontakt and in the Impressum, once the club
   answers.
4. The 📍 emoji before the location on the event cards
   (`components/EventCard.tsx`): replace with an icon such as `MapPinIcon`
   (local in `components/Footer.tsx`; move it out to reuse it).
5. A first run of the `seo` agent (search, local search, AI assistants)
   before launch; then once a month.
6. A Lighthouse run at phone speed (no desktop preset), recorded here.
   Switching `lighthouserc.json` itself is its own step (see below).
7. Small items from the PR #45 review:
   - `lib/sitemap.test.ts` repeats the sitemap filter; compare against a
     fixed list.
   - Rename `indexableRoutes` (`content/routes.ts`), as it now also holds
     pages outside the sitemap.
   - Photo zoom on hover in EventCard (`hover:scale-105`) ignores reduced
     motion; use the `motion-safe:` pattern MenuCard already has.
   - Delete the stray `public/dozenten_images/assami krisan.jpeg`.

## Blocking launch

- Datenschutz: two facts from the club. The hosting provider (with the
  processing contract and, if outside the EU, the basis for the transfer;
  the Hosting section states such a contract). A legal check is advisable.
- Replace the Resend API key before launch: it was shared in a chat. New key
  with "Sending access" for salon77.de only, in `.env.local` and on the host;
  delete the old one in Resend.
- The club confirms the deletion period in Datenschutz (proposal: emails in
  kmm@salon77.de deleted at the latest three months after each market) and
  actually deletes them.
- Email settings on the live host (Vercel or Julius's server), same as
  `.env.local`.
- Redirects from the old site's addresses (next step).

## Code, not started (no launch blocker)

- Home page LCP at phone speed is still about 3.0 s (budget 2.5 s). The
  first card image is ready early; the browser paints it once React has
  started. No small fix found.

- Blocking time at phone speed is 250 to 500 ms on every page (budget
  200 ms). Most of it is React and the Next.js runtime, which every page
  loads; no small fix found.
- `public/kontakt_images/kontakt.png` is about 1 MB. Visitors get a 44 KB
  version from next/image, so it only weighs on the repository. Lossless
  compression gets it to 867 KB; going under 500 KB needs a JPEG or WebP
  export, which the owner should approve.
- The gallery tiles on Räumlichkeiten open the lightbox by click only: they
  are `<div onClick>` without keyboard access (`components/ImageGallery.tsx`),
  and that page has no "Alle Bilder ansehen" button. Make each tile a button
  with no visual change.

- `lighthouserc.json` uses the desktop preset (desktop speed on a phone-sized
  screen), so the "mobile" budgets are measured at desktop speed. Switch to
  mobile throttling as its own step: CI's Lighthouse results will change.
- `/uebersicht` is not in `lighthouserc.json`: it is noindex on purpose, so
  its SEO score (0.69) failed the 0.9 budget on `main`. Add it back when the
  page has content and is indexed again.
- The active menu item has no `aria-current` (`components/NavLink.tsx`).

- Some older components use raw Tailwind greys (for example
  `components/MapConsent.tsx`) instead of colour tokens. Change only with
  the same values, and only when that component is touched.

## Open decisions

- See "Open questions (for the client)" in `docs/DECISIONS.md`.

## Done since the last version of this list

- Registration form: server checks, escaping, honeypot, rate limit, off
  switch (PR #30).
- Coverage thresholds and missing tests (PR #36).
- Node 22, stricter CI, exact versions, Dependabot cooldown (PR #37).
- Agents, `/client-list`, this file (PR #39).
- Performance: the image lightbox loads only when opened (about 29 KB
  JavaScript and 5 KB CSS uncompressed, 11 KB and 1.4 KB compressed, less on
  Räumlichkeiten and Klein-Montmartre);
  the Kontakt photo is no longer lazy-loaded and has `sizes`; `priority`
  replaced by `preload` (deprecated in Next.js 16).
- Cards on the first screen show without the fade; /unterricht LCP at phone
  speed 3.5 s to 2.1 s, home page 3.6 s to 3.0 s (see DECISIONS).
- Review reports in `docs/reviews/` stay local (git-ignored).
- One course card for Hsiu-Yun Lu with ‹ › arrows (PR #44); "Unsere
  Dozenten" ordered by weekly courses, Andrea Kneis last.
- Fixes from the 2026-11-24 agent run: Kontakt phone and map links, the
  form switched off, tap targets of at least 44px and 16px text (footer,
  Kontakt, jump links, breadcrumbs, map), logo size (no layout shift), first
  event image loaded early with `sizes`, one `<main>` per page, headings in
  order, `/dozenten` and `/uebersicht` out of the sitemap (`/uebersicht`
  noindex), README updated.
- Asami Krisan's course card shows her Friday ballet (19:00 - 20:30 Uhr),
  as confirmed by the client on 2026-11-11.
- Breadcrumb "Startseite › Index" on Vercel: the home page was prerendered as
  `/index`, and that trail stayed on every page visited next. Fixed in
  `components/Breadcrumbs.tsx`.
- Akkordeon card lists the two Tuesday times; Pilates is the fourth course
  on Hsiu-Yun Lu's card (text from the old Pilates page).
