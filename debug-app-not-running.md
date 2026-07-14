# Debug Session: app-not-running [OPEN]

## Symptom
- The app is not running.

## Hypotheses
1. A recent image/path change in `AboutHeroSection.tsx` is causing a compile-time import or asset resolution error.
2. The Projects page refactor introduced a component or prop mismatch that breaks the route tree during build.
3. A client component added for the project gallery is pulling in code the current app/router setup cannot compile.
4. The app is serving stale output or a crashed process, and the code is not the immediate cause.
5. A file path or case mismatch in public assets is causing Next.js startup to fail.

## Evidence Log
- `npm run build` completed successfully.
- No process was listening on port `3000` or `3002` before restart.
- Started production server on port `3002`.
- Verified listener on `0.0.0.0:3002`.
- Verified local response from `http://127.0.0.1:3002` with HTTP `200`.
- Verified `10.172.54.133:3002` accepts local TCP connections.
- Verified `192.168.137.1:3002` does not.
- Active Wi-Fi profile is `Public`.
- No inbound allow rule existed for TCP `3002`.
- Added inbound firewall rule `ALKC Next.js 3002`.

## Status
- Running server restored; awaiting user verification.
