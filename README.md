# SQL & CBC

An animated, source-backed guide to CBC encryption in SQL Server, Azure SQL Database and Azure SQL Managed Instance.

**[Open the guide](https://lestermarch.github.io/sql-cbc-avoidance/)**

Inspired by the presentation layout of [visual-microsoft-iq](https://lestermarch.github.io/visual-microsoft-iq/): chapter navigation, illustrated explanations, selectable cards and user-paced progression.

## Run locally

Requires Node.js 22 or later. No third-party runtime or development dependencies.

```powershell
npm test
npm run build
npm run dev
```

Open `http://127.0.0.1:4178`. `npm run dev` serves the built `dist` directory; rebuild after editing source files.

## Controls

- Next/previous buttons, Space, arrow keys and Page Up/Page Down navigate 20 steps across six chapters.
- Home restarts; End opens the last step; F toggles fullscreen where supported.
- Chapter buttons and explanation cards jump directly to a topic. URL fragments preserve deep links and browser history.
- Light-only white-and-blue theme matching Visual Microsoft IQ, with soft cyan, teal and lavender accents. System dark mode, previously saved dark preferences and legacy theme query parameters do not change the palette.
- The motion control persists locally and respects the system reduced-motion preference until overridden.
- **Read guide** opens the complete text and source library, with print/save-PDF support. **Sources for this step** opens the relevant primary sources.

## Content and assurance

Public guidance was checked on **1 December 2026**. Source links, claims and product caveats are maintained in `src/content.js`. There are no analytics, external fonts, remote scripts or application backends.

CBC presence alone does not establish a vulnerability. Prefer modern transport configurations, retain meaningful at-rest protection, distinguish authenticated CBC from unsafe constructions, and assess the exact deployment and policy.

This is independent educational guidance, not an official Microsoft/NCSC publication, a compliance certification or legal advice. Product capabilities, contracts and departmental rules must be verified for the specific deployment.

## Deployment

GitHub Actions runs the Node tests, copies the static site to `dist`, and deploys it to GitHub Pages on pushes to `main`. Configure repository **Settings > Pages > Source** as **GitHub Actions**.
