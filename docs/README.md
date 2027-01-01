# ATN's TV — standalone website (GitHub-hosted copy)

A self-contained copy of the ATN's TV website that can be hosted on
**GitHub Pages** (or any static host) instead of on Atian's home server.
A device downloads the site from GitHub once, caches it, and runs it on
its own. It only checks in with the home website
(`https://atainjonestv.duckdns.org`) for live TV data and to see whether
a newer version of the site exists.

This copy mirrors the ATN's TV app at v1.0 — the app is the source of
truth and the website follows it, never the reverse. It has the same
sections as the app (Home, Search, TV, Favorites, Movies, Shows,
Recordings (Experimental), Request, Music, Browser, Downloads,
Settings) and five of the app's themes (the app itself has 14 presets,
including Blood Web), plus the same PS5/gamepad controller support —
adapted so nothing depends on the home server's Python backend for the
page itself.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole site (markup, styles, app logic) |
| `get.html` | Download landing page (labelled click-to-download for the app APK; nothing auto-downloads) |
| `setup.html` | Device setup page for the app's QR setup flow |
| `general.m3u` / `general-epg.xml.gz` | Built-in backup channel list and guide data |
| `sw.js` | Service worker: precaches this copy's own static assets, scope-relative so it works under any subpath |
| `manifest.json` | Installable-web-app manifest (relative paths) |
| `mpegts.js` | Player for the home server's live TV streams (MPEG-TS) |
| `hls.min.js` | hls.js 1.5.18 — plays the backup channels' HLS streams in browsers without native HLS |
| `circuit-bg.png` | Homepage Circuit theme background |
| `icon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | App icons |

Total size ≈ 2.5 MB. There is **no server-side code** in this bundle
and nothing to build: upload the files as-is.

## How the check-in and updates work

On load, then every 5 minutes (and whenever the device comes back
online), the copy checks in with the home site — for two things only:

1. **Reachability** — a `no-cors` ping of
   `https://atainjonestv.duckdns.org/api/health`. If it answers, the
   home server is up; if not, the copy switches to its server-down
   behaviour (below). The ping can't read any data, and none is stored.
2. **Updates** — the home site's version marker is the cache name in
   its `sw.js`: `atn-tv-shell-vN`. This copy stores the marker it was
   built against (`HOME_SW_MARKER` in `index.html`, currently **6**).
   If the home site's marker is newer, the copy shows an
   “A newer ATN's TV site is available” banner; tapping **Update now**
   makes its service worker pull the newest files **from GitHub** (the
   home server only reports that an update exists — the files always
   come from GitHub) and reloads.

Live TV data and streams, when the home server is reachable, are
fetched live from the home origin (`/api/channels`, `/stream/…`,
`/hls/…`, `/streammp4/…`) — exactly like the home site, just with the
home address written in full.

> **Home-server CORS is done** (completed and verified 2026-12-30):
> the home site sends the `Access-Control-Allow-Origin` headers this
> copy needs for `/sw.js`, `/api/*`, `/stream/*`, `/hls/*` and
> `/streammp4/*`, so the GitHub copy can read the home version marker
> and live TV data. (OmniTuner data was part of the home site only and
> was removed from the website on 2026-12-30; it is not part of this
> bundle.)

## When the home server is down

| Feature | Behaviour |
|---|---|
| Site itself | Loads fully from the device cache — no home server needed |
| Live TV | Switches automatically to **Backup channels**: the same public domain and publicly available TV sources the ATN's TV app ships (Public Tuners + Samsung TV Plus, Xumo, Roku, Plex Free lists from iptv-org), fetched directly from their public hosts and clearly labelled “Backup channels — home server offline”. No guide info for these. When the server returns, Atian's own channels come back automatically |
| Plex | **Works.** Sign-in is the visitor's own plex.tv PIN flow; the token lives only in that browser's localStorage and the server is found through Plex's own remote discovery — the home website is never involved |
| Jellyfin / Emby | **Unavailable** — they live on the home server itself. The site says so instead of spinning (Emby is reached through the same Jellyfin-style sign-in the app uses) |
| Seerr (Request) | Unavailable for the same reason (it also lives at home) |
| OmniTuner channels/guide | Unavailable until the server is back (see above) |

**No caching of personal data:** the service worker caches only this
copy's own static files. Guide data, library data, posters and streams
are never stored — on any device, ever.

## Publishing to GitHub Pages (checklist)

Publishing needs Atian signed in to GitHub in his browser (his account
is `4atnshomies-creator`, Google sign-in — no password exists).

**Same repo as the app: `4atnshomies-creator/atns-tv`, files in a
`docs/` folder** (Atian's decision). The website lives in the same repo
as the TV app, in its own `docs/` folder, and GitHub Pages serves just
that folder. Nothing else in the repo is touched:

- `version.json` at the repo root is **unaffected** — the app's update
  checker reads it through `raw.githubusercontent.com` file URLs, and
  Pages never serves the repo root when its source is set to `/docs`.
- The **Releases (the app's APKs) are unaffected** — releases are
  separate from Pages entirely.
- The live address becomes
  `https://4atnshomies-creator.github.io/atns-tv/`.
- **No code change is needed for the move:** a web origin is scheme +
  host only (`https://4atnshomies-creator.github.io`) — it carries no
  path. The home-server CORS step is scoped to that origin, so it
  works exactly the same whether the site sits at `/atns-tv/` or any
  other path on that host. The bundle's paths were already
  subpath-relative, so the site runs identically under the new
  subpath.

Steps (all in GitHub's web UI):

1. Open the `atns-tv` repo and create the `docs` folder: **Add file →
   Create new file**, and in the file-name box type `docs/.gitkeep` —
   typing the `/` makes GitHub create the `docs` folder as part of the
   path. Put any single line in the file body and **Commit changes**.
   (GitHub can't create an empty folder by itself; this one-line
   placeholder is the standard way in, and it can be deleted once the
   real files are uploaded.)
2. Open the new `docs` folder, then **Add file → Upload files**, and
   drag in every file from this bundle (`index.html`, `sw.js`,
   `manifest.json`, `mpegts.js`, `hls.min.js`, `circuit-bg.png`, the
   five icon files, and this `README.md`). **Commit changes**. Delete
   `docs/.gitkeep` afterwards if you like — leaving it is harmless.
3. In the repo: **Settings → Pages → Build and deployment → Deploy
   from a branch**, branch `main`, folder **`/docs`**. Save.
4. Wait for the Pages build (a minute or two), then open
   `https://4atnshomies-creator.github.io/atns-tv/` — the site should
   load with the Homepage Circuit theme.
5. On each device, visit that address once (or use **Settings → About
   → Install on this device**) so the copy is cached/installed there.
6. Do the home-server CORS step described above when convenient, so
   the copy can use Atian's own channels and read the version marker.
7. PS5 note: the PlayStation browser is bare-bones and may not keep a
   service-worker cache or offer install — the GitHub address still
   loads there as a normal web page whenever it's opened. Whether the
   PS5 holds the cache between sessions is Atian's test to call.

## Republishing after the site changes

1. Re-copy the changed files from the home site into this bundle
   (keeping the standalone adaptations in `index.html`/`sw.js`).
2. In `index.html`, set `HOME_SW_MARKER` to the home `sw.js` cache
   name the copy is built against (`atn-tv-shell-vN` → `N`).
3. In `sw.js`, bump `CACHE` (`atn-tv-gh-vN` → next number) so devices
   drop the old cache.
4. Upload the changed files into the `docs/` folder of the `atns-tv`
   repo (same names, replacing the old copies). Devices pick the new
   copy up on their next visit/update check.

