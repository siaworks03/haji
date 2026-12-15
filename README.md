# Haji Collection

Static connect page (plain HTML, CSS and JavaScript). No build step, no dependencies.
Same design system as the Saadi Garments page, with a hanging-hanger intro for the logo.

## Structure
```
index.html           page markup (edit link URLs here)
css/style.css        all styles and animations
js/main.js           logo tilt + tap-to-swing, spotlight, gold dust, cursor thread, tap sparks
assets/crest.png     gold hanger + polo shirt (transparent)
assets/wordmark.png  HAJI wordmark (transparent)
assets/logo.png      favicon / app icon
assets/share.jpg     link preview image (WhatsApp / Instagram)
.nojekyll            tells GitHub Pages to serve files as-is
```

## Links (already filled in)
Instagram, Facebook, WhatsApp Community, Google Reviews, Google Maps and the phone number are set in `index.html`
(search for `EDIT THE href`). To change the number, edit `href`, `data-call` and the visible text in the Call Us row.
To add a second number, copy the `<a class="call-row">` block.

## Before going live
In `index.html`, replace both `https://YOUR-DOMAIN/` values (`og:image` and `og:url`) with the real site URL.
WhatsApp and Instagram previews need full URLs.

## Run locally
Run `python3 -m http.server` in this folder and open http://localhost:8000 (the shimmer on the logo needs http, it will not show from a plain file:// open).

## Deploy on GitHub Pages
1. Push these files to the **root** of a GitHub repository.
2. Repo > **Settings > Pages**, Source: **Deploy from a branch**, Branch **main**, folder **/ (root)**, Save.
