# Aeolian

**Music from the air.**

A lightweight, self-hosted SoundCloud client built around a clean player and
deep customization — themes, per-playlist backgrounds and personal listening
stats. Your account, playlists and settings live in your own database.
No ads, no tracking, no clutter.

**Stack:** Cloudflare Pages · Workers · D1

## Structure
- `worker/` — API proxy to SoundCloud (keeps the client_id server-side)
- `web/` — frontend, served by Cloudflare Pages

## Setup
1. Grab a SoundCloud `client_id`: DevTools → Network → filter `api-v2` → copy `client_id`.
2. `wrangler secret put SC_CLIENT_ID`
3. `wrangler deploy`
4. Connect `web/` to Cloudflare Pages.

---
*Aeolian is an unofficial client and is not affiliated with SoundCloud.*
