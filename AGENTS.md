# 2027 Spring Trip PWA

Zero-build offline family travel PWA (`index.html`, `style.css`, `app.js`, `sw.js`, `data/*.js`). CSS custom properties in `style.css` (`:root` + `html[data-theme="dark"]`) are the single design source of truth.

## Verification (CI-Enforced)

- **Hard gate** (enforced by `.github/workflows/verify.yml`): `python3 scripts/verify_pwa.py .`
- **Pre-review heuristic scan**: `python3 scripts/verify_pwa.py . --audit`
- Canonical verifier lives in `trip-skills/trip-pwa/scripts/verify_pwa.py` — keep both copies synced when updating checks.

## Where Things Live

- `data/trip-data.js`: `DAYS`, `BOOKINGS`, `TIMETABLES`, `QUICK_SCHEDULES`, `HOTELS`, `TAXI_SPOTS`, `PACKING`. Any new `【Place】`, `d.meals` shop, leading emoji, or inline alert symbol requires matching coverage in `data/places.js` / `app.js`.
- `data/places.js`: `PLACE_INFO` (`{q, ja, ro}`) dictionary; must resolve 100% of `DAYS` places (outside `NON_PLACE_RE`) and split `d.meals` shops.
- `data/maps-data.js` & `assets/maps/*.webp`: Curated map manifest and WebP bundles (`verify_pwa.py` validates every asset).
- `app.js`: Single-bundle state & renderers — `UI_ICONS` (`100–160`), modal stack + `popstate` (`190–265`), `LEAD`/`parseItem`/`lookupPlaceInfo`/`splitMealPlaces` (`385–505`), router `go`/`selectDay` (`690–760`, `1620–1660`), view renderers (`renderDay`, `renderBookings`, `renderTimetables`, `renderFood`, `renderMaps`, `renderPhraseHub`, `renderHotels`, `renderChecks`, `renderInfo`, `renderExp`).
- `sw.js`: Dual-layer cache (`kanto-trip-2027-vN` network-first app shell; `*-maps-v1` cache-first maps).

## Non-Obvious Invariants

- **Version sync**: `APP_CONFIG.version` in `app.js` must equal `CACHE_NAME` suffix in `sw.js` on every bump. Keep `*-maps-v1` separate unless map WebPs change.
- **Font tiers (4 levels)**: `15 / 17 / 20 / 24px` (`data-fs-level="0..3"`); `24px` is the upper mobile ceiling at `390x844` (do not re-add `28px`). Day chip inner elements are `.daychip .dn` and `.daychip .dd`.
- **Overlay dark mode**: Any floating UI (`.toast`, `.sw-update-bar`, `.font-popover`, `.modal-card`) using non-token colors must include `[data-theme="dark"]` rules in `style.css`.
- **Modals & dialogs**: Use in-app `openConfirmDialog` / `openChoiceDialog` (`dialogModal`); never use native `alert`/`confirm`/`prompt`.
