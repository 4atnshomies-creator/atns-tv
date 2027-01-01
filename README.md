# ATN's TV

ATN's TV is an all-in-one media hub application with Plex, Jellyfin integration, Spotify integration, live TV tuner integration and more.

ATN's TV is not affiliated with Plex, Jellyfin, Emby, Seerr or any streaming service or channel owner; all trademarks belong to their owners.

Users are responsible for any sources they add themselves, including their own M3U playlists.

**Current version: v1.0** — the first official, non-beta release.


![Live TV guide](screenshots/tv-guide.png)

![Movies](screenshots/movies.png)

![Settings](screenshots/settings.png)


## What's in the app (v1.0)

- **Live TV** from the built-in **Public Tuners** and **Publicly Available Services** channel lists (public domain / publicly available sources), plus your own M3U playlists.
- **Favorites** — favorite a channel in any tuner and it stays in one Favorites list, directly under TV on the rail (this replaces the old "Saved").
- **Movies & Shows that mirror your servers** — Plex, Jellyfin and Emby each show their own sections in their own order, with a per-server **Recently Watched** row at the very top.
- **YouTube "Fix picture"** — if a video plays sound with a black picture, one tap steps the quality up until the picture comes back.
- **Music** — Spotify, Apple Music, Pandora and SoundCloud, opening in their mobile view.
- **Recordings (Experimental)** — recording isn't built in; it schedules through a signed-in Jellyfin or Emby DVR, and the app explains a refused recording in plain words.
- **Shield** — the built-in Browser's ad/tracker shield never blocks a top-level page.
- **Log out buttons** for all six accounts (Plex, Jellyfin, Emby, Seerr, Kavita, Audiobookshelf) in Settings → Logins/Servers.
- **14 themes**, including Blood Web, plus a What's New screen after updates.
- **Requests** through your own Seerr/Overseerr server, and a Downloads section.

ATN's TV is a player only — it hosts no content. The built-in channel lists use publicly available / public domain sources; anything you add yourself is your own responsibility. ATN's TV is MIT-licensed; it uses libVLC under the LGPL as its backup player.

## Download

**Fire TV / Android TV:** install with the **Downloader** app — enter this code:

## 2029371

That code opens the ATN's TV download page — tap the download button there and the install starts. The page shows the file name, version, size and SHA-256 before anything downloads.

**Android phone / tablet:** open https://4atnshomies-creator.github.io/atns-tv/get.html in your browser and tap the download button there, then open the downloaded file and tap **Install** — Android will ask you to allow installs from your browser the first time.

Latest release: https://github.com/4atnshomies-creator/atns-tv/releases/latest


## Support

If ATN's TV is useful to you, you can support its development here: https://ko-fi.com/4atnshomies

## Adding your own playlist (M3U)

ATN's TV comes with two built-in channel sources — **Public Tuners** (iptv-org US channels, the default) and **Publicly Available Services** (Samsung TV Plus, Xumo, Roku and Plex Free). You can also add your own M3U playlist:

1. Open **Settings → Logins/Servers** and scroll to **M3U Profiles**.
2. Choose **Add M3U profile**.
3. Give it a **Profile name** and paste your playlist address into **M3U URL** (`https://…/playlist.m3u`).
4. Optional: add an **EPG / XMLTV URL** so the TV guide can show programme information for your channels.
5. Tap **Save profile** — a new profile becomes the active one automatically, and the TV guide loads from the active profile.

You can keep several profiles and switch any time with **Use this profile**, and edit or delete your own profiles (the built-ins can't be changed). Only add playlists you have the right to use.

## Using a VPN / proxy

ATN's TV has a built-in proxy for the app itself, so if your provider offers a SOCKS5 or HTTP proxy you can route the app through it:

1. Open **Settings → VPN/Proxy**.
2. Tap the proxy button to choose **Proxy: HTTP** or **Proxy: SOCKS5**.
3. Enter the proxy **host** and **port**, plus the username and password if your provider gave you one (the password is encrypted on your device).
4. If you also use Plex, Jellyfin or Emby on your home network, leave **Bypass local/LAN addresses: On** so your own servers connect directly.
5. Tap **Save**.

The proxy covers ATN's TV only — it is not a full VPN, and other apps are unaffected. For a full-device VPN tunnel, install your VPN provider's own app on the same device and ATN's TV will use it like any other app. (Built-in WireGuard import is planned — see the roadmap in VPN.md.)

## Signing in to Seerr / Overseerr (Requests)

The **Request** section works with your own Seerr or Overseerr server:

1. First sign in to **Plex** in **Settings → Logins/Servers** (Plex & Seerr) — ATN's TV uses your Plex sign-in to log you into Seerr automatically.
2. In the **Seerr / Overseerr** section, enter your server address in **Seerr / Overseerr URL** and tap **Save**.
3. Open **Request** — you'll be signed in.

If the app says your Plex user isn't imported into Seerr yet, open Seerr itself and go to **Settings → Users → Import Plex Users**, then try again. Or paste a **Seerr API key** in Settings (you'll find it in your Seerr server's settings) and the app will use that instead of the Plex sign-in.

Plex, Jellyfin and Emby sign-ins live in the same **Logins/Servers** tab. Everything you enter is stored only on your device — nothing is hardcoded in the app and nothing is sent anywhere else.
