# fadelwidjaya.github.io

Personal portfolio of Muhammad Fadel Widjaya Baslin: rail infrastructure coordination on LRT Jakarta Phase 1B, and the software and automation projects built alongside it.

Live: <https://fadel3215a.github.io/fadelwidjaya.github.io/>

## Stack

Plain HTML, one CSS file and one small JavaScript file. No framework, no package dependencies, no build step. The only external asset is the Inter Tight typeface from Google Fonts (falls back to Helvetica/Arial).

Design direction: dark premium editorial. Near-black canvas, oversized uppercase type, small uppercase labels, hairline separators, no cards, rounded containers or UI gradients. Motion is limited to masked type reveals, image unmasking on scroll, a slow drifting hero visual and a scroll cue, and all of it is disabled under `prefers-reduced-motion`.

```text
/
├── index.html                  # Hero, About, Experience, Work, Capabilities, R&D, Education, Contact
├── css/style.css               # Design system: tokens, header, hero, editorial sections, case studies, motion
├── js/script.js                # Active-section highlight, header state, hero parallax, scroll reveal
├── assets/images/projects/      # Live-app screenshots (assetpilot/, opspilot/), 1440×1000 @2x, captured 7 Dec 2026
├── projects/<slug>/index.html  # One case study per folder (clean URLs on GitHub Pages)
├── sitemap.xml
└── sertifikat_*.pdf            # Dicoding certificates (verifiable at dicoding.com/certificates/<ID>)
```

Case studies: `assetpilot-ai`, `automated-infrastructure-reporting`, `opspilot`, `posko-lrtj-1b`, plus research write-ups `closing-msa-documentation`, `linkedin-organic-growth-playbook`, `crdl`.

## Editing

- Colours, type scale, spacing and easing are CSS custom properties at the top of `css/style.css`. `--inset` is the content column; `--edge` is the page margin.
- Add `class="reveal"` to text blocks and `class="reveal-media"` to figures to animate them on scroll.
- Projects without public screenshots use a typographic `.schematic`; only add an image when it is a real capture of the project.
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
