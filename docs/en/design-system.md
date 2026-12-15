# Design system
Retain dark blue background, cyan accents, system fonts, CSS tokens and common cards, buttons and tables. Breakpoints 950/650/360 px; tables can scroll inside their own region. Navigation targets are at least 44 px high, focus is visible; support reduced-motion and forced-colors. Do not convey state by colour alone. Use image alternative text appropriate to purpose. Test 200% zoom, long Czech strings and a screen reader.

## Portal
portal.css adds dark/light palettes, responsive cards, controls, focus styling and local illustrations. Real screenshots and photos not supplied.

## Interface revision
Light neutral base, green accent, dark mode by saved preference. Desktop uses top bar, 238px navigation and content, with 235–290px contextual settings/details on tools and catalogues. Below 900px navigation collapses into hamburger and panels stack. Below 520px atlas uses two columns, below 350px one. No generic introductory images on subpages. Editorial home uses asymmetric cards; actual product photography remains outstanding.

Local reference photographs/textures: atlas automatically loads same-origin WebP. Cards crop the preview; details retain aspect ratio. Missing images stay explicitly marked. Source, author, licence and WebP conversion are displayed.

Revision 3: mobile overlay drawer with backdrop, compact header/intros, photo-first card with short status and attribution; longer copy in detail. Advanced filters disclose on demand, two columns from 351 px. Tool groups have switchable panels. 360/1440 px layout tests recorded separately.

## Revision 4 — approved orange/black design
The selected 2026-12-15 concept is the visual reference. Default palette #111110, #1b1b1a, #ff9c4a and #ff8b28; optional warm light mode. Full-width photographic-style hero, six image-led entry links, horizontal gallery/dialog and capability strip; no desktop sidebar on the homepage. Native top disclosures; drawer at ≤1190 px, contextual sidebar on wide workspaces only. Individual WebP crops from the approved AI concept are illustrations, not actual screenshots or burn photographs. `brand.css?v=4` extends the existing workspace CSS rather than embedding the whole mockup.
