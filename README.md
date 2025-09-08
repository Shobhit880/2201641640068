# URL Shortener (MUI + Next.js)

 runs with Material UI, Next.js App Router, and a reusable logging wrapper on http://localhost:3000.

 ## Configuration
 1) Node 18+ is necessary.
 2) `npm install`
 3) Make `.env.local` (see example).
 4) Open http://localhost:3000 with `npm run dev`.

 ## Tech: Next.js App Router (app/) for layouts and routing
 - AppRouterCacheProvider for Emotion cache - Material UI with ThemeProvider + CssBaseline - Client-side storage (localStorage) for analytics and mappings
 Posting to the protected Logs API using the reusable Log() function

 ## Pages - `/` generate up to five short URLs with custom shortcode and optional validity - `/[code]` redirect handler with click recording - `/stats`  a list of brief URLs that include click analytics

 ## Notes - No console logs; all events are passed through Log() - If no shortcode is supplied, the default validity is 30 minutes - Shortcodes must be unique, consisting of 3–16 characters, [a-z0-9]