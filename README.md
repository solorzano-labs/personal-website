# Personal Website — Isaiah Solórzano

A minimalist personal website inspired by [karpathy.ai](https://karpathy.ai/), built from scratch with vanilla HTML, CSS, and JavaScript to learn core web technologies from first principles.

## Architecture & Constraints

- **Vanilla Stack**: Plain `index.html`, `style.css`, and `script.js`.
- **Zero Dependencies**: No frameworks, CSS libraries, build bundlers, or npm packages.
- **Static Hosting**: Served directly as static assets via GitHub Pages.
- **Semantic & Accessible**: Landmarks, proper heading hierarchy, WCAG AA contrast, keyboard navigation, responsive CSS Grid/Flexbox layout, and progressive enhancement.

## Project Structure

- `index.html` — Semantic HTML5 document structure and content.
- `style.css` — Typography, box model, Flexbox/Grid layout, vertical timeline, and responsive `@media` rules.
- `script.js` — Lightweight DOM interactivity (bot-obfuscated click-to-reveal email).
- `assets/` & `favicon.ico` — Static media (profile photo, organization/university icons, and `SL` favicons).
- `LEARNING.md` — First-principles web development roadmap, completed lessons, and review notes.
- `AGENTS.md` — Mentorship principles and project constraints.

## Running Locally

Start Python's built-in static HTTP server from the repository root:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
