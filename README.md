# AKSA Technology — Easy-to-Edit CNC Website

This repository is a static, responsive industrial website. It uses **HTML** for pages, **CSS** for design and **JavaScript** for animations, gallery and configuration. Vercel uses **Node.js JavaScript** for the private drawing-enquiry email API. C++ and Java are **not needed to run a website**; they may be added later only for separate software applications if you have a use for them.

## Edit the website in less than a minute

**Main edit file: [site-config.js](site-config.js)**

1. Open `site-config.js` in GitHub.
2. Click the **pencil icon** (Edit this file).
3. Change the value inside the quotation marks or the number (example `loadHandlingTonnes: 10`).
4. Click **Commit changes**. Vercel can deploy the change from GitHub.

You can change:
- Company headline and description: `hero`
- Workpiece length and heavy handling: `maxComponentLengthMetres`, `loadHandlingTonnes`
- The four X/Y/Z axis travels: `machineTravels`
- CNC manufacturers: `machineBrands`
- 24-tool ATC equipped on three machines: `atc`
- Photo and video counts / filename ID ranges: `gallery`
- Accent colours: `appearance`

**Important:** Updating gallery counts or ID ranges does not upload images. They must exist in `assets/` through the photo-import workflow first. Never claim that a machine has a specified travel, 6-metre axis travel or 10-tonne table capacity without matching documentation. The existing values represent the user's stated capabilities, not independent verification.

## Files and folders

| Path | Purpose |
|---|---|
| `index.html` | Main website HTML, technical drawings, CSS and calculators |
| `site-config.js` | **Edit this file for routine updates** |
| `site-render.js` | Applies values from the settings file to the homepage |
| `gallery.html` | Real photo and video gallery |
| `assets/` | Production images and uploaded workshop media |
| `incoming/` | Upload one prepared ZIP for automatic photo/video import |
| `.github/workflows/import-customer-gallery.yml` | Media extraction and optimization importer |
| `api/enquiry.js` | Private Vercel API to email a drawing and part description |
| `vercel.json` | Vercel static hosting settings |

## Publish all 84 photos and 10 videos

1. Download the prepared `AKSA_94_MEDIA_UPLOAD.zip` from your ChatGPT conversation.
2. Upload it into the GitHub **incoming/** directory via **Add file → Upload files → Commit changes**.
3. GitHub Actions imports the optimized photos and videos into `assets/` and updates the site.
4. Visit `gallery.html` and check the browser's image/video playback.

The gallery page and homepage now reference the photos, but **they cannot display until the binary files have actually been uploaded**. GitHub's text-based connector cannot directly transfer binary files from ChatGPT.

## Enquiry emails: one-time secure setup

Visitors submit **part details + CAD drawing (PDF, JPG, PNG, DXF, DWG, STEP or STP, maximum 2 MiB)**, anonymously. No public inbox.

In Vercel → Project Settings → Environment Variables, configure:

- `ENQUIRY_TO_EMAIL` = your receiving mailbox
- `ENQUIRY_FROM_EMAIL` = address on a verified sending domain
- `RESEND_API_KEY` = secret API key obtained from Resend (never commit secrets to GitHub)

Redeploy, then send a test part with a small drawing. Delivery isn't active until this is configured.

## Technical notes

- HTML/CSS/JavaScript are standard for an editable website; no C++ or Java compiler or application server is necessary.
- `site-config.js` is publicly served to site visitors; put **only public information** there.
- `site-render.js` uses safe text updates, not HTML injection.
- Main HTML still contains existing CNC toolpath animation, calculators, responsiveness and image fallbacks.
- Future development could split its large embedded CSS/JavaScript into separate style/script files if a full redesign is needed.
