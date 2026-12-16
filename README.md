# PAL Vision Agency website

Bilingual (English / Arabic) portfolio site for PAL Vision Agency, a Meta ads management agency. Plain HTML, CSS and JavaScript, served by GitHub Pages from the `master` branch.

## Editing

- **Text:** English copy lives in `index.html`; Arabic copy lives in the `I18N.ar` object in `assets/js/main.js` under the same `data-i18n` keys.
- **Contact details:** phone, WhatsApp and email links are in the Contact section of `index.html`.
- **Testimonials:** fill in the quotes in the `#testimonials` section, then set `SHOW_TESTIMONIALS = true` at the top of `assets/js/main.js`.
- **Language:** Arabic is the default on first visit; the toggle switches to English and remembers the visitor's choice; `?lang=ar` or `?lang=en` in the URL forces a language.
- **Hidden services:** "Professional ad designs" and "Pixel & tracking setup" are commented out in `index.html` and `assets/js/main.js`; uncomment both places to bring them back.
