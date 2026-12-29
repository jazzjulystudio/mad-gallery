# Sources & Licenses — National Parks Checklist

**Short answer: yes, everything here is free to use publicly and commercially**, with one caveat about the map tile server at high traffic (see section 3). Details below, component by component.

## 0. Every external domain this page contacts

This is the complete list — verified directly against the live code, not just described from memory:

| Domain | What it provides | Covered in section |
|---|---|---|
| `cdnjs.cloudflare.com` | Leaflet map library (JS + CSS) | 1 |
| `fonts.googleapis.com` | Font stylesheet (Fraunces, Public Sans) | 1 |
| `fonts.gstatic.com` | The actual font files themselves — contacted automatically by the browser when it loads the stylesheet above; doesn't appear as a direct link in the code, but is a real request your visitors' browsers make | 1 |
| `services1.arcgis.com` | U.S. park boundary shapes (NPS) | 2 |
| `proxyinternet.nrcan-rncan.gc.ca` | Canadian park boundary shapes (Natural Resources Canada) | 2 |
| `tile.openstreetmap.org` | The map imagery itself | 3 |
| `www.openstreetmap.org` | Just the attribution link shown under the map — not a data source | 3 |

Nothing else — no analytics, no tracking pixels, no ad networks, no fonts or scripts from anywhere not listed above.

## 1. Code libraries

| Component | License | Public/commercial use? |
|---|---|---|
| **Leaflet.js** (map engine) | BSD 2-Clause | ✅ Yes — permissive, just keep the license notice in the source file. |
| **Fraunces** (headline typeface, via Google Fonts) | SIL Open Font License 1.1 | ✅ Yes — free for personal and commercial use, no attribution required. |
| **Public Sans** (body/UI typeface, via Google Fonts) | SIL Open Font License 1.1 | ✅ Yes — this is the U.S. government's own open-source typeface. |
| **cdnjs / Google Fonts** (delivery networks hosting the above) | N/A — just delivery | ✅ No separate license; license is whatever the hosted library uses (above). |

No account, API key, backend server, or database is required to run this site — it's a single static HTML file. There is currently no sign-in feature and no user data collected or stored on any server; each visitor's checked-off parks live only in their browser's address bar (see the "How to Use" info button in the app for details).

## 2. Park boundary shapes (the polygons on the map)

| Source | Country | License | Public/commercial use? |
|---|---|---|---|
| NPS Land Resources Division — Boundary and Tract Data Service (ArcGIS, official) | USA | U.S. federal government work — public domain (17 U.S.C. § 105) | ✅ Yes, no restriction. |
| Natural Resources Canada — CLSS Administrative Boundaries service, "National Parks and National Park Reserves of Canada Legislative Boundaries" layer (official) | Canada | Government of Canada open data — [Open Government Licence – Canada](https://open.canada.ca/en/open-government-licence-canada) | ✅ Yes — the licence explicitly permits commercial use, with attribution. |

Both are fetched live in the visitor's browser each time the page loads (not bundled into the file), so boundary shapes stay current with the source agencies automatically.

**Reliability note:** the U.S. service is hosted on ArcGIS Online, which reliably allows browser requests from other sites. The Canadian service is hosted directly by Natural Resources Canada, which is less consistently configured for that — if it's ever unreachable, Canadian parks automatically fall back to a labeled point marker instead of a full boundary shape. This is a graceful fallback, not a broken page.

## 3. Map tiles — the one thing to watch at scale

The map uses the free **OpenStreetMap standard tile server** (`tile.openstreetmap.org`).

- **Map data license:** OpenStreetMap data is released under the **Open Database License (ODbL)** — usable, including commercially, as long as "© OpenStreetMap contributors" attribution is kept (already included in this app's map).
- **The tile server itself has its own usage policy**, separate from the data license. It's run on donated resources for light/demonstration use. Its [Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/) says **heavy or commercial-scale use is not permitted without prior permission**, and high-traffic sites can be throttled or blocked without warning.

**What this means practically:**
- ✅ Fine as-is: personal projects, sharing with friends/family, a moderate-traffic public page.
- ⚠️ Not fine as-is: a high-traffic commercial product with heavy sustained usage.

If this ever gets serious commercial traffic, swap the tile URL for a paid/free-tier provider instead (one-line change in the code, the `L.tileLayer(...)` call): [MapTiler](https://www.maptiler.com/), [Stadia Maps](https://stadiamaps.com/), [Mapbox](https://www.mapbox.com/), or [Jawg Maps](https://www.jawg.io/).

## 4. National park visitation & location data

### USA (64 parks)
- **Source:** National Park Service (NPS) 2025 visitor statistics and Annual Park Ranking Report (nps.gov), cross-referenced with reporting from Outside, Newsweek, GearJunkie, and Recreation Management in early-to-mid 2026.
- **License:** U.S. federal government work — **public domain** (17 U.S.C. § 105). ✅ Usable for any purpose, including commercial, without permission or attribution (crediting NPS is good practice, not a requirement).
- **Precision note:** rankings #1–10 come directly from NPS's official 2025 report. Rankings #11–63 are ordered using general, well-established recent visitation patterns, since no single source ranks all 63 precisely for 2025.
- **Chiricahua (added December 29, 2026):** became the 64th national park on October 20, 2026 (doi.gov). Placed just below Dry Tortugas, based on 70,407 visits in 2025 while it was still a national monument (Arizona Office of Tourism, from NPS data). Its map outline comes from the same NPS boundary service, looked up by unit code CHIR.

### Canada (37 parks — full national parks only, no reserves)
- **Source:** Parks Canada's published list of national parks (parks.canada.ca), cross-referenced with general visitation reporting. Only the 37 parks with full "National Park" status are included — the 11 national park reserves (a distinct legal designation pending Indigenous land claim settlements) and Rouge National Urban Park are excluded.
- **License:** Government of Canada data is generally published under the [Open Government Licence – Canada](https://open.canada.ca/en/open-government-licence-canada). ✅ Usable for any purpose, including commercial, with attribution.
- **Precision note:** Canada doesn't publish one unified "most visited" ranking, so Canadian parks are interleaved into the combined list using well-known relative popularity (Banff and Jasper genuinely rank among the continent's most-visited parks; remote northern parks see very little traffic and sit near the bottom). Treat exact order past the top few as an informed approximation, same caveat as the US list.

Park coordinates for both countries are approximate (visitor-center/centroid level), used only as a map-centering fallback — not for the boundary shapes themselves, which come from the official sources above.

## 5. Bottom line

| Can I... | Answer |
|---|---|
| Share this site publicly? | ✅ Yes |
| Use it for a commercial product? | ✅ Yes |
| Modify the code and redistribute it? | ✅ Yes (respecting the individual library licenses above, all of which allow this) |
| Run it at high/heavy commercial traffic without any changes? | ⚠️ Swap the map tile provider first (see section 3) — everything else scales fine as-is |

Nothing in this project requires a license fee, an account, or written permission from anyone to publish and share.
