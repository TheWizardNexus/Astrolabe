[![Astrolabe — navigate the TWiN ecosystem](assets/astrolabe-readme-header.png)](https://thewizardnexus.github.io/Astrolabe/)

# Astrolabe

<p align="center">
  <strong>The TWiN ecosystem, made understandable and navigable.</strong>
</p>

<p align="center">
  <a href="https://thewizardnexus.github.io/Astrolabe/"><strong>Open the live Astrolabe →</strong></a> ·
  <a href="https://github.com/TheWizardNexus"><strong>Explore The Wizard Nexus</strong></a>
</p>

[![Deploy Astrolabe to GitHub Pages](https://github.com/TheWizardNexus/Astrolabe/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/TheWizardNexus/Astrolabe/actions/workflows/pages.yml)
[![GitHub Pages](https://img.shields.io/badge/site-GitHub%20Pages-339cff)](https://thewizardnexus.github.io/Astrolabe/)
[![Plain HTML, CSS, and JavaScript](https://img.shields.io/badge/stack-HTML%20%2B%20CSS%20%2B%20JavaScript-5dc977)](src/astrolabe.fragment.html)

Astrolabe makes the relationships across TWiN understandable and navigable. The homepage is the primary map: visitors can search, filter, move by section, and inspect the evidence and relationships behind each mapped item. The original full-map presentation remains available separately for comparison while the improved experience is evaluated.

Color carries meaning:

- every map section has a stable ecosystem color;
- connected points brighten when a selection is made;
- green marks current relationships, purple marks origin or foundation, orange marks awarded or submitted funding, and blue marks planned or target relationships;
- the colored left or right edge on a connected point shows whether it feeds the selection or flows from it.

## Repository map

| Path | Purpose |
| --- | --- |
| [`index.html`](index.html) | Canonical readable and interactive Astrolabe map |
| [`map.html`](map.html) | Preserved original full-map presentation |
| [`src/astrolabe.fragment.html`](src/astrolabe.fragment.html) | Reusable map fragment synchronized from `index.html` |
| [`scripts/sync-fragment.mjs`](scripts/sync-fragment.mjs) | Mechanical fragment synchronization and drift check |
| [`assets/astrolabe-readme-header.png`](assets/astrolabe-readme-header.png) | Repository and social-preview banner |
| [`assets/astrolabe-home-hero.png`](assets/astrolabe-home-hero.png) | Visitor-home hero and social-preview image |
| [`.github/workflows/pages.yml`](.github/workflows/pages.yml) | Validated Pages deployment from `main` |

## Evidence discipline

- Current, origin, funding, and planned relationships are visibly distinct.
- Awards and submissions require evidence; preparation and owner direction are not presented as completed work.
- Behavioral-health capabilities are non-diagnostic and human-supported.
- Public-safety capabilities support lawful evidence, due process, accountable investigators, and survivor safety—not automated guilt, punishment, targeting, or vigilante action.

Map structure, public links, and current public-site evidence refreshed August 31, 2026. Other operational claims retain their August 13, 2026 evidence boundary unless a newer public update is identified.
