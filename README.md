# EduAI Observatory: proposal website
Static site (no build step). Open `index.html` via any web server, or deploy as is.

## Publish with GitHub Pages
1. Create a repo (e.g. `eduai-observatory-site`) and upload all files in this folder (drag-and-drop in the web UI works).
2. Settings → Pages → Source: *Deploy from a branch* → `main` / root → Save.
3. Site appears at `https://<username>.github.io/eduai-observatory-site/`.

To show the "prototype on GitHub" link in the header, set your engine repo URL in `assets/js/config.js`:
`window.EDUAI_CONFIG = { github: "https://github.com/<username>/eduai-observatory-engine" };`

Tabs support direct links: `#problem`, `#observatory`, `#roadmap`, `#all`. This is a project proposal, not a completed platform.
