# Agent rules and project notes

## Goal

PadhaiPoint is a frontend-only sample website for coaching centres, shown to owners in Bokaro
Steel City to sell them a website. React, Vite, Tailwind. English. No backend.

## Editing

- Name, phone, address, courses, batches and the "Website by" line: `src/site.ts`.
- Logic (batch filter, WhatsApp message): `src/logic.js`, tested in `test/`.
- Commands: `npm run dev` (port 5182), `npm test`, `npm run check`, `npm run build`.
- Live: https://aman-0402.github.io/PadhaiPoint/

## Rules

- After every change, commit and push to `origin/main` without waiting to be asked.
- No `Co-Authored-By` line or other co-author or tool attribution in commits.
- Add a log entry below with every change.
- Keep the "Sample website" banner and `noindex`. No real centre's or student's name, no invented
  results, ranks, reviews or student counts.
- This repository is public: no lead data, no secrets.

## Log

- First version of the coaching demo. Developer name and phone are still placeholders.
