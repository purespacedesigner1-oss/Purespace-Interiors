# PureSpace Interiors — website

One-page website for **PureSpace Interiors** (Design • Decor • Live Beautiful).

## Features
- Scroll-driven 3D walkthrough through six rooms: living room, kitchen, bedroom, bathroom, home office, balcony
- 360° virtual tour (drag, swipe, arrow keys, zoom, auto-rotate, full screen)
- Room cards with materials and colour palettes, rendered project images with filters
- Services, process, packages, FAQ and contact form
- Scroll reveal animations; respects "reduce motion"
- No build step needed to run, no external libraries (only Google Fonts)

## Run
Open `index.html` in a browser, or host the folder on any static host (GitHub Pages, Netlify, Vercel).

### GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → `main` / root.

## Edit
- Page layout and text: `src/template.html`
- 3D rooms (CSS 3D engine): `src/engine.js`
- Images: `assets/`
- Rebuild the single-file `index.html`: `python3 src/build.py` (needs Pillow)

## To do before launch
- Replace `[YOUR PRICE]`, `[YOUR PHONE]`, `[YOUR EMAIL]`, `[YOUR STUDIO ADDRESS]`, `[YOUR OPENING HOURS]`
- Connect the contact form to email/CRM (e.g. Formspree, Netlify Forms)
- Swap sample room renders for real project photos
