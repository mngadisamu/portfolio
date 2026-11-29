# PDF portfolio

`portfolio.html` is the source of `public/Samukelo-Mngadi-Portfolio.pdf` (A4, 4 pages).

## Rebuild the PDF

```
node pdf/build.mjs
```

It prints the page with an installed Chrome or Microsoft Edge in headless mode, so no npm packages are needed. If it can't find the browser:

```
node pdf/build.mjs --browser "C:\Program Files\Google\Chrome\Application\chrome.exe"
```

## Rules

- Keep the facts in step with `src/resources/content.tsx` and the case studies in `src/app/work/projects/`. Change both in the same commit.
- Open the new PDF and check every page before committing: no card split across pages, no empty last page.
- Cards use `break-inside: avoid`; "How I work" always starts a new page (`.page-break`).
- Images come from `public/images/` and `pdf/assets/` (the ExamForge thumbnail is cropped from its cover).
- The text uses Inter; if it isn't installed, the browser falls back to Segoe UI or Arial and the page breaks can move, so check the result.
