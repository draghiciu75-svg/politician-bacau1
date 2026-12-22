# politician-bacau1

Satirical static website about public administration and civic life in Bacău, Romania. The site is written in Romanian and uses only local HTML, CSS and JavaScript. Its texts are humorous exaggerations, not factual claims or electoral recommendations.

## Local development

Content is loaded from JSON, so start a local server instead of opening files directly:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Editing content

Edit `content/site-content.json` and reload a page. You can change existing text or add new items to the `items` and `rows` arrays without modifying the HTML.

Main sections:

- `metadata.pages` — page titles
- `hero` — homepage headline, actions and schedule
- `home.comics` — comic images and captions for the homepage gallery
- `observations.items` — observation cards
- `proposals.items` — absurd proposal cards
- `manifest.sections` — satirical manifesto sections
- `comparison.text` — text shown instead of the comparison table
- `about.paragraphs` — about text
- `contact` and `footer` — contact details and disclaimer

## Pages

- `index.html` — homepage
- `observatii.html` — observations
- `propuneri.html` — proposals
- `manifest.html` — satirical manifesto
- `comparatie.html` — comparison
- `despre.html` — about
- `contact.html` — contact

## Structure

- `site.css` — shared styles
- `site.js` — renders the selected page from JSON using `data-page`
- `img/` — local comic SVG images
- `content/site-content.json` — editable content
- `README.md` — project and development notes
