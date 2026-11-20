# Víctor Cortés — Curriculum Vitae

Static single-page site that displays an interactive CV. No frameworks or build tools: the HTML is an empty template and all content is loaded from a JSON file at runtime.

## Structure

```
index.html        Static template (empty containers, no CV content)
data/cv.json      All CV content (profile, experience, skills, education, etc.)
js/main.js        Loads data/cv.json and renders each section into the DOM
css/style.css     Site styles
assets/           Images (profile photo, etc.)
```

## Running locally

`main.js` loads `data/cv.json` via `fetch()`, so the site must be served over HTTP (don't open `index.html` directly with `file://`, since the browser will block the request due to CORS).

```bash
python3 -m http.server 8765
```

Then open [http://localhost:8765/](http://localhost:8765/) in your browser.

## Updating the CV content

To change any resume data (experience, skills, education, projects, etc.), edit only `data/cv.json`. Content should not be added directly to `index.html`.

To change how a section is displayed, edit the corresponding `render*` function in `js/main.js`.

## Downloadable PDF / Word

The footer links point to static files in `assets/`. Regenerate them after editing `data/cv.json` so the site and the downloads stay in sync:

```bash
# Word: generated from data/cv.json with the docx library
npm install --no-save --no-package-lock docx@8.5.0
node scripts/build-docx.js

# PDF: print the served page with headless Chrome (server must be running)
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new \
  --no-pdf-header-footer --virtual-time-budget=5000 \
  --print-to-pdf=assets/CV_Victor_Cortes.pdf http://localhost:8765/
```
