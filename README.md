# Spain Works

Landing page for https://spainworks.app, hosted on GitHub Pages.

Static site: `index.html` (ES/EN), `CNAME`. Content from the Spain Works investor deck (Nov 2026).

## Platform (`/app`)

`app/index.html` is the Spain Works platform MVP at https://spainworks.app/app/. Single static file, no build step, ES/EN (shares the `sw-lang` setting with the landing page).

- **Empresas / Businesses** (`#/empresas`): U.S. companies configure Spanish-language support (services, channels, hours, agents), see a live monthly estimate and request a pilot, then follow its status and assigned team.
- **Talento / Talent** (`#/talento`): candidates in the Alicante area apply and follow their status (received → interview → training → ready → hired).
- **Operaciones / Operations** (`#/operaciones`): pipeline of businesses and talent, matching with a fit score, KPIs from the deck (jobs created, 90-day retention, training hours, MRR, contribution margin, CSAT) and the 30/60/90-day validation milestones. Pricing and cost assumptions are editable under "Supuestos / Assumptions", which also has a reset button.

Data is seeded with sample records and stored in the browser's `localStorage` (key `sw-app-v2`); there is no backend yet. Swapping the `load`/`save` functions for Supabase or Firebase would make it multi-user.
