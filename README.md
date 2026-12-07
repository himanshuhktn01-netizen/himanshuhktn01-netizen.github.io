# Goblin Slayer and Smart Desk Lamp Project Hub

This repository contains a static website presenting two projects: the Goblin Slayer
2D action-survival game and the Smart Desk Lamp Production Line simulation.

## Goblin Slayer

Goblin Slayer is a Python/Pygame game about defending a village through waves of
Goblins and Bosses. The website includes the game introduction, gameplay features,
screenshots, controls, technical overview, and an archive of source versions.

- Website page: `index.html`
- Game overview: `generic.html`
- Project details: `elements.html`
- Source repository: [Goblin Slayer on GitHub](https://github.com/himanshuhktn01-netizen/Goblin-Slayer__Pygame)
- Play the currently hosted game: [PLAY NOW](https://thriving-crisp-74a46a.netlify.app)

The Version 1, Version 2, and Version 3 archives are source-code downloads only;
they are not browser-playable releases. Their documented differences are:

- **Version 1:** Goblin and Boss speeds are multiplied by 2; white screen background.
- **Version 2:** Normal Goblin and Boss speeds; blue screen background `(0, 0, 255)`.
- **Version 3:** Normal enemy speeds, white screen background, and menu title
  `Welcome to Goblin Slayer!-2026`.

The project also has a separate `browser_version/` directory with its own build and
verification notes. It is distinct from the Version 1-3 source archives and from the
hosted game linked above.

## Smart Desk Lamp Production Line

The production-line page presents a deterministic Python simulation of a seven-machine
lamp production line, along with four separate source-branch snapshots. The supplied
branches are documented independently; they are not described as one merged application.

- Website page: `production-line.html`
- Source repository: [Smart Desk Lamp Production Line on GitHub](https://github.com/himanshuhktn01-netizen/Smart-Desk-Lamp-production-line-)
- **MAIN:** Parallel component production, assembly, testing, packaging, inventory,
  quality decisions, and production history.
- **MES:** Customer orders, work orders, scheduling, product genealogy, and reporting.
- **E10:** Read-only production telemetry with durable delivery to InfluxDB and
  Grafana dashboards and alerts. It does not control production.
- **CMMS:** Preventive and corrective maintenance workflows, with maintenance data
  stored separately.

The four original branch ZIPs are in `downloads/`:

- `smart-desk-lamp-main.zip`
- `smart-desk-lamp-mes.zip`
- `smart-desk-lamp-e10.zip`
- `smart-desk-lamp-cmms.zip`

The eight supplied Grafana screenshots are in `images/production-line/` and are
displayed in the page gallery.

## Website structure

- `index.html`, `generic.html`, and `elements.html` contain the Goblin Slayer pages.
- `production-line.html` contains the Smart Desk Lamp project hub.
- `assets/css/main.css` and `assets/js/menu.js` provide shared website styling and
  product navigation.
- `assets/css/production-line.css` styles the Production Line page with its
  industrial dark and teal palette.
- `downloads/` contains the source ZIP downloads.
- `images/production-line/` contains the Production Line gallery images.

## Run locally

The site is static HTML, CSS, JavaScript, and image content; no dependency install or
build step is needed to preview the website. From the repository root, serve the files
with Python's local static server:

```text
python -m http.server 8000
```

Then open `http://localhost:8000/`.

## Credits

The website is based on the **Solid State** template by HTML5 UP
([html5up.net](https://html5up.net)), distributed under the
[CCA 3.0 license](https://html5up.net/license). The template credits include
Unsplash demo imagery, Font Awesome, jQuery, Scrollex, and Responsive Tools.
