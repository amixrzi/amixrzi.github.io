# amixrzi.github.io

Personal portfolio of **Amirhossein Rezaee**, live at https://amixrzi.github.io/.

A static single-page site built with React, TypeScript, Vite and Tailwind CSS. It has no backend, no paid services and needs no secrets. GitHub data is read in the visitor's browser from the public REST API.

## Stack

| Concern | Choice |
| --- | --- |
| UI | React 19, TypeScript (strict) |
| Build | Vite |
| Styling | Tailwind CSS v4, design tokens in `src/styles/index.css` |
| Motion | Motion (`LazyMotion` + `domAnimation`), reduced-motion respected |
| Icons | lucide-react (plus one inline GitHub mark) |
| Fonts | Instrument Serif, Geist, Geist Mono, self-hosted via Fontsource |

## Structure

```
src/
  config/        All personal data: site.ts, skills.ts, projects.ts, learning.ts
  lib/           github.ts (API client, cache, errors), projects.ts (merge logic)
  hooks/         useAsync, useActiveSection
  components/
    layout/      Nav, Footer
    sections/    Hero, About, Skills, Projects, GithubStats, Journey, Education, Contact
    ui/          Section, Reveal, Button, Icons
    visuals/     FlowDiagram (hero), Previews (project artwork)
public/          favicon, og-image.png, robots.txt, sitemap.xml
legacy/          The previous single-file site, kept for reference (not deployed)
```

## Commands

```bash
npm install
npm run dev        # local dev server
npm run typecheck  # TypeScript only
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build locally
```

## Deployment

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

`vite.config.ts` uses `base: '/'` because `amixrzi.github.io` is a user site served from the domain root. The site is a single page with `#anchor` navigation, so reloads never 404.

## Updating content

Everything personal lives in `src/config/`:

- `site.ts`: name, headline, links, about text, education. Set `email` or `linkedin` to a verified value and they appear in the contact section and footer; leave them `undefined` and they stay hidden. Add `institution` and `period` to `education` once confirmed.
- `skills.ts`: each skill carries an evidence note and one of three honest levels (hands-on, working knowledge, learning). There are no percentage bars.
- `projects.ts`: curated descriptions keyed by repository name, with a tier (`featured`, `learning`, `other`). A new public repository appears automatically under "Other" using its GitHub description; add an entry to promote it.
- `learning.ts`: the module list for the JavaScript journey.

To add a live demo, set `liveUrl` on a project (or set the repository's homepage on GitHub). Nothing is shown as a demo otherwise.

## How GitHub data is retrieved

`src/lib/github.ts` calls the unauthenticated REST API from the browser:

- `/users/amixrzi` for repositories, followers and following
- `/users/amixrzi/repos` for the project list
- `/repos/amixrzi/<repo>/languages` for the language breakdown (forks excluded)
- `/users/amixrzi/events/public` for recent push activity (GitHub keeps about 90 days; commit counts are no longer included in push events, so only pushes are counted)
- `/repos/amixrzi/JsLearningJourney/commits` for the latest commits

Responses are cached in `sessionStorage` for 10 minutes. Anonymous requests are limited to 60 per hour per IP; on a rate limit the site serves a stale cached copy if it has one, otherwise shows a clear message with a retry button. Unavailable values render as a dash, never as zero. The contribution calendar and private activity are not exposed by the public REST API and are not shown.

## Content policy

Only verifiable facts are published. Skills point to the repository that shows them, the forked `ArayRento` is labelled as a fork, and HodShop's cart is described as front-end only because its README says so.
