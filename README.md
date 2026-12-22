# politician-bacau1

Satirical static website about public administration and civic life in Bacău, Romania. The page is written in Romanian and uses only local HTML, CSS and JavaScript. Its texts are humorous exaggerations, not factual claims or electoral recommendations.

## Local development

Content is loaded from JSON, so start a local server instead of opening the file directly:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Editing content

Edit `content/site-content.json` and reload the page. You can change existing text or add new items to the `items` and `rows` arrays without modifying the HTML.

Main sections:

- `hero` — headline, actions and schedule
- `observations.items` — observation cards
- `proposals.items` — absurd proposal cards
- `comparison.rows` — comparison table rows
- `about.paragraphs` — about text
- `contact` and `footer` — contact details and disclaimer

## Structure

- `index.html` — page shell and embedded CSS
- `site.js` — renders content from JSON
- `content/site-content.json` — editable content
- `README.md` — project and development notes
