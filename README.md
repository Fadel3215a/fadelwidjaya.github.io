# fadelwidjaya.github.io

Personal portfolio of Muhammad Fadel Widjaya Baslin: rail infrastructure coordination on LRT Jakarta Phase 1B, and the software and automation projects built alongside it.

Live: <https://fadel3215a.github.io/fadelwidjaya.github.io/>

## Stack

Plain HTML, one CSS file and one small JavaScript file. No framework, no package dependencies, no build step. Fonts are system fonts, so the site loads with three requests.

```text
/
├── index.html                  # Hero, About, Experience, Projects, Capabilities, R&D, Education, Contact
├── css/style.css               # Design tokens (light + dark), layout, components, case-study template
├── js/script.js                # Mobile nav, active-section highlight, footer year, scroll reveal
├── projects/<slug>/index.html  # One case study per folder (clean URLs on GitHub Pages)
├── sitemap.xml
└── sertifikat_*.pdf            # Dicoding certificates (verifiable at dicoding.com/certificates/<ID>)
```

Case studies: `assetpilot-ai`, `automated-infrastructure-reporting`, `opspilot`, `posko-lrtj-1b`, plus research write-ups `closing-msa-documentation`, `linkedin-organic-growth-playbook`, `crdl`.

## Editing

- Colours, spacing and fonts are CSS custom properties at the top of `css/style.css`; dark mode overrides them in one `prefers-color-scheme` block.
- Each case study follows the same sections: Problem, Objectives, My contribution, Architecture, Technologies, Implementation, Results & limitations, Links. Copy an existing page to add a new one, then add it to `index.html` and `sitemap.xml`.
- Architecture diagrams are `<ol class="flow">` lists, so they stay readable on mobile and by screen readers.

## Run locally

```bash
python -m http.server 8000
```

Open <http://localhost:8000>. Folder links such as `projects/opspilot/` need a server; opening the file directly will not resolve them.

## Deploy (GitHub Pages)

The site deploys from the `main` branch root. Push to `main` and Pages republishes within a few minutes (Settings → Pages → Deploy from a branch → `main` / `(root)`).

`cv-drafts/` is git-ignored: it holds the private CV (with phone number) and working notes, and must not be published.
