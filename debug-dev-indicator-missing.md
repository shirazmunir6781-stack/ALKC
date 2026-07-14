# Debug Session: dev-indicator-missing [OPEN]

## Symptom
- The Next.js `N` indicator is not visible on the dev server at port `3001`.

## Hypotheses
1. The dev server on `3001` is running, but Next.js 16 no longer shows the `N` indicator by default in this setup.
2. The project has a Next.js config that disables dev indicators.
3. The browser session on `3001` is not loading the dev client runtime.
4. The dev indicator is being suppressed by a browser setting or extension rather than the app.
5. The app is correctly running in dev mode, and the missing `N` is not an error.

## Evidence Log
- Verified `3001` is running `next dev`.
- Verified Next.js dev runtime markers are present in the HTML on `3001`.
- Verified `next.config.ts` had no existing `devIndicators` config.
- Browser inspection on `3001` found a mounted `nextjs-portal`, but no visible indicator badge was rendered.
- Added explicit `devIndicators.position = "bottom-left"` to `next.config.ts`.
- Dev server log showed: `Blocked cross-origin request to Next.js dev resource /_next/webpack-hmr from "10.172.54.133"`.
- Added `allowedDevOrigins` for the current LAN origins in `next.config.ts`.
- Performed a clean restart of the dev server on `3001`.
- Verified `http://127.0.0.1:3001` returns HTTP `200` after restart with the updated config.

## Status
- Awaiting user verification after allowing the LAN dev origin and restarting the dev server.
