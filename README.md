# Happy New Year — Sunrise Greeting

A responsive, animated New Year greeting page made with plain HTML, CSS and JavaScript. It includes falling hearts, canvas fireworks/rockets, a sunrise-inspired background, and a print-friendly greeting card.

## Files
- `index.html` — page structure
- `styles.css` — sunrise design, responsive layout, animations and print styles
- `script.js` — falling hearts, fireworks, buttons and greeting loader
- `wish.json` — editable greeting text

## Run locally
Open `index.html` in a browser. For the greeting text to load from `wish.json`, use a local web server (recommended):
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Deploy on GitHub Pages
1. Create a new GitHub repository.
2. Upload all four files (`index.html`, `styles.css`, `script.js`, `wish.json`) to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. Open the URL shown in the Pages section.

## Customize the wish
Edit the text values in `wish.json`. Keep the JSON double quotes and commas valid. The page falls back to the built-in message if the file cannot be loaded.

## Print
Use the **Print this wish** button. The print stylesheet hides the animated background and controls and prints only the greeting card. Choose A5 portrait or “Fit to page” in your browser's print dialog.
