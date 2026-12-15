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

## Before going live (fill these in)
Open `index.html` and replace every placeholder:

| Placeholder | Where | Replace with |
|---|---|---|
| `YOUR_INSTAGRAM_HANDLE` | Instagram card | your Instagram username |
| `YOUR_CHANNEL_ID` | WhatsApp Channel card | your channel link ID |
| `YOUR_PLACE_ID` | Google Review card | the shop's Google Place ID |
| `+91XXXXXXXXXX`, `XXXXXXXXXX`, `+91 XXXXX XXXXX` | Call Us card | the shop's phone number (three places in that one row) |
| `https://YOUR-DOMAIN/` | `og:image` and `og:url` in `<head>` | the real site URL (needed for WhatsApp / Instagram previews) |

The Google Maps card and the footer address currently use the Saadi Garments map pin
(same address). Swap in a Haji-specific Maps link if it has its own listing.

To add a second phone number, copy the `<a class="call-row">` block in the Call Us card.

## Run locally
Run `python3 -m http.server` in this folder and open http://localhost:8000 (the shimmer on the logo needs http, it will not show from a plain file:// open).

## Deploy on GitHub Pages
1. Push these files to the **root** of a GitHub repository.
2. Repo > **Settings > Pages**, Source: **Deploy from a branch**, Branch **main**, folder **/ (root)**, Save.
