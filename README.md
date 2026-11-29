# K.Tagged Photography Studio website

A static website for GitHub Pages. No build step.

## Files
- `index.html` Home: slideshow, album strip, About, pricing
- `collections.html` Selected Work: filterable gallery with photo viewer
- `bookings.html` Booking form and FAQ
- `styles.css` All styling (colors are the variables at the top)
- `data.js` YOUR CONTENT: prices, photos, email, links. Edit this first.
- `script.js` Site behavior (you should not need to edit this)
- `images/` Your photos

## Publish on GitHub Pages
1. Create a repo and upload every file and the `images` folder.
2. Settings > Pages > Deploy from branch > `main` / root.
3. Your site goes live at `https://<username>.github.io/<repo>/`.

## Customize (all in `data.js`)
- `PACKAGES`: session names, prices and times (placeholders now).
- `PHOTOS`: add files to `images/`, then add a line per photo. `featured:1` puts it in the home slideshow.
- `EMAIL` and `FORM_ENDPOINT`: create a free form at formspree.io and paste its URL so requests arrive in your inbox. Until then the form opens an email draft.
- `INSTAGRAM` and `ABOUT_PHOTO`: optional.
- The About and FAQ text are plain HTML in `index.html` and `bookings.html`.
- The "+ Add photos" button on Selected Work saves to the visitor's own browser only. It is a layout preview, not publishing.
