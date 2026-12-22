# politician-bacau1

Satirical static website about public administration and civic life in Bacău, Romania. The page is written in Romanian and uses only local HTML and CSS. Its texts are humorous exaggerations, not factual claims or electoral recommendations.

## Local development

There is no build step. Open `index.html` in a browser, or start a local server:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Structure

- `index.html` — complete static page with embedded CSS
- `README.md` — project and development notes

## Editing content

Edit `index.html` directly. If photos are added later, store them under `img/` and reference them with relative paths so local preview and deployment use the same files.
