# Uki Common Business Sessions

An interactive website for Uki Technology School business sessions. It has three so far: the AI era idea lab; Validate Before You Build, a 25-minute session on testing ideas with real customers; and the Business Model Lab.

## Use it

After `npm run build`, open `dist/index.html`. It is one self-contained file: double-click it, share it, or upload it to any static host. No server or internet connection is needed.

## Develop

```
npm install
npm run dev      # local development
npm test         # logic tests
npm run build    # type check and build dist/index.html
```

## Publish

Every push to `main` runs the tests, builds the site and publishes it to https://ukilife.github.io/uki_business/. The steps are in `.github/workflows/deploy.yml`. If a test fails, the live site stays as it was.

## Where things are

| Folder | Contents |
| --- | --- |
| `src/slides` | The 15 slides. Titles, timings and presenter notes are in `meta.ts` |
| `src/content` | Idea lab content, question bank, fictional customers, collection methods, demonstration data |
| `src/pages` | The landing page and the pages of each session |
| `src/features` | Parts of the idea lab, mock interview and real validation workspaces |
| `src/reports` | Report content, the on-page preview and the PDF writer |
| `src/lib` | Analysis, wording rules, validation, JSON import and export |
| `src/store` | Browser storage |

## Add a session

1. Create the page in `src/pages` and add its route in `src/App.tsx`.
2. Add an entry to `src/content/sessions.ts`. It then appears in the navigation and on the landing page. Set `menu: true` to list its pages under it.

## Good to know

- Work is saved in the browser with localStorage. It is not shared between browsers or devices. Use Export JSON to move it.
- Each copy of the site at a different address (or file location, in some browsers) has its own saved data.
- Instructor view is a convenience, not a protected area. Students can switch to it.
- Question suggestions are simple wording rules, not AI.
- Idea lab results are brainstorming, never evidence.
- Sample ideas live in `src/content/sampleIdeas.ts`. Recheck “what already exists” and update `SAMPLES_CHECKED` before each new intake. Calculator figures are invented starting points.
- The Business Model Canvas is used under CC BY-SA 3.0, so keep the credit to Strategyzer. The Value Proposition Canvas has its own copyright: ask Strategyzer before any commercial use.
- Business model checks are fixed rules in `src/lib/bmc.ts`, not AI. Calculator results are learning estimates.
- Mock and real interviews are stored separately and never combined in a report.
