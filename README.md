# Dnyaneshwar Garudkar · Portfolio

A personal engineering portfolio focused on how I think through problems, make technical decisions, and lead delivery. It includes an interactive career courtyard, applied AI and internal-tool examples, an engineering notebook, and a downloadable résumé.

## Run locally

```sh
nvm use
npm ci
npm run dev
```

Open [portfolio.localhost:3175](http://portfolio.localhost:3175). The portfolio uses Next.js, React, TypeScript, and Three.js. It runs without an account, database, or API key.

## Check the source

```sh
npm run typecheck
npm run verify:freeze
```

Professional details and career dates live in `src/content/profile.ts`. The résumé PDF is bundled at `public/resume/dnyaneshwar-garudkar.pdf`. To regenerate it after updating the profile, use Python 3 with ReportLab installed and run `npm run resume:generate`.
