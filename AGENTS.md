# AGENTS.md — AI Agent & LLM Guide for `design-signal-public`

This repository branch (`creative-collection-10`) contains the original **Signal · ZoZoPeak burgundy edition** at `/` and `/en/`, plus **50 standalone, zero-build creative portfolio designs** under `designs/` (40 English/International LTR editions `01`–`40` + 10 Native Arabic RTL editions `41`–`50`).

## Fast Discovery (Read These First)

- **Machine-readable JSON index (recommended for tools/scripts):** [`designs/catalog.json`](designs/catalog.json)
- **Compact LLM index:** [`llms.txt`](llms.txt)
- **Full LLM metadata reference:** [`llms-full.txt`](llms-full.txt)
- **Human gallery & live preview hub:** [`designs/index.html`](designs/index.html) → https://yazanzozopeak.github.io/design-signal-public/designs/

## Reaching Any Single Design Individually

Every design is a **100% self-contained single HTML file** (inline CSS + inline JS, Google Fonts, optional Three.js r170 via importmap, zero npm dependencies):

- **Design file:** `designs/<NN>-<slug>/index.html` (e.g., `designs/02-meridian/index.html`, `designs/44-shihab/index.html`)
- **Screenshot:** `docs/editions/<NN>-<slug>.jpg`
- **Live GitHub Pages URL:** `https://yazanzozopeak.github.io/design-signal-public/designs/<NN>-<slug>/`
- **Shared floating dock:** `designs/switcher.js` (loaded via `<script src="../switcher.js" defer></script>` and matched via `<html data-edition="<NN>-<slug>">`)

### Quick CLI lookups with `jq`

```bash
# List all 50 design IDs and paths
jq -r '.editions[] | "\(.number) | \(.id) | \(.lang)/\(.dir) | \(.localPath)"' designs/catalog.json

# Filter Arabic RTL designs only
jq -r '.editions[] | select(.dir == "rtl") | "\(.number) \(.nameAr) (\(.name)) -> \(.localPath)"' designs/catalog.json

# Filter Three.js 3D designs
jq -r '.editions[] | select(.engine | contains("Three.js")) | "\(.number) \(.name) -> \(.liveUrl)"' designs/catalog.json

# Get full metadata for one specific design (e.g. 48-oud)
jq '.editions[] | select(.id == "48-oud")' designs/catalog.json
```

## Editing or Extracting a Single Design

1. **To customize one design in place:** edit only `designs/<NN>-<slug>/index.html`. Do not modify `index.html`, `en/index.html`, or `scene.js` unless specifically asked to alter the original Signal template.
2. **To export a design as a standalone site:** copy `designs/<NN>-<slug>/index.html` and `favicon.svg` to a new directory, and remove the `<script src="../switcher.js" defer></script>` tag (and optional `padding-bottom: 92px` on `body`).
3. **To add a new design (`51-...`):**
   - Create `designs/51-<slug>/index.html` with `data-edition="51-<slug>"` on `<html>`.
   - Register it in `designs/switcher.js`, `designs/index.html`, `designs/catalog.json`, `llms.txt`, `llms-full.txt`, and `README.md`.
   - Capture a `1440×900` screenshot to `docs/editions/51-<slug>.jpg`.

## Local Preview & Verification

No build step or package manager is required:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/designs/` for the gallery or `http://127.0.0.1:8000/designs/<NN>-<slug>/index.html` for a specific edition.
