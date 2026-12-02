# Aishwarya Singh — AI engineering portfolio

This is Aishwarya Singh's personal portfolio for AI Engineer and Agentic AI Engineer opportunities in the UAE. It presents selected work, experience, technical capabilities, and contact details. Project descriptions are portfolio summaries; they are not claims of production deployment or measured results unless explicitly stated on the site.

## Run locally

Requirements: a Node.js version supported by Vite 8 and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. To check a production build, run:

```bash
npm run build
npm run preview
```

`npm run lint` runs Oxlint. The project does not currently define an automated test suite.

## Structure

- `src/App.tsx` — portfolio content, selected work, experience, capabilities, and contact page.
- `src/App.css` and `src/index.css` — site styles.
- `src/components/ui/` — hero and system diagrams.
- `public/images/` — portrait, project imagery, and skill icons.
- `scripts/generate-skill-icons.mjs` — downloads local brand marks and colored technical icons from the [Iconify API](https://iconify.design/docs/api/) for the capabilities section. The saved SVGs are served locally by the site.
- `public/Aishwarya_Singh_AI_Engineer_Resume.pdf` — downloadable resume.

The site uses React 19, TypeScript, and Vite 8. The `/contact` view is rendered by the app based on the browser path. Hosting should rewrite requests for `/contact` to `index.html` so direct visits work.

## Content maintenance

Before describing a project as deployed, add verifiable details such as its release status, Aishwarya's role, evaluation method, and measured outcome. Check that portfolio dates, project status, and work eligibility details agree with the downloadable resume. Remove or anonymize client information where required.

Social preview images currently reference the local portrait at `/images/aishwarya-portrait.jpeg`; if the site is deployed, verify that the host resolves this path for social crawlers.
