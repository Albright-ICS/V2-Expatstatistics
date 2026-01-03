# International-School Families in Singapore: Context for Consumer Patterns

Laptop-first educational site built with Vite + React + TypeScript + Tailwind CSS. All copy and data live in content files so educators can adjust narratives without touching components.

## Getting started

```bash
npm install
npm run dev
```

Other scripts:

- `npm run build` – Type-check and build for production
- `npm run preview` – Preview the production build
- `npm run lint` – Lint with ESLint
- `npm run format` – Format with Prettier

## Where to edit content

- **Stats, glossary, questions, and profile defaults:** `src/content/siteContent.ts` (look for the `// EDIT HERE` banner)
- **Source list:** `src/content/sources.ts`

## Citations

Every statistic uses `value + year + citation`. The `CitationLink` component routes to `/sources#source-<id>` where each source block lists the title, URL, and annotation. All stat objects carry a `sourceId` instead of raw URLs.

## Teacher Studio (/studio)

- Edit profile text, hypotheses, and caveats for the three community profiles.
- Click **Save patch** to persist changes to `localStorage`.
- **Export contentPatch.json** to download your edits (`{ profiles: Record<string, Partial<SchoolProfile>> }`).
- **Import patch** to load a saved file and update the live preview.
- **Reset to defaults** clears localStorage and returns to the content file values.

## Known TODOs

- UWCSEA development levy amount remains **TBD** in `src/content/siteContent.ts` (fill from the source document when available).
