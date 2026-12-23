# Word Counter

A lightweight, client-side word counter built with plain HTML, CSS, and JavaScript. No build step or package installation is required.

## What it does

- Counts words, characters (including spaces), and sentences as you type.
- Estimates reading time at 200 words per minute.
- Provides sample text, clear, and copy-to-clipboard controls.
- Keeps the text in the page; the app does not upload or save it.

## Run locally

Open `index.html` in a browser, or serve the folder locally:

```powershell
py -m http.server 8000
```

Then visit <http://localhost:8000>. Clipboard access depends on browser support and permissions.

## Deploy

The project is static and can be deployed directly to Vercel without a build command. The `vercel.json` file configures response security headers for Vercel deployments. If deploying to another host, configure equivalent headers with that provider; the Vercel configuration will not apply there.

## Security and privacy

### Protections

- Text is counted locally in the browser. The app has no backend, database, API calls, cookies, or browser storage.
- User text is written to the page as text, not interpreted as HTML.
- The app has no third-party assets or runtime dependencies. Browser spellcheck is disabled to reduce the chance of text being sent to a spellcheck service.
- Vercel sends a restrictive Content Security Policy: scripts, styles, images, and fonts are limited to the same origin; network connections and frames are blocked.
- Vercel also configures `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS, and same-origin isolation headers.