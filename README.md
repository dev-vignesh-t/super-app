# Super App — Frontend Challenge

A multi-feature React dashboard: registration → entertainment category selection → personalized dashboard (profile, live weather, auto-rotating news, countdown timer, persisted notes) → category-driven movie discovery with a details modal.

## Tech Stack
- React 19 + Vite
- React Router DOM v7
- Zustand (global state)
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Axios

## Setup

```bash
npm install
cp .env.example .env   # then fill in your own free API keys below
npm run dev
```

App runs at `http://localhost:5173`.

## Environment Variables

| Variable | Used by | Get a free key from |
|---|---|---|
| `VITE_WEATHER_API_KEY` | client (browser) | https://openweathermap.org/api |
| `VITE_MOVIE_API_KEY` | client (browser) | https://www.omdbapi.com/apikey.aspx |
| `NEWS_API_KEY` | server (`/api/news` function — **no `VITE_` prefix**) | https://newsapi.org |

> NewsAPI's free plan blocks requests made directly from a browser on any deployed domain (it only works on `localhost`). To work around that without upgrading plans, news requests go through `/api/news`, a Vercel serverless function that calls NewsAPI server-side. That's why this one key has a different name and isn't exposed to the client.

On Vercel: add all three under **Project Settings → Environment Variables**, then redeploy (env var changes don't apply to an already-running deployment).

## Deployment Notes
- **404 on refresh**: fixed via `vercel.json` rewriting all non-`/api` routes to `index.html`, since this is a client-side-routed SPA (React Router) and Vercel doesn't know about `/categories`, `/dashboard`, etc. without it.
- **News widget failing only in production**: see the `NEWS_API_KEY` note above — it's a NewsAPI plan restriction, not a bug in this app.

## Scripts
- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run preview` — preview the production build locally
- `npm run lint` — run oxlint

## Project Structure

```
src/
├── components/  # ProfileWidget, WeatherWidget, NewsWidget, TimerWidget, NotesWidget, MovieCard, MovieModal
├── pages/        # Register, Categories, Dashboard, Movies
├── services/     # weatherApi, newsApi, movieApi (axios wrappers)
├── store/        # useStore.js (zustand)
├── routes/       # AppRoutes.jsx (route guards: can't skip a step)
```

## Approach & Design Decisions

**State management.** All cross-page data (registered user, selected categories, notes) lives in a single Zustand store (`src/store/useStore.js`). This avoids prop-drilling across four routes and keeps each page a thin consumer of shared state rather than its owner — a closer fit than Context API for data that changes frequently (e.g. notes on every keystroke) without unnecessary re-renders of unrelated components.

**Route protection.** `AppRoutes.jsx` wraps `/categories`, `/dashboard`, and `/movies` in guard components (`RequireUser`, `RequireCategories`) that check the store and redirect rather than render. This enforces the intended flow (register → categories → dashboard/movies) even if someone manually types a URL, instead of relying on the UI alone to prevent skipping steps.

**Spec ambiguities and how they were resolved.** The assignment brief, the longer reference document, and the Figma mockup screenshots didn't fully agree with each other. Rather than guess silently, each conflict was resolved explicitly and documented:
- *Framework*: the brief's evaluation criteria mentioned Next.js SSR/SSG, but the reference doc's actual implementation guide is Vite + client-side React Router. Went with Vite, since this is a single-user, client-state-driven flow with no SEO-critical content — SSR would add complexity without benefit here.
- *Category list*: the written spec listed 8 categories, the mockup showed 9 different ones. Followed the mockup, since visual fidelity to Figma is an explicit grading criterion.
- *Consent checkbox*: only visible in the mockup's error state, not mentioned in the text spec. Treated as a 5th required field to match the documented error behavior exactly.

**Error handling.** Every API call (weather, news, movies) is wrapped so a failed request renders a plain-language message in that widget rather than crashing the page or leaving it blank — one widget failing doesn't take down the rest of the dashboard.

**Performance/cleanliness.** The news widget's `setInterval` is cleared on unmount via the `useEffect` cleanup function to avoid a memory leak if the user navigates away mid-rotation. API calls are isolated in `src/services/`, kept separate from UI components, so swapping an API provider later only touches one file.

**Known limitations / next steps.** Colors and spacing are matched from the mockup screenshots rather than pixel-measured from the live Figma file (no Figma access during build) — fine-tuning against the actual Figma inspect panel would be the next pass. The movie list also only refetches when the category list changes, not when the user logs in with a different account in the same session.


- Minimum 3 categories required before reaching the Dashboard (route-guarded — direct URL access redirects back).
- News widget auto-advances every 2s, interval cleared on unmount to avoid leaks.
- Notes persist to localStorage on every keystroke and reload on refresh.
- Registration's consent checkbox is treated as a required field, matching the provided mockup's error state.