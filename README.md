# Isabel's 1st Birthday Invitation Website

A beautiful multi-page static invitation site with a dino + planes theme, optimized for desktop and mobile.

## Pages
- `index.html`: landing page (single-screen hero + Isabel's name)
- `location.html`: event location/time + parking instructions
- `gifting.html`: 529 contribution preference
- `rsvp.html`: RSVP form (local save + optional central collection endpoint)

## Important RSVP note
GitHub Pages is static hosting only, so RSVPs are **not stored on GitHub automatically**.

By default, RSVPs are saved only in each guest's browser local storage.
To collect all RSVPs in one place, set a webhook endpoint in `config.js`:

```js
window.APP_CONFIG = {
  RSVP_ENDPOINT: "https://your-endpoint-url",
};
```

### Endpoint options
- **Google Apps Script Web App** posting into a Google Sheet (recommended, free)
- **Formspree / Basin / similar form backend**

## Large portrait image behavior
The landing image now uses `object-fit: contain` inside a viewport-based hero card. This keeps tall images (for example `1024x1536`) visible as a single-screen panel instead of forcing long scrolling on first view.

## Deploy to GitHub Pages
1. Push this repository to GitHub.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` (or your default branch), folder `/ (root)`
4. Click **Save**.
5. Wait ~1 minute, then open the Pages URL shown by GitHub.

## Local preview
```bash
python3 -m http.server 8000
```
Then open <http://localhost:8000>.
