# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A static, single-page interactive CV/résumé site for Víctor Cortés. Plain HTML/CSS/JS with no build step, no framework, and no package manager — the content is data-driven from a JSON file that the JS fetches and renders into the DOM at runtime.

## Running Locally

The site fetches `data/cv.json` via `fetch()`, so it must be served over HTTP — opening `index.html` directly via `file://` will fail (CORS blocks the fetch).

```bash
python3 -m http.server 8765
# then open http://localhost:8765/
```

Sanity-check that all assets are served correctly:

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8765/index.html
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8765/data/cv.json
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8765/js/main.js
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8765/css/style.css
```

Syntax-check the JS after edits (no bundler/linter configured):

```bash
node -c js/main.js
```

There is no test suite, build command, or linter in this repo.

## Architecture

**Content/template separation is the core design:** `index.html` is a static shell containing only empty containers (`id="profile-name"`, `id="experience-list"`, etc.) — it has no résumé content hardcoded in it. All actual CV content (profile, work experience, skills, education, languages, interests, projects) lives in `data/cv.json`. `js/main.js` fetches that JSON on `DOMContentLoaded` and imperatively builds DOM nodes to populate each section.

To update the CV's content, edit `data/cv.json` — do not hardcode content into `index.html`. To change how a section is displayed, edit the corresponding `render*` function in `js/main.js`.

**`js/main.js` structure:** one `render*` function per CV section (`renderProfile`, `renderExperience`, `renderEarlyCareer`, `renderSkills`, `renderCertifications`, `renderEducation`, `renderLanguages`, `renderInterests`, `renderToyProjects`), each targeting a specific container element by ID and built with a small `el(tag, className, html)` DOM-helper. `loadCV()` orchestrates fetching the JSON and calling each render function in sequence; if the fetch fails (e.g. opened via `file://` instead of a server), it replaces the page content with a Spanish-language error message explaining the fix.

**`data/cv.json` shape:** top-level keys are `profile`, `summary`, `experience`, `earlyCareer`, `skills` (array of `{group, items}` rendered as tags), `certifications`, `education`, `languages`, `interests`, `toyProjects`. Each `experience` entry supports optional fields (`tag`, `subtag`, `description`, `achievements`, `technologies`, `sections` — each section has a `title` plus optional `paragraphs`/`items`; `<strong>` is allowed inline) that the renderer conditionally displays only when present — follow this optional-field pattern when adding new entries rather than requiring every field.

**Print-only contacts:** a contact with `"printOnly": true` (currently the phone) is hidden on screen via the `.print-only` class but appears in the printed PDF and in the Word file.

**Downloads:** the footer links point to static files `assets/CV_Victor_Cortes.pdf` and `assets/CV_Victor_Cortes.docx`. Regenerate both after changing `data/cv.json` (see README: `node scripts/build-docx.js` and headless Chrome `--print-to-pdf`).

**Language:** UI copy (`index.html`, error messages in `main.js`) is in Spanish; CV content in `data/cv.json` is in English.
