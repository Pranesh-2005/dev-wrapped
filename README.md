<div align="center">

# My 2026 Wrapped

**Spotify Wrapped, but for my developer year. In 3D.**
GitHub · Vercel · Hugging Face · PyPI · Cloudflare

[**▶ See my 2026 Wrapped**](https://pranesh2026-wrapped.vercel.app/) &nbsp;·&nbsp; [**Make yours ↓**](#make-yours)

[![Use this template](https://img.shields.io/badge/Use%20this%20template-2ea44f?style=for-the-badge&logo=github)](https://github.com/Pranesh-2005/dev-wrapped/generate) [![Fork](https://img.shields.io/badge/Fork-24292f?style=for-the-badge&logo=github)](https://github.com/Pranesh-2005/dev-wrapped/fork) [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Pranesh-2005/dev-wrapped)

![My 2026 Wrapped preview](docs/preview.jpg)

</div>

This is my 2026 developer year: 19.1M requests served, a 281-day streak, 270 deploys and 7 new PyPI packages. **Fork it or use it as a template and it becomes yours in about 2 minutes.**

Your GitHub contribution calendar becomes a 3D city: one tower per day, grown from the ground up. Scroll and the camera flies around it while the story tells you your year, and ends with your persona as a collectible card you can flip and share.

## Features

- **3D contribution city.** One instanced mesh, one draw call, hover any tower to see its day.
- **Requests served.** Total traffic across every Vercel account and team, Cloudflare Workers and any manual source, with a monthly chart.
- **Top projects.** Ranked by requests, merged across accounts, with live links and platform badges.
- **Multi-account.** Several Vercel tokens, several Hugging Face users, teams discovered automatically.
- **Chapters** for GitHub, Vercel, Hugging Face, PyPI and Cloudflare. Every provider is optional.
- **Smooth everywhere.** Odometer counters, 3D trading card, cursor spotlight, ribbon of your projects, capped pixel ratio, shadows only on larger screens, `prefers-reduced-motion` respected.
- **Zero build.** Three files and one CDN import (Three.js). Your data stays yours: a script you run writes `data.json`, no server, no tracking.

## Make yours

1. **Fork** this repo, then open its **Actions** tab and enable workflows (forks start with them off).
2. **Import it on [Vercel](https://vercel.com/new)** (or click the button above). No build step, no settings: it is a static site.
3. **Settings → Secrets and variables → Actions**, add what you have:

   | Name | Kind | What |
   |---|---|---|
   | `GH_PAT` | secret | optional; a classic token with `read:user` adds private contribution counts |
   | `VERCEL_TOKEN` | secret | [vercel.com/account/tokens](https://vercel.com/account/tokens); comma-separate several tokens to cover multiple accounts. Teams are discovered automatically |
   | `VERCEL_TEAM_ID` | variable | optional, `team_…` (comma-separated); only to restrict which teams are read |
   | `HF_USER` | variable | your Hugging Face username (comma-separate several) |
   | `HF_TOKEN` | secret | optional, for private repos |
   | `CLOUDFLARE_API_TOKEN` | secret | read-only token: Workers Scripts, Pages, R2, D1, Workers KV, Zone, Account Analytics |
   | `PYPI_USER` | variable | your PyPI username, exactly as shown on pypi.org |
   | `PYPI_PACKAGES` | variable | optional comma list of package names (added to the packages found for `PYPI_USER`) |
   | `GITHUB_USER` | variable | optional, defaults to the repo owner; the data is tagged with it |
   | `EXCLUDE_REPOS` | variable | optional comma list of repos to hide from top repos (`name` or `owner/name`) |
   | `EXCLUDE_LANGS` | variable | optional comma list of languages to drop from the mix (percentages are recomputed) |
   | `YEAR` | variable | optional. Defaults to the current year; in January it finishes the previous year |

   The refresh Action only runs when **both** `VERCEL_TOKEN` and `CLOUDFLARE_API_TOKEN` are set; otherwise it skips and never touches `data.json`. Within a run, a provider that has no config or fails keeps its previous values (same year and owner only).

4. **Actions → Refresh my Wrapped data → Run workflow.** It fetches your stats, commits `data.json`, and Vercel redeploys from the push. It is manual by default, so your wrapped stays a static snapshot; to auto-refresh weekly, uncomment the `schedule` block in `.github/workflows/wrapped.yml`. A provider that fails or isn't configured keeps its previous values instead of wiping them (to drop a chapter on purpose, delete its key from `data.json`). The first refresh replaces the data that ships with this repo: previous values are only reused when `data.json` has the same year and `owner` as you. Also replace `extra.json` and `docs/preview.jpg` with your own (or delete them), and swap the `og:image`, `twitter:image` and `og:url` in `index.html` for your absolute deployed URL.

## Run locally

```bash
cp .env.example .env        # fill in what you have
node scripts/fetch.mjs      # Node 18+, no npm install; writes data.json
npx serve .                 # or: python -m http.server
```

With the GitHub CLI logged in, `node scripts/fetch.mjs` needs no config at all.
Preview every chapter with sample data: `/?data=examples/demo.json`.

## Extra sources (`extra.json`)

`extra.json` is ignored when its `owner` differs from yours (a plain array or `{ "requests": [...] }` also works). Traffic the APIs can't see (a self-hosted analytics export, an estimate) goes in an optional `extra.json` next to `data.json`. It is copied into the data and counted in "Requests served" and "Top projects":

```json
{ "owner": "your-github-login", "items": [
  { "name": "my-space", "platform": "huggingface", "url": "https://huggingface.co/spaces/me/my-space",
    "requests": 181400, "estimated": true, "users": 5448, "usersLabel": "students", "note": "from my own analytics, extrapolated" }
] }
```

`platform` is `vercel`, `huggingface` or `cloudflare` (anything else shows as a plain badge). `estimated` adds an "est." marker; `users` + `usersLabel` ("students", default "users") show as a sub-line. Entries whose name matches a Vercel project are ignored so nothing is counted twice.

## Controls

Scroll, swipe, `↑` `↓` / `j` `k` / `Space`, or tap the progress bar. Hover the city on the contributions chapter to see any day.

## Add a provider

1. Add an `async function` to `scripts/fetch.mjs` that returns a plain object (or `undefined` to skip), and put it in the `Promise.all` at the bottom.
2. Add a slide for it in `build()` in `app.js`: `add(id, name, accentColor, cameraPose, html)`.

The camera pose (`el`, `r`, `op`, `ty`) is where the camera sits around the city on that slide; the azimuth is spread evenly across slides and the scene interpolates between neighbours as you scroll.

## Credits

Brand logos are from [Simple Icons](https://simpleicons.org) (CC0 1.0). The logos are trademarks of their respective owners and are used only to identify the services.

## License

MIT
