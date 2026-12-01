# SQL & CBC

An animated customer action guide to CBC encryption in SQL Server, Azure SQL Database and Azure SQL Managed Instance.

**[Open the guide](https://lestermarch.github.io/sql-cbc-avoidance/)**

Inspired by the presentation layout of [visual-microsoft-iq](https://lestermarch.github.io/visual-microsoft-iq/): chapter navigation, illustrated explanations, selectable cards and user-paced progression. Each step names an owner, gives specific actions and explains how to check the result.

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
- Read-only SQL examples check connection encryption, TDE state and Always Encrypted columns. The guide states what each query proves, what it does not prove, and the permissions needed.

## Content and assurance

Public guidance was checked on **1 December 2026**. Source links, claims and product caveats are maintained in `src/content.js`. There are no analytics, external fonts, remote scripts or application backends.

Keep TDE enabled. Check the TLS version and cipher selected by each application. Use modern TLS, restrict access and fix confirmed weaknesses. Keep settings, test results and approved exceptions. The cited public UK guidance does not require removal of CBC from every SQL feature; contracts and local policies may set stricter rules.

This is independent educational guidance, not an official Microsoft/NCSC publication, a compliance certification or legal advice. Product capabilities, contracts and departmental rules must be verified for the specific deployment.

## Deployment

GitHub Actions runs the Node tests, builds the static site in `dist`, and deploys it to GitHub Pages on pushes to `main`. The build versions entry assets and local module imports together so returning visitors receive matching code, wording and styles. Configure repository **Settings > Pages > Source** as **GitHub Actions**.
