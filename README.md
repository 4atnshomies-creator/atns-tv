# ATN's TV

ATN's TV is an all-in-one media hub application for Android TV and Fire TV — with Plex and Jellyfin integration, Spotify integration, live TV tuner integration, and more.

ATN's TV is not affiliated with Plex, Jellyfin, or any streaming service.

Users are responsible for any sources they add themselves.


![Live TV guide](screenshots/tv-guide.png)

![Movies](screenshots/movies.png)

![Settings](screenshots/settings.png)


## Download

**Fire TV / Android TV:** install with the **Downloader** app — enter this code:

## 2029371

That code always fetches the latest version of ATN's TV.

**Android phone / tablet:** open https://4atnshomies-creator.github.io/atns-tv/get.html in your browser to download the app, then open the downloaded file and tap **Install** — Android will ask you to allow installs from your browser the first time.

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
