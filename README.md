# Photography Website

Static site for GitHub Pages. No build step.

## Publish
1. Create a GitHub repo and upload all files here.
2. Settings > Pages > Deploy from branch > `main` / root.
3. Your site goes live at `https://<username>.github.io/<repo>/`.

## Customize (everything lives in `data.js`)
- Change `name`, `email`, prices and collections.
- **Add photos:** create `images/<collection id>/`, drop in photos (JPG, ~2000px wide), then list the file names in that collection's `photos` array. The first photo becomes the cover.
- **Booking emails:** make a free form at formspree.io and paste its URL into `formEndpoint`. Until then, the form opens an email draft.
