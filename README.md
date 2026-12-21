# csorike — Personal Digital Workshop

Static multilingual portfolio website (Hungarian, Polish, English).

## Run locally
Open `index.html` in a browser. No build step is required.

## Publish with GitHub Pages
1. Create a GitHub repository (for example `csorike.github.io`).
2. Upload the contents of this folder to the repository root.
3. In repository Settings → Pages, select Deploy from a branch and the `main` branch / root folder.
4. Save and wait for GitHub Pages to publish the site.

## Notes
- Language choice is stored locally in the visitor's browser.
- Project cards and development logs are currently editorial content, not links to live app deployments.
- No analytics, tracking, login, API keys or backend services are included.
- Google Fonts is loaded from its CDN; system fonts remain the fallback.
- Update project status and log entries as development progresses.

## Project pages
Each project has its own page under `projects/<project-slug>/`, with a multilingual origin story, key areas, development journal section and reserved space for verified screenshots and test results. Journal entries document the known project history and development direction. Dates, version numbers and test outcomes are only added when confirmed.

## Android local preview
If a browser or file-manager preview keeps showing an older page, close the old tab and open the new extracted folder's root `index.html`. Asset URLs include a version query to reduce stale-cache issues. Project pages embed their own project data and do not fetch JSON at runtime.
