# Debug Session: about-hero-stale [OPEN]

## Symptom
- About hero image size appears unchanged in browser.
- Browser is not reflecting recent code changes.
- Browser console shows 10 issues.

## Hypotheses
1. The browser is still hitting an old production build on port `3002`.
2. The About hero image width is capped by a parent layout constraint, so recent grid changes are visually negligible.
3. The console issues are warnings unrelated to the About hero sizing.
4. A stale server process or cached assets are being served instead of the latest build.
5. The browser is pointed at a different URL or process than the updated one.

## Evidence Log
- Verified process was listening on port `3002`.
- `npm run build` succeeded with the current About hero code.
- Confirmed `AboutHeroSection.tsx` still had a large-screen `max-w` cap on the image column.
- Increased image column share, removed the large-screen width cap, and increased desktop image aspect ratio.
- Rebuilt and restarted the production server.
- Verified `http://127.0.0.1:3002/about` returns HTTP `200` after restart.

## Status
- Fresh build deployed; awaiting user verification.
