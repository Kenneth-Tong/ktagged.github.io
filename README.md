# K.Tagged Photography Studio — Self-Updating Website

Drop photos into a folder → they appear on the website. No HTML editing.

## Adding photos (the everyday part)

1. In your GitHub repo, open `images/events/` (or `headshots`, `portraits`, `groups`, `graduation`).
2. **Add file → Upload files**, drag your JPG / PNG / WebP photos in, click **Commit changes**.
3. Wait about a minute (watch the **Actions** tab). The photos are now live in the matching collection on **Selected Work** and the **Featured Albums** strip.

| You do this | The site does this |
|---|---|
| Upload to `images/events/` | Adds the photos to the **Events** collection |
| Create a **new folder** like `images/weddings/` | A new **Weddings** collection + filter button appears |
| Upload to `images/hero/` | Those photos become the home-page banner (optional) |
| Delete a photo from GitHub | It disappears from the site |

**Tips**
- Name a file `Spring Commencement.jpg` and that becomes its caption. Camera names like `IMG_4821.jpg` show no caption.
- Start names with `01-`, `02-`… to control order. Otherwise photos sort by file name.
- The first photo in a folder is the album cover on the home page.
- Don't resize anything. The build makes fast web copies automatically and keeps your originals untouched.
- iPhone `.HEIC` files aren't supported by browsers; export as JPG first.
- GitHub's website uploads up to 100 files / 25 MB per file at a time. For big batches use GitHub Desktop.
- Collection titles, subtitles and order live in `images/collections.json` (optional; unlisted folders still work).

## One-time setup

1. Create a GitHub repo and upload **everything** from this folder (including the hidden `.github` folder — if the web uploader skips it, use GitHub Desktop or drag the whole folder).
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. Push/commit once (or **Actions → Build & publish site → Run workflow**). Your site goes live at `https://<you>.github.io/<repo>/`.

If you skip step 2 and publish with "Deploy from a branch", the site still works: it falls back to reading your `images/` folder through GitHub directly. That mode is slower (full-size originals, no resizing) and is limited by GitHub's anonymous API rate limit, so use GitHub Actions for the real thing. On a custom domain, fill in your repo name in `assets/site-config.js`.

## Preview on your computer

```
pip install pillow
python tools/build.py
python -m http.server -d dist 8000     # open http://localhost:8000
```

## Files

- `index.html` — Home: hero, auto-built Featured Albums strip, session packages
- `selected-work.html` — Filterable gallery per collection with full-screen viewer (keyboard, swipe)
- `booking.html` — Rate estimator + inquiry form (add a Formspree URL in `data-formspree-endpoint` for real emails)
- `images/` — **your photos go here**, one folder per collection
- `tools/build.py` + `.github/workflows/deploy.yml` — the automation
- `assets/` — styles and scripts
