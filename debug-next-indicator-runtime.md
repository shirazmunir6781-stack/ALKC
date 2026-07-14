# Debug Session: next-indicator-runtime [OPEN]

## Symptom
- App is not running correctly.
- A visible `N` appears in the lower-left corner.

## Hypotheses
1. The browser is pointed at a `next dev` server and the `N` is the Next.js dev indicator.
2. Multiple servers are running and the browser is hitting a different process than the one being updated.
3. The production server is fine, but the active browser URL is stale or on the wrong port.
4. The `N` is injected by a browser extension or overlay unrelated to the site build.
5. The runtime issue is separate from the `N` and is caused by browser/runtime warnings on the active page.

## Evidence Log
- Verified only port `3002` is listening among common Next.js app ports.
- Verified listening process command line is `next start --hostname 0.0.0.0 --port 3002`.
- Verified `http://127.0.0.1:3002` responds with HTTP `200`.
- No evidence of a `next dev` process for the app in the current runtime.
- Searched the served static bundles for `dev-tools-indicator`, `build-indicator`, `nextjs-portal`, `react-dev-overlay`, `__next_dev`, and `__next-dev`; no matches were found.
- Therefore, the visible `N` is not explained by the current production client bundle on port `3002`.

## Status
- Awaiting user verification of the exact URL/view showing the `N`.
