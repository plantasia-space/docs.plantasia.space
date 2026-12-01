# Where the docs are deployed

Two sites from this repo, both DigitalOcean App Platform static sites, built by DO from GitHub on
every push. Specs: `.do/dev.yaml` and `.do/prod.yaml`, applied with `.do/apply.sh dev|prod`. PLA-775.

| Branch | Site | DO app | Build command | Paired with |
| --- | --- | --- | --- | --- |
| `dev` | xplorer-docs.plantasia.space | `xplorer-docs-dev` | `DOCS_SITE=dev npm run build` | dev-root.plantasia.space, dev-events.plantasia.space |
| `main` | docs.plantasia.space | `ps-docs` | `npm run build` | plantasia.space, events.plantasia.space |

`DOCS_SITE=dev` is what makes a build the dev site (`docusaurus.config.ts`: its `url`, `rootBase`,
`eventsBase`, and `noIndex`, which puts a robots noindex meta tag on every page).

The dev site is open, like the public docs: dev-root's Orchidea links to it, and mycelium reads its
`/_raw/docs/` pages server-side.

Not to confuse with **dev-docs.plantasia.space**, the internal dashboard (another repo).

History: until 23 Nov 2026 the dev docs were built on the dev droplet (GitHub Action → be-deploy →
`deploy/dev-site.sh`, served by nginx). That path is retired.

After that, for a few days in late Nov 2026, both sites ran on Cloudflare Workers (PLA-747). That path
is retired too (PLA-779).
