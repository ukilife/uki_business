# Validate Before You Build

An interactive website for a 25-minute Uki Technology School session on testing business ideas with real customers.

## Use it

After `npm run build`, open `dist/index.html`. It is one self-contained file: double-click it, share it, or upload it to any static host. No server or internet connection is needed.

## Develop

```
npm install
npm run dev      # local development
npm test         # logic tests
npm run build    # type check and build dist/index.html
```

## Where things are

| Folder | Contents |
| --- | --- |
| `src/slides` | The 15 slides. Titles, timings and presenter notes are in `meta.ts` |
| `src/content` | Question bank, fictional customers, collection methods, demonstration data |
| `src/pages` | The five pages |
| `src/features` | Parts of the mock interview and real validation workspaces |
| `src/reports` | Report content, the on-page preview and the PDF writer |
| `src/lib` | Analysis, wording rules, validation, JSON import and export |
| `src/store` | Browser storage |

## Good to know

- Work is saved in the browser with localStorage. It is not shared between browsers or devices. Use Export JSON to move it.
- Each copy of the site at a different address (or file location, in some browsers) has its own saved data.
- Instructor view is a convenience, not a protected area. Students can switch to it.
- Question suggestions are simple wording rules, not AI.
- Mock and real interviews are stored separately and never combined in a report.
