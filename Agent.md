# PadhaiPoint: agent rules, map and progress

Read this first, then open only the files your task touches.

## Rules

1. **Commit and push to `origin/main` after every change**, without waiting to be asked.
2. **No co-author.** No `Co-Authored-By` line or any other co-author or tool attribution in commits.
3. Add an entry to "Progress" below with every change, and keep "Still to do" current.
4. Keep `noindex` (the owner removed the on-page "Sample website" banner). No real business's name, prices or photos, no invented
   reviews or ratings. No online payment.
5. This repository is public: no lead data, no secrets.
6. Respect `prefers-reduced-motion`. Keep the page free of sideways scroll from 320px to 2560px.
7. Content width is at most 1550px (`wrap` in `src/index.css`).

## Goal

A frontend-only sample website for coaching centres, shown to owners in Bokaro Steel City to sell them a website.
English. No backend.

- Live: https://aman-0402.github.io/PadhaiPoint/
- Code: https://github.com/Aman-0402/PadhaiPoint
- Stack: React 19, TypeScript, Vite 8, Tailwind CSS 4, lucide-react, Lenis (smooth scroll), Three.js (hero and intro, desktop only).

## Pages

Separate HTML files, built by Vite (`build.rollupOptions.input` in `vite.config.ts`). Links between pages are normal links.

| URL | Page | Holds |
|---|---|---|
| `/` | Home | 3D chalkboard with a model per subject, photo strip, courses, course picker, steps, closing band |
| `/batches/` | Main | Course tabs, batches, the enquiry form and the week timetable |
| `/about/` | About | Story, practice tests, results spaces, FAQ |
| `/gallery/` | Gallery | Photos and subject pictures |
| `/contact/` | Contact | Hours, address, map link, WhatsApp, week timetable |

To add a page: copy a `<slug>/index.html`, set `data-page`, add it to `input` in `vite.config.ts`, add it to `NAV` and `App`.

## What the site has

- Intro: books and a cap drawn in chalk on a board, chalk sums round the edges, then the name (pure SVG and CSS, instant, about 4.6 s); once per session, `?intro` replays it, Skip button, none with reduced motion
- 3D chalkboard with a live model for maths, physics, chemistry, biology and computer (chips, arrows, drag, click, pause)
- Five question practice test per subject with the reason for each answer; the score can be sent on WhatsApp (the lead)
- Week at a glance: every batch by day, filtered by course
- Course tabs, batches and the admission enquiry that opens WhatsApp with the batch filled in
- Spaces for real student results
- Phone action bar, photo strip, scroll animation, card tilt, steps, questions and closing photo band

## File map

| File | What it holds |
|---|---|
| `src/site.ts` | Name, phone, address, hours, courses, batches, "Website by" line. Start here to adapt it for a client. |
| `src/App.tsx` | All four pages (home, batches, about, contact) plus the shared header, footer and phone bar. `page` decides which one renders. |
| `src/nav.ts` | `page` (read from `data-page` on the html element) and `href()` for links that work under the base path |
| `index.html`, `batches/index.html`, `about/index.html`, `contact/index.html` | One real HTML file per page, each with its own title and `data-page`. All load the same script. |
| `src/logic.js` | batch filter, enquiry message, day lists, test marks and score message. Tested in `test/`. |
| `src/fx.tsx` | Scroll reveal, card tilt, smooth scroll (Lenis), headline words, photo strip, photo placeholder |
| `src/fx.css` | Shared animations and reduced-motion switch-off |
| `src/sections.tsx` | How-it-works steps, questions and closing band |
| `src/Classroom.tsx`, `src/board3d.ts`, `src/models.ts` | The hero: chips and card, the 3D chalkboard scene, and one model per subject |
| `src/quiz.ts`, `src/PracticeTest.tsx` | Subjects and sample questions; the practice test dialog |
| `src/Week.tsx` | The week timetable |
| `src/Loader.tsx` | The opening (chalk drawing, no 3D) |
| `src/real.tsx`, `src/real.css` | Facts strip and "Where the learning happens" photo bento on Home (public-domain stand-ins) |
| `src/studio.ts`, `src/kit.ts`, `src/wants3d.ts` | Renderer, lights and shape helpers; who gets 3D (`wants3d.ts` must not import Three.js) |
| `src/stills.ts` | Dev only: renders `public/photos/subject-*.webp` from the same models |
| `src/index.css` | Theme colours, fonts, buttons |
| `public/photos/` | hero, band, s1 to s6 (public-domain stand-ins) and subject-* (rendered), all webp |
| `PHOTOS.md` | Source and licence of every photo |
| `vite.config.ts` | Base path `/PadhaiPoint/` and the Content Security Policy added at build |
| `.github/workflows/pages.yml` | Test, type check, build and deploy on every push |

## Commands

`npm run dev` (port 5182), `npm test`, `npm run check`, `npm run build`.

If a deploy fails with "Fetching artifact metadata failed", re-run it: `gh run rerun <run id>`.

## Progress

- 2026-12-22: Upgrade. The 3D books-and-cap intro (`loader3d.ts`) is replaced by an instant chalk opening (books and cap drawn, five chalk sums, the name). New facts strip and "Where the learning happens" photo bento on Home (`real.tsx`). The six stand-in photos (computer labs, one close-up portrait) are now study photos (instruments tin, lab cupboard, library, school grounds, classroom, old reading room), credits in `PHOTOS.md`.
- 2026-12-22: `recover.ts` (a build plugin) adds `recover.js` to every page: if a script or stylesheet of the site 404s after a deploy (old cached HTML), the page reloads once by itself instead of staying blank.
- 2026-12-22: Retina and other high-density screens: the 3D canvases were drawn too big (zoomed and pushed to the bottom right, loading screen included). They now fit their boxes.
- 2026-12-21: Phone header. The row of page links that slid off the screen is gone. Below 768px one menu button opens a panel with every page, the opening hours, Call and WhatsApp (`src/PhoneMenu.tsx`, `src/menu.css`; page names, icons and hints are listed in `PhoneMenu.tsx`).
- 2026-12-20: upgrade. 3D chalkboard hero with five subject models, practice tests that send the score on WhatsApp, week
  timetable, books-and-cap intro, course pictures rendered from the models, new contact cards. Cursor glow removed. Fixed
  missing spaces in animated headings and the invisible second marquee row. Checked: tests, type check, build, axe (0
  violations, including the test dialog), no sideways scroll 320 to 2560px, no console errors.
- 2026-12-18: added README.md (what the site is, live link, pages).
- First version of the demo: features above, tests, GitHub Pages deploy.
- Redesign to the shared demo-site rules: width up to 1550px, CC0 stock photos with animated placeholders, scroll reveal, card tilt, photo strip, smooth scrolling, sticky header, steps, questions, closing band, Content Security Policy.
- Three.js hero (`src/Hero3D.tsx`): a stack of books with a graduation cap. Only for screens 760px and wider with WebGL and no reduced-motion setting; separate ~134 KB (gzip) file so phones never download it. `src/wants3d.ts` holds the check and must not import Three.js.
- "Website by" line now names the developer.
- No scroll progress line.

- Split into four real pages (Home, batches, About, Contact) with a shared header, footer and phone bar.

- Added eye-catching extras on Home (`src/flair.tsx`, `src/extras.tsx`, styles at the end of `src/fx.css`): cursor glow, magnetic buttons, click burst and card spotlight (mouse devices only, off with reduced motion), shine on buttons, a word marquee, count-up numbers worked out from the site's own data (no invented claims), and a "Which course is right for you?" picker (opens the batches page with that course chosen).

- Design polish from the design-taste checklist: balanced headings, no scale-from-zero animations, no repeating stripe gradients, a quicker ease-out on scroll reveals, pressed and invalid-field states, and the counted numbers redone as a left-aligned strip in the text colour (they were accent-coloured and unreadable on pale pages for the yellow and lime themes).
- 2026-12-20: Polish: outline words in the moving band are clean now (no stray lines inside letters).
- 2026-12-20: `PLACE.phone` in `src/site.ts` is now the owner's own number (their decision), so WhatsApp messages
  and the Call buttons reach them while this is a demo. Put the client's number there for a real business.

## Still to do

- Real business name, phone number, address, batches and fees from the client (`src/site.ts`).
- The teacher should check and replace the sample questions (`src/quiz.ts`).
- The owner's own photos in place of the stock ones; real results with permission.
- Speed budget, a real-phone check, a screen reader check and uptime monitoring have not been done.

## Copyright header

Every source file starts with the copyright notice from LICENSE (`/*! ... */` in ts, tsx, js, mjs and css; an HTML comment in html). Put the same notice at the top of every new file and never remove it. Keep `LICENSE`, the README section and the package.json author and license fields.
