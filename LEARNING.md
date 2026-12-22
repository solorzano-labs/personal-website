# Learning Roadmap & Progress (`LEARNING.md`)

## Progressive Roadmap

Each module pairs **Computer Science / Web Fundamentals** with an **Incremental Website Milestone**.

### Module 1: How the Web Works & Your First HTML Document *(Completed)*
- **Concepts**: Client-server model, HTTP request/response lifecycle, static file serving, browser rendering pipeline (parsing HTML -> DOM, CSS -> CSSOM, layout, paint), role of HTML vs. CSS vs. JS, `file://` vs `http://`, HTML whitespace collapsing.
- **Website Milestone**: Create a valid, minimal `index.html` skeleton and inspect it locally in the browser.

### Module 2: Semantic HTML & Document Structure *(Completed)*
- **Concepts**: Elements, attributes, tree hierarchy, semantic tags (`<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`, `<time>`) vs. generic `<div>`/`<span>`, lists, links (`mailto:`, `https://`), character entities (`&amp;`, `&copy;`), and document outlines.
- **Website Milestone**: Populate `index.html` with real content—header bio, career timeline, projects, education/publications, and writing/links—using clean semantic markup.

### Module 3: Browser DevTools & The Document Object Model (DOM) *(Completed)*
- **Concepts**: Source HTML text vs. live in-memory DOM tree, HTML parser error recovery, inspecting nodes, directory index resolution (`/` -> `index.html`), viewing network requests and HTTP headers (`200 OK`, `Content-Type: text/html`) in DevTools.
- **Website Milestone**: Serve the site over local HTTP (`python3 -m http.server`), inspect the live DOM tree and HTTP traffic, and structure entries with `<header>`, `<article>`, and `<footer>`.

### Module 4: CSS Fundamentals — Selectors, Cascade, Specificity & The Box Model *(Completed)*
- **Concepts**: Linking external stylesheets (`<link rel="stylesheet">`), comma-grouped selectors, descendant selectors (`header h2`), class selectors (`.meta`), specificity & cascade conflict resolution, inheritance, and the parent-container Box Model pattern (`max-width` + `margin: 0 auto`).
- **Website Milestone**: Create `style.css` to establish minimalist typography, readable line lengths, section borders, `.meta` subtitles, link hover states, and centered container rhythm.

### Module 5: Modern Layout Systems — Flexbox & CSS Grid *(Completed)*
- **Concepts**: Normal document flow (block vs. inline), 1D content-sized layout with Flexbox (`display: flex`, `gap`), 2D track-sized layout with CSS Grid (`display: grid`, `grid-template-columns`, `fr` fractional units), and when to use a layout `<div>` wrapper (`.project-grid`).
- **Website Milestone**: Build a horizontal Flexbox social-link bar in `<header>` and a 2-column CSS Grid of bordered project cards in `#projects`.

### Module 6: Responsive Design & Web Accessibility (a11y) *(Completed)*
- **Concepts**: Viewport meta tag, `@media (max-width: 640px)` breakpoints & cascade source-order placement, responsive Grid collapse (`1fr 1fr` -> `1fr`), WCAG color contrast (`#64748b` / `#666666`), `:focus-visible` keyboard navigation outlines, `<img>` `alt` text, and CSS `::before` pseudo-elements for decorative timeline nodes.
- **Website Milestone**: Add asymmetric header avatar (`assets/avatar.svg`) + custom vertical experience timeline with active role node, and make the entire layout adapt cleanly from mobile phones to desktop monitors.

### Module 7: JavaScript & Browser APIs *(Completed)*
- **Concepts**: JS execution in the browser (`<script>`, `defer`), querying and mutating the DOM (`getElementById`, `querySelectorAll`, `textContent`), event listeners (`addEventListener`), DevTools JS Console & `localStorage`, and progressive enhancement (bot-protected click-to-reveal email).
- **Website Milestone**: Add lightweight, purposeful interactivity in `script.js` without degrading the zero-JS reading experience.

### Module 8: DNS, TLS, Domains & Deployment to GitHub Pages *(Completed)*
- **Concepts**: Domain resolution (DNS records: `A` -> IPv4, `AAAA` -> IPv6, `CNAME` -> hostname alias), HTTPS/TLS handshake, payload integrity & Let's Encrypt certificates, CDN edge caching for static sites, Project Site vs. User Site URL paths (and relative vs. root-relative asset paths), and GitHub Pages publishing.
- **Website Milestone**: Finalize production copy and publish the website live on GitHub Pages.

---

## Completed Lessons

- **Module 1 (2026-12-13)**: Static vs. dynamic architecture, critical rendering path (HTML -> DOM, CSS -> CSSOM, Layout, Paint), `file://` URI scheme vs. HTTP server, `<meta charset="UTF-8">` 1024-byte prescan rule, and creating initial `index.html`.
- **Module 2 (2026-12-13)**: HTML whitespace collapsing, semantic landmarks (`<main>`, `<section>`, `<footer>`), heading outline hierarchy, hyperlinks (`https://` & `mailto:`), `<time datetime="...">`, and HTML character entities (`&amp;`, `&copy;`).
- **Module 3 (2026-12-13)**: Live DOM tree vs. raw HTML source, WHATWG parser error recovery (`<footer>` outside `<body>`), serving static files with `python3 -m http.server`, inspecting HTTP `200 OK` and `Content-Type: text/html` in DevTools Network tab, and wrapping entries in `<article>`.
- **Module 4 (2026-12-13)**: Authoring and refining `style.css`—box-sizing reset, outer container centering (`header, main, footer`), property cascade/overwrites, descendant vs. class specificity (`header h2`, `.meta`), borders, and hover states.
- **Module 5 (2026-12-14)**: Horizontal link layout with Flexbox (`header ul`) and 2-column card layout with CSS Grid (`.project-grid` using `1fr 1fr` fractional tracks).
- **Module 6 (2026-12-14)**: Responsive `@media (max-width: 640px)` layout collapse, WCAG AA contrast, `:focus-visible` keyboard outlines, asymmetric profile header with circular SVG avatar, and CSS `::before` vertical experience timeline.
- **Module 7 — Part 1 (2026-12-21)**: Non-blocking script loading (`<script defer>`), DOM querying (`document.getElementById`), event-driven callbacks (`addEventListener`), XSS-safe live DOM mutation (`textContent`), and bot-obfuscated click-to-reveal email in `script.js`.
- **Module 7 — Part 2 (2026-12-21)**: DevTools JS Console (`querySelectorAll`, `localStorage`), button inheritance & `:focus-visible` accessibility polish.
- **Module 8 (2026-12-21)**: Static CDN hosting architecture (GitHub Pages / Fastly), Project Site vs. User Site URL resolution, DNS record types (`A`/`AAAA` vs. `CNAME`), and TLS/HTTPS integrity & authentication.

---

## Concepts for Further Review

- **Heading Hierarchy vs. Visual Sizing**: Reinforce why skipping heading levels (e.g., `<h1>` -> `<h4>` for smaller text) breaks the Accessibility Tree outline and violates Separation of Concerns between HTML (structure) and CSS (presentation).
- **Valid `<html>` Children & Landmark Wrapping**: Only `<head>` and `<body>` are valid children of `<html>`; top-level page regions inside `<body>` belong in `<header>`, `<main>`, and `<footer>`.
- **CSS Specificity Precedence (`#id` > `.class` > `tag`)**: Conflict resolution depends strictly on selector specificity tuples `(IDs, Classes, Tags)`—never on property values—with source order only breaking ties.
- **Box Model Physical Layering (`Padding` vs. `Margin`)**: `padding` is space *inside* the `border` (between content and border); `margin` is space *outside* the `border` (between this box and neighboring elements).
- **`@media` Query Source Order**: Because `@media` adds `0` to specificity, responsive overrides targeting the same selector (e.g., `.project-grid`) must appear *below* the base desktop rule in `style.css` so they win the tie-breaker on small screens.
- **Client vs. Server Responsibility on `<script defer>`**: Static servers merely return files requested by the browser; `defer` is a *browser-side* HTML parser instruction to keep building the DOM while downloading `script.js` and execute the script only after DOM construction completes.
