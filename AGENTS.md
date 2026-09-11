# Repository guidance for Codex

## Scope

These instructions apply to the entire repository.

## Project constraints

- This is a dependency-free static website for GitHub Pages.
- Use only semantic HTML, CSS, and vanilla JavaScript.
- Do not add frameworks, package managers, build tools, servers, databases, CMS products, or external JavaScript dependencies.
- Keep all first-party paths relative so the site works from a GitHub Pages project subdirectory.
- General site content is managed in `assets/js/site-data.js`.
- Publication records are managed only in `assets/js/publications.js`.
- Keep verified core research content as semantic fallback HTML in `index.html` so it remains readable when JavaScript is disabled. When relevant data changes, update both the data file and its HTML fallback.
- Do not arbitrarily rename or reinterpret the research architecture (`Attraction`, `Influence`, `Behavior`, `Diffusion`) or the three research domains.
- Treat the three domains as equal areas, with no implied priority. The user's September 11 update supersedes the previous Maritime-center order.
- The user-approved domains, in order, are `Digital Media & Creator Economy`, `Place & Destination Markets`, and `Maritime & Blue Economy Markets`.
- Keep the landing view focused on lab identity, both specializations, all four research interests, and all three domains.
- Publications (including selected publications), projects, and teaching are currently hidden via `sectionVisibility` in `site-data.js`. Preserve their records and rendering functions for reactivation; hide their navigation links whenever the sections are hidden.
- Never invent personal information, affiliations, degrees, publications, grants, awards, projects, courses, collaborators, or students. Use explicit placeholders until information is verified.
- Do not add a visible People section while there are no current students. The reserved `people` array may remain empty for future use.
- Do not add a server-backed contact form. Render a `mailto:` link only after a valid email address is supplied.
- Do not render placeholder or empty values as live links or image sources.

## Design and accessibility

- Preserve the academic, editorial, minimal, modern, confident, and understated visual direction.
- The September 11 redesign uses a cinematic midnight/champagne/teal landing view, original abstract artwork, a light research section, and clear sans-serif type. Color presets (`ocean`, `indigo`, `graphite`) are selected through `appearance.palette` in `site-data.js`. `editorial.css` is the current design layer over the base `style.css`.
- Preserve the requested pointer/scroll-responsive artwork and optional About cat. All motion must respect pause, reduced-motion, and page visibility. Decorative artwork is not a factual research visualization.
- Increment the shared CSS/JavaScript query version in `index.html` for releases to avoid mixing cached designs; document it in README-KO.md. Do not rename the two editable data files.
- Avoid gradients, neon colors, excessive shadows, rounded SaaS cards, decorative counters, stock photography, AI-brain/circuit imagery, and unnecessary animation.
- Preserve visible keyboard focus, semantic landmarks, heading order, skip navigation, adequate color contrast, and reduced-motion support.
- Keep navigation and core research content usable without JavaScript.

## Required checks after every change

- Open the site through a local static server and check for JavaScript console errors and failed first-party asset requests.
- Check mobile, tablet, and desktop layouts, including long text wrapping and horizontal overflow.
- Check all internal menu links and the CV link.
- Check publication newest-first sorting, all four filters, selected-publication behavior, and empty/missing URL handling.
- Check keyboard navigation and visible focus states.
- Disable JavaScript and confirm that the lab identity, research architecture, research domains, scope explanations, and About statement remain readable.
- Keep `README-KO.md` current whenever content fields, file structure, editing steps, or deployment behavior changes.
