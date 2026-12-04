# Spain Works

Landing page for https://spainworks.app, hosted on GitHub Pages.

Static site: `index.html` (ES/EN), `CNAME`. Content from the Spain Works investor deck (Nov 2026).

## Investors (`/investors`)

`investors/index.html` is the investor page (ES/EN): opportunity, model, 2027 validation plan, the €500k pre-seed round and the team, using only figures from the investor deck with sources. The deck itself isn't public; the form emails deck and call requests to opin.global@gmail.com (FormSubmit). Linked from the landing page nav as "Inversores / Investors".

## App (`/app`)

`app/index.html` is the Spain Works app at https://spainworks.app/app/. Single static file, no build step, EN/ES (shares the `sw-lang` setting with the landing page). No sample data and no admin screens.

- **Team planner** (`#/plan/1` → `#/plan/2`): a U.S. business picks time zone, days, hours, channels, type of work, agents on shift and Spanish variant, and sees the team's shift in Spain and the monthly price live.
- **Proposal** (`#/p/<code>`): a written proposal with a price breakdown and founding partner terms. The whole plan is encoded in the URL, so the link can be shared, and "Save as PDF" uses the browser's print dialog.
- **Reserve a founding spot** (`#/reserve`): sends the proposal and contact details by email.
- **Work with us** (`#/work`): talent application for anyone in Spain (Alicante will be the home base and will get hiring priority), with a six-question English check whose score is shown to the applicant and included in the email.

Pricing: $30 per agent-hour; month = hours × days × 4.33 weeks. Hours after 22:00 in Spain are flagged because Spanish law requires a night-work premium, which is quoted separately rather than estimated. The U.S. in-house comparison is shown as a range at $45–65/h fully loaded (published outsourcing-industry ranges). Rule: no invented numbers anywhere; every figure is an input, a stated term or a sourced range.

Forms post to [FormSubmit](https://formsubmit.co) (free, no account), which emails each submission to opin.global@gmail.com. The first submission triggers a one-time activation email to that inbox; nothing is delivered until its "Activate" link is clicked. If sending fails, the visitor's email app opens with everything filled in. The planner draft is kept in the visitor's browser (`localStorage` key `sw-plan`) only for convenience.
