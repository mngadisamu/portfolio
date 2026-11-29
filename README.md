# Samukelo Mngadi: Portfolio

Live site: [portfolio-team-ai-1c57.vercel.app](https://portfolio-team-ai-1c57.vercel.app/)

My portfolio as a business analyst: case studies, experience, tools and a downloadable PDF (`public/Samukelo-Mngadi-Portfolio.pdf`).

## Featured work

- **ExamForge**, my own AI exam simulator: upload study material, get a timed exam that behaves like the test centre ([case study](https://portfolio-team-ai-1c57.vercel.app/work/examforge), [live app](https://examforge-team-ai-1c57.vercel.app); the code is private)
- **Relay**, an AI help desk for a logistics company, built with my CAPACITI team: [case study](https://portfolio-team-ai-1c57.vercel.app/work/relay), [code](https://github.com/mngadisamu/relay)
- **Tower**, an airline complaint triage assistant (Week 4, CAPACITI x Clickatell AI Bootcamp): [case study](https://portfolio-team-ai-1c57.vercel.app/work/tower), [code](https://github.com/mngadisamu/airline-complaint-triage)
- Sentiment analysis tool, AI business analyst assistant and #OOTD chatbot (Weeks 1 to 3)
- Systems work from my time at MICT SETA

Certification: Microsoft Certified: Azure Data Fundamentals (DP-900), November 2026.

## Built with

Next.js, React and the [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio) template by Once UI, deployed on Vercel.

## Run locally

```
npm install
npm run dev
```

Content lives in `src/resources/content.tsx`, site settings in `src/resources/once-ui.config.ts` and case studies in `src/app/work/projects/*.mdx`.

## PDF portfolio

The PDF is built from `pdf/portfolio.html` with `node pdf/build.mjs`. See [pdf/README.md](pdf/README.md). When you change content, update the site and the PDF together.

## Licence

The template is distributed under CC BY-NC 4.0 (see `LICENSE`). My own content, text and images are mine; please don't reuse them without asking.
