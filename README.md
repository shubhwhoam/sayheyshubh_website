# SayHeyShubh

Notes and learning community for Delhi University science students. Live site: https://sayheyshubh.netlify.app

Static HTML/CSS/JS site on Netlify, with Netlify Functions for payments, comments and secure note access. Edited in VS Code, pushed to GitHub, deployed automatically by Netlify.

## How it works

- **Pages:** plain `.html` files in the repo root (subject pages, year pages, semester pages, blog and portfolio pages). Shared styles live in `style.css`.
- **Login:** Firebase Authentication (Google sign-in) in the browser.
- **Payments:** Razorpay. `create-order` starts a payment, `verify-payment` confirms it and records the purchase in Firestore.
- **Notes (PDFs):** stored in a private Backblaze B2 bucket. A note is opened through `secure-notes`, which checks the login token and the purchase record, then asks a Cloudflare Worker for a short-lived link.
- **Comments and ratings:** stored in Firestore. `post-comment` and `get-comments` handle them live.
- **SEO comments:** the four subject pages (zoology, botany, microbiology, lifescience) are built on the server so their comments and ratings are written into the page HTML for Google. See "Subject pages" below.

## Folder guide

| Path | What it is |
|---|---|
| `*.html` | All pages |
| `style.css` | Shared styles |
| `script.js`, `firebase-config.js` | Shared browser scripts (the Firebase web key is public by design) |
| `attached_assets/` | Images used by the pages |
| `netlify/functions/` | Serverless functions |
| `netlify/functions/lib/subject-page.js` | Shared engine behind the four subject pages |
| `netlify/functions/data/*.json` | Note ID to B2 file path maps |
| `netlify.toml` | Build settings and redirects |
| `sitemap.xml`, `robots.txt` | Search engine files |
| `service-worker.js` | Removes an old cached service worker for returning visitors. Leave it in place |
| `scripts/update_nav.py` | Helper that patches the navigation across pages |

## Environment variables (set in Netlify, never commit them)

Netlify dashboard > Site configuration > Environment variables.

| Name | Used for |
|---|---|
| `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` | Firebase Admin (Firestore and token checks). Keep the `\n` characters in the private key |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` | Payments |
| `WORKER_URL`, `WORKER_SECRET` | Cloudflare Worker that serves the note PDFs |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Notifications |
| `GOOGLE_SHEET_ID` | Logging to Google Sheets |

## Local development

```
npm install
npm run dev
```

`npm run dev` runs `netlify dev`, which serves the site and the real functions. You need the Netlify CLI logged in and linked to the site (`npx netlify login`, then `npx netlify link`) so it can load the environment variables.

## Adding a new note

1. Upload the PDF to the B2 bucket and copy its exact path (capital letters and spaces must match).
2. Add one line to the correct data file in `netlify/functions/data/`:
   - Zoology: `notes-data.json`
   - Microbiology: `microbiology-notes-data.json`
   - Life Science: `lifescience-notes-data.json`

   ```
   "unit-3-dsc-4": "zoology-hons/second-sem/Arthropoda/arthropoda.pdf"
   ```
3. On the semester page, the button must use the same ID: `handleViewNotes('unit-3-dsc-4', 'Unit III: ...')`.
4. Commit and push. After the deploy, open the note once to check it loads.

If a note says it isn't available, the path in the data file does not match the file in B2.

## Subject pages (important for SEO)

`zoology-odb.js`, `botany-odb.js`, `microbiology-odb.js` and `lifescience-odb.js` each call `createSubjectHandler()` from `netlify/functions/lib/subject-page.js`. It reads the page HTML, loads that subject's comments and ratings from Firestore, and writes them into the HTML. Do not remove this: it is what lets Google read the comments.

To check it still works, open a subject page, view the page source and search for a phrase from a real comment.

To add a new subject, copy one of the 7-line `*-odb.js` files, change the three values, add the HTML file to `included_files` in `netlify.toml`, and add the redirect for it.

## Do not delete

- `netlify/functions/data/legacy-fileid-map.json` (used to recognise purchases made before August 2026)
- `service-worker.js`
- `google30ace74223ed7d52.html` (Google Search Console verification) and `ads.txt`

## Deploy

Push to `main`. Netlify builds and deploys automatically. To undo a bad change, revert the commit on GitHub and push.
