# Design decisions

Each entry: what we decided, why, and what we considered instead.
Newest entries at the bottom. Each entry has a status line. Update this file in the same commit as
any change that follows from a decision. Record only decisions someone might later question.

## 2026-11-03: Rebuild instead of patching the old site

Status: done

Decision: Rebuild in Next.js, React and TypeScript.

Why: The old site was a Canvas/Bootstrap/jQuery template that was never
finished: placeholder page titles and meta descriptions, empty sections
("Demnächst", Veranstaltungen), wrong links in the course timetable,
favicon broken on subpages, thousands of unused icons loaded.

Alternative: Fix the old template. Rejected, the problems were
structural.

## 2026-11-03: One accent color (peach from the logo)

Status: done

Decision: --color-accent #E59D6C for backgrounds, borders and
buttons. --color-accent-text #A65A2E for any accent colored text.
Gold removed completely.

Why: Gold on white has a contrast of about 2.5:1 and fails
accessibility (WCAG needs 4.5:1 for text). Gold also does not match
the logo, which is peach and grey. Compared side by side (home page in
peach vs Veranstaltungen in gold): peach titles were clearly more
readable and the page looked more cohesive.

Alternative: Darker gold. Rejected, still off brand.

## 2026-11-03: Fonts

Status: partly. Allura is removed and all titles use Lato bold, but Playfair is no longer used for headings. This entry needs a client decision.

Decision: Lato for all text, Playfair Display for the main headline,
Allura only decorative and never for readable text. All self hosted
via next/font.

Why: The old site used the Allura script font for headings, which was
hard to read. Self hosting avoids requests to Google servers (DSGVO).

## 2026-11-03: Home page

Status: done

Decision: Headline plus a supporting line ("Tanz, Musik, Design und
Fotografie"). Cards are fully clickable and have a one line
description.

Why: The headline says who Salon77 is, the supporting line says what
a visitor gets. The home page leads straight to the section cards.

Update (2026-11-10): the "Probestunde bei unseren Dozenten anfragen"
button was removed from the home page on request. It was previously the
main call to action, linking to the teacher section on /unterricht#dozenten.
The trial lesson booking is still explained on /unterricht.

## 2026-11-03: Menu

Status: done (step 5.3, committed locally, not yet pushed)

Decision: Home | Unterricht | Wochenkurse | Veranstaltungen |
Räumlichkeiten | Verein | Kontakt. No dropdown. "Home" and the pipe
separators are kept.

Why: The goal is that every important page is visible and one click
away, not that the menu is as short as possible. The schedule
(Wochenkurse) is what most visitors look for, so it must not be hidden
in a dropdown. Dropdowns hide content and are awkward on touch screens.
"Home" stays as a fixed way back to the start page (the club's
choice). 7 items fit on one line on desktop; on mobile they
are in a menu panel anyway.

Alternatives: Dropdown under Unterricht with Wochenkurse and Dozenten
(rejected: hides the schedule). Menu reduced to 4 items (rejected:
hides important pages).

Update: Verein moved to the footer ("Über den Verein"), because most
visitors come for courses, events and rooms, and fewer menu items fit the
compact sticky header. The menu is now Home | Unterricht | Wochenkurse |
Veranstaltungen | Räumlichkeiten | Kontakt. Verein is not marked active in
the menu, since it is not in the menu.

## 2026-11-03: Dozenten as section 2 of Unterricht

Status: done (step 5.2, committed locally, not yet pushed)

Decision: /unterricht shows the courses first and "Unsere Dozenten"
second. Teacher profile pages stay at /dozenten/<slug>. /dozenten
redirects to /unterricht#dozenten.

Why: Visitors want to know what is offered, when, and who teaches it.
Having courses and teachers on one page answers all three. Teachers
appear next to the courses they teach.

## 2026-11-03: No "Profil ansehen" link in the teacher grid

Status: done

Decision: Photo, name and subject are one link to the profile. No extra
"Profil ansehen" line.

Why: Nine identical links added visual noise after the course grid.
Faces are naturally clickable, and the hover underline and photo zoom
make the link clear on desktop.

## 2026-11-03: One shared teacher data source

Status: done (step 5.1, committed)

Decision: Course cards, the Dozenten section and the profile pages all
read teacher data from one source.

Why: The old pages contradicted each other (teachers without courses,
different name spellings). One source prevents this.

## 2026-11-03: Workflow and testing

Status: done

Decision: Small steps. After each step: review, then commit and push,
or revert. Tests cover essential functionality only (navigation, links,
mobile menu, layout not breaking, accessibility check on key pages).

Why: Small steps make it easy to keep good changes and undo bad ones.
Extensive end-to-end tests would be out of proportion for a site of
this size.

## 2026-11-10: Teacher names on the Wochenkurse timetable

Status: done; the teachers for Pilates, Afrikanisches Trommeln, Sevillanas
and Ballet (Freitag) were confirmed on 2026-11-11 (see below)

Decision: Each weekly course shows its teacher ("mit Name") and the name
links to the teacher profile. Courses without a known teacher show no name.

Why: Visitors looking at the timetable want to know who teaches a course
and can open the profile from there.

## 2026-11-11: "Mehr erfahren" on course cards

Status: done

Decision: The button on every course card on /unterricht reads "Mehr erfahren"
(was "Probestunde anfragen"). It still links to the teacher section
/unterricht#dozenten.

Why: The client asked for the more neutral wording. The trial lesson is still
explained on /unterricht and in the teacher section.

Open: the button now leads to the teacher section, not to course details.
Confirm with the client whether it should link somewhere else.

## 2026-11-11: André Mabiala teaches African drumming

Status: done

Decision: André Mabiala is added as a teacher (profile, teacher section and
course card "Afrikanisches Trommeln", Dienstag 19:00 - 21:00 Uhr). The photo
is the one from his Salon77 profile. The client also confirmed these teachers
for the timetable: Pilates Montag 18:10 - 19:20 Uhr and Donnerstag 17:40 -
18:50 Uhr (Hsiu-Yun Lu), Sevillanas Freitag 18:00 - 19:00 Uhr (Mercedes Sebald Arguisuelas), Ballet
Freitag 19:00 - 20:30 Uhr (Asami Krisan).

Why: The client supplied the teacher information. Teachers without an active
course (for example Andrea Kneis) still appear in the teacher section.

## 2026-11-11: Andrea Kneis teaches dance

Status: done

Decision: Andrea Kneis's specialty is "Tanz" (dance), as in her biography.

## 2026-11-11: No "Probestunde" wording on the site

Status: done

Decision: The word "Probestunde" is removed from all pages. The teacher profile
button reads "Kontakt zu {Name}" (mailto subject "Anfrage bei {Name}"). The
teacher section intro asks visitors to contact a teacher directly. The
"Kostenlose Probestunde" line is removed from the Gitarre course description.

Why: The club's choice.

## 2026-11-23: Next.js 16.4.6 (security update)

Status: done

Decision: Next.js and eslint-config-next go from 16.4.3 to 16.4.6.

Why: npm audit lists seven moderate advisories for Next.js 16.0 to 16.4.4,
several in `use cache` and Cache Components, which this site has switched on.
16.4.6 fixes them and was released on 2026-11-09, so it meets the rule of
versions at least two weeks old.

Considered: Waiting for 16.5. Rejected, the fix is a patch release.

## 2026-11-23: Registration form checked on the server, with an on/off switch

Status: done

Decision: The Klein-Montmartre registration is checked again on the server
before any email is sent: every field with Zod (lengths, email, phone, area
1 to 100 m²), a hidden honeypot field, and at most 5 attempts per visitor in 15
minutes. Every value is escaped in the HTML email, and a plain-text version is
sent too. Missing mail settings stop the request. A failed attempt shows a
short code and logs only that code and the error type, never personal data.
Errors are shown under their fields. The form links to the Datenschutz page.
All form text lives in `content/registration.ts`. Setting `enabled: false`
there switches the form off: the registration page returns 404, the "Jetzt
anmelden" button is hidden, and the server refuses submissions. The email link
stays.

On the form only, field borders use `--color-text-muted` (5.7:1 on white) and
the focus ring `--color-accent-text` (5.1:1), so both meet the 3:1 minimum for
controls. After sending, focus moves to the thank-you heading.

Zod (4.6.7, exact) is added as a dependency for the server checks. It was
already installed through ESLint and knip.

The rate limit reads the visitor address from x-forwarded-for, as Vercel sets
it. Revisit `lib/client-key.ts` before moving to another host (see README,
"Deployment").

Why: The form is the only public input on the site. Before this change,
visitor input went into the email HTML unescaped, there was no server-side
validation, and nothing stopped the form being used to send unlimited email.

Considered: A shared rate-limit store (for example Upstash). Rejected for now:
it adds an outside processor that the Datenschutz text would have to name. The
in-memory limit works per server instance, which is enough for this traffic.
A required consent checkbox: not added; the notice with the Datenschutz link
informs the visitor.

## 2026-11-24: Fade-in only below the first screen

Status: done

Decision: Cards that are on the first screen when a page opens (home page
cards, course cards on /unterricht) show straight away, without the fade.
Cards further down still fade and rise when they scroll into view, as before.
After loading, the pages look exactly as before (screenshots at 375 and 1440
compared pixel by pixel).

Why: The first-screen cards stayed invisible until the JavaScript had loaded.
At phone speed (Lighthouse mobile throttling) the largest element appeared
after about 3.6 s (home page) and 3.5 s (/unterricht); budget 2.5 s. Measured after the change:
/unterricht 2.1 s (score 0.78 to 0.94), home page 3.0 s (0.85 to 0.94). The
rest of the home page delay is React's own start-up time.

Alternatives: Keep the fade everywhere (rejected, slow first screen). A
CSS-only fade (rejected: no fade in Firefox, and the cards would still start
invisible).

## 2026-11-24: No upgrade-insecure-requests in the CSP

Status: done

Decision: The Content-Security-Policy no longer contains
`upgrade-insecure-requests`. HSTS (two years, includeSubDomains) stays.

Why: Safari's engine (WebKit) applies the directive to `http://localhost`
too, so in the browser tests every script and stylesheet failed with a TLS
error. The WebKit and mobile Safari runs on `main` failed since the first CI
run because of it. On the live site the directive adds nothing: HSTS keeps
visitors on https, and every resource is loaded from the site itself with
relative URLs.

Alternative: Keep the directive in production and drop it only for tests.
Rejected: the tests would then not check the headers the site really sends.

## 2026-11-24: One course card per teacher on /unterricht

Status: done

Decision: On /unterricht every teacher has one course card. Hsiu-Yun Lu's
three courses (Kindertanz & -Ballett, Moderner Tanz: Zeitgenössischer Tanz,
Taiji) share one card that looks like every other course card and shows one
course at a time. Under the description, round ‹ › arrows around "Kurs 1 von
3" flip the same card to the previous or next course (wrapping around). The
control is small (36px arrows, 14px text, centered), as the owner asked; that
is below the 44px tap target in CLAUDE.md but above the 24px WCAG minimum. The times, photo and "Mehr erfahren" stay
at the bottom, aligned with the other cards in the row. The card keeps the
height of her longest course, so it does not jump. All other course cards are
unchanged.

Why: She appeared on three cards with the same photo and name.

Alternatives: All three courses listed on one card without descriptions
(tried, rejected by the owner); arrows with dots, pills with the course names
and "1. Kurs / 2. Kurs / 3. Kurs" segments (tried on the preview, not
chosen).
## 2026-11-24: Teacher order by weekly courses

Status: done

Decision: "Unsere Dozenten" lists the teachers with the most weekly lessons
in the Wochenkurse timetable first; the same number by last name. Andrea
Kneis, who has no weekly courses, is always last. The cards are unchanged.
The same order is used for previous/next on the profile pages. The timetable
moved unchanged from the Wochenkurse page to `content/weekly-courses.ts`, so
the order is calculated from it (`lib/teacher-order.ts`).

Why: The busiest teachers appear first, and the order follows the timetable
when it changes.

## 2026-11-24: Registration form off until the Datenschutz text is in

Status: superseded on 2026-12-11 (form switched on, see below)

Decision: The online registration form is switched off (`enabled: false` in
`content/registration.ts`). The registration page returns 404, the "Jetzt
anmelden" button on Klein-Montmartre is hidden, and the email link stays.

Why: The Datenschutz text does not yet describe the form, the email
provider, hosting or Google Maps (datenschutz check, 2026-11-24). Switch it
back on together with the new text.

## 2026-11-24: Tap targets of at least 44px

Status: done

Decision: Footer links, the Kontakt phone and email links, the jump links on
/unterricht, the breadcrumbs and the map controls are at least 44px tall; the
map notice, the map link and "2. Vorsitzende" use 16px text. Colours, fonts
and text stay the same. The footer rows are a little further apart; the
breadcrumb bar keeps its height. Hsiu-Yun Lu's ‹ › arrows stay at 36px (see
"One course card per teacher").

Why: Most visitors are on a phone (mobile check, 2026-11-24).

## 2026-12-01: Exception to the two-week rule for cross-spawn 7.1.0

Status: done

Decision: cross-spawn 7.1.0 (released 2026-11-28) replaces 7.0.6, although
the rule asks for versions at least two weeks old. Every other version in the
same fix meets the rule (typescript-eslint 8.73.0, released 2026-11-16).
Only the lockfile changes.

Why: `npm audit` failed on `main` with a critical advisory
(GHSA-ghv9-86vm-4v8m, command injection on Windows, reached through ESLint)
and blocked CI on every pull request. No fixed version was two weeks old.
7.1.0 is the oldest fixed version. The owner chose to fix it now.

## 2026-12-05: Exception to the two-week rule for cross-spawn 7.1.1

Status: done

Decision: cross-spawn 7.1.1 (released 2026-11-28) replaces 7.1.0, again
before it is two weeks old. 7.1.1 is the oldest fixed version. Only the
lockfile changes.

Why: A new high advisory (GHSA-w3gc-668g-rf8f, published 2026-12-04,
command injection on Windows, reached through ESLint) covers 7.1.0, so
`npm audit` failed and blocked CI on every pull request. The owner chose the
same exception as for 7.1.0 instead of waiting until 2026-12-12.

## 2026-12-01: Course cards follow the Wochenkurse timetable

Status: done

Decision: The Akkordeon card lists its two Tuesday times from the timetable
instead of "Nach Vereinbarung". Pilates becomes the fourth course on Hsiu-Yun
Lu's card ("Kurs 3 von 4"), with Monday and Thursday times; its description is
shortened from the Pilates page of the old website.

Why: Owner's choice: the course cards should show the same weekly classes as
the timetable. The remaining differences are listed in REMAINING.

## 2026-12-01: Dev tools: vitest 5, knip 6, @types/node 22

Status: done

Decision: vitest and @vitest/coverage-v8 5.1.0 and knip 6.45.1. @types/node
goes back from 26 to 22 (22.20.5) to match the Node version in `.nvmrc`;
Dependabot skips its major updates and updates vitest with `@vitest/*` as one
group. `tailwindcss` (4.3.5, already installed through @tailwindcss/postcss)
is listed as a dev dependency, since `app/globals.css` imports it. The test
setup imports `@testing-library/jest-dom/vitest`, which types the matchers
for vitest 5.

Why: Owner's choice. Types for a newer Node let code use functions Node 22
does not have. Dependabot opened vitest and its coverage package as two pull
requests, and neither could install alone.

## 2026-12-01: The code belongs to Salon 77 e.V.

Status: done

Decision: The code, texts and images belong to Salon 77 e.V. The repository
is public but not open source: all rights reserved, no LICENSE file,
`"license": "UNLICENSED"` in package.json, and a copyright notice at the end of
the README. The exact legal name is still to be confirmed by the club
(TODO(client) in the README).

Why: The owner's choice before handing the site over for hosting.

## 2026-12-01: Internal notes stay out of the public repository

Status: done

Decision: The repository is public. DECISIONS and REMAINING keep neutral,
technical text. Detailed open questions for the club, legal gaps and notes
about people go into `docs/private.local.md`, which is git-ignored
(`*.local.md`), like the review reports in `docs/reviews/`.

Why: Anyone can read the repository.

## 2026-12-01: SEO and GEO agent

Status: done

Decision: A sixth read-only agent, `seo` (`.claude/agents/seo.md`), checks
how the site is found in search engines, in local search and by AI
assistants (GEO): metadata, JSON-LD, sitemap, robots and AI crawlers,
llms.txt, plain-text facts, consistent name, address and phone, internal
links and redirects from the old site. It checks the production build
locally and sends nothing to outside services; external profiles (Search
Console, Bing Webmaster Tools, Google Business Profile) go on a list for the
owner. Which AI crawlers to allow stays the owner's decision.

Why: The owner wants the club to come up in search and in AI assistants
such as ChatGPT and Claude.

## 2026-12-11: Registration emails through Resend; Datenschutz updated; form on

Status: done (hosting name and storage period still with the club)

Decision: Registration emails go to kmm@salon77.de through Resend (EU
region), over SMTP, so the code stays as it is and only the host settings
change. The Resend account is the club's; Julius added its DNS entries
(salon77.de verified on 2026-12-11); nobody shares the club's mail
passwords. The Datenschutz page gets the missing sections: hosting, contact
by email or phone, the Klein-Montmartre form (fields, purpose, legal basis,
Resend, rate limit, storage), Google Maps after a click (with § 25 TDDDG),
and self-hosted fonts. Existing text that contradicted the new site is
corrected: the site sets no cookies (checked on the live site), server logs
include the IP address, and data does reach processors (Resend, Google).

The owner switched the form on in this step, before the club has named the
hosting provider and confirmed how long registrations are kept; both stay
TODO(client) and block launch.

Why: The club will not hand out mailbox passwords, and salon77.de's SPF
record (`-all`) only accepts mail sent through authorised servers, so a
verified sending service is needed. The owner asked to add what is missing
to the Datenschutz text in standard GDPR form, changing existing text only
where the new form or site made it wrong. The hosting
provider and how long registrations are kept still need the club
(TODO(client) in `app/datenschutz/page.tsx`).

## 2026-12-11: No cookie banner

Status: done

Decision: The site has no cookie banner. It sets no cookies and stores
nothing in the browser (checked on the live site); the Google Maps map
loads only after "Karte laden", which is the consent for it. The Datenschutz
page says so.

Why: A banner is only required for storage that is not strictly necessary
(§ 25 TDDDG). One without anything to agree to would state something untrue,
cover the page on phones and slow the first paint. Add a banner with real
choices when something that sets cookies is added (statistics, YouTube,
an Instagram feed). The old site (ExpressionEngine) set four cookies,
including visit tracking for a year, without a banner.

## Open questions (for the client)

- Confirm the board titles and names in Kontakt and Impressum.
- Wochenkurse page vs course times on /unterricht: course cards already
  show times. Decide whether Wochenkurse becomes a weekly timetable
  view of the same data or is dropped.
- Placeholder texts marked TODO in the content files.
- Datenschutz text: name the hosting provider and confirm how long
  registrations are kept (TODO(client) in `app/datenschutz/page.tsx`).
- Registration form: is 100 m² the right upper limit for the stand area?
