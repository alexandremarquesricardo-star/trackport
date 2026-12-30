# Launch kit

Copy-paste material and click-by-click steps for the launch tasks only a
human can do. Order: Search Console → Bing → Lighthouse → Show HN.

---

## 1. Google Search Console (~10 min)

1. Go to <https://search.google.com/search-console> and sign in.
2. **Add property → Domain** (left box) → enter `trackport.app` → Continue.
3. Google shows a TXT record like `google-site-verification=abc123…`. Copy it.
4. In another tab: Cloudflare dashboard → `trackport.app` → **DNS → Records →
   Add record**:
   - Type: `TXT`
   - Name: `@`
   - Content: paste the `google-site-verification=…` value
   - TTL: Auto → **Save**
5. Back in Search Console → **Verify**. (If it fails, wait 5 min and retry.)
6. Left menu → **Sitemaps** → enter `sitemap.xml` → **Submit**.
7. Left menu → **URL inspection** → paste `https://trackport.app/` →
   **Request indexing**.

## 2. Bing Webmaster Tools (~3 min, after step 1)

1. Go to <https://www.bing.com/webmasters> and sign in.
2. Choose **Import from Google Search Console** → authorize → select
   `trackport.app` → Import. That verifies the site and imports the sitemap
   in one go. (This also covers DuckDuckGo and Yahoo, which use Bing's index.)

## 3. Lighthouse (~2 min)

In a terminal:

```sh
npx lighthouse https://trackport.app/ --view
```

Or Chrome → open trackport.app → F12 → **Lighthouse** tab → Analyze.
Target: SEO 100, performance > 95. Paste anything red back to Claude.

---

## 4. Show HN

**When:** Wednesday 6 January 2027, ~14:00 UTC (9 am ET). Block the next 3 hours
to answer comments — replies in the first hour matter most.

**Where:** <https://news.ycombinator.com/submit>

**Title** (≤ 80 chars):

```
Show HN: TrackPort – Sync music to swim headphones and USB MP3 players
```

**URL:** `https://trackport.app`

**Text:** leave empty when submitting a URL. Post this right away as the first
comment instead:

```
Hi HN — I swim with Shokz OpenSwim bone-conduction headphones. They show up
as a USB drive, you drag MP3s on, done. Except the playback order was always
wrong, and the usual "rename files 01_, 02_" advice didn't help.

It turns out the OpenSwim plays files in the order they were *written* to the
FAT filesystem, not by filename. If your OS copies files in parallel or the
write cache reorders them, your album comes out shuffled. TrackPort copies one
file at a time, fsyncs each one, and waits ~150 ms between files so each gets
a distinct write timestamp. That way the device plays them in the order you
picked.

The rest of the app is built around that one job: pick the device, sync your
library, copy. It filters out formats the device can't play and "smart-fits"
the selection when your library is bigger than the device.

There's also an experimental Spotify feature that matches a playlist's track
list against your *local* files (metadata only, no downloading or DRM games).
Spotify's API now gates playlist reads behind Premium on the developer
account, so there's a paste-a-track-list fallback that needs no account.

Electron + React + TypeScript, MIT licensed, Windows / macOS / Linux. No
account, no telemetry in the app. Happy to answer anything — especially if you
own a device whose quirks I should add a profile for.

Code: https://github.com/alexandremarquesricardo-star/trackport
```
