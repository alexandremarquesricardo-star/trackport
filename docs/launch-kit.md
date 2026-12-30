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
I swim with Shokz OpenSwim headphones. You load them like a USB stick, but my
albums kept playing in the wrong order. Renaming the files to 01, 02, 03
didn't fix it.

The reason is that the OpenSwim ignores filenames. It plays files in the order
they were written to it, and a normal copy doesn't guarantee that order. So
TrackPort copies one file at a time, does an fsync after each one, and waits
about 150 ms before the next. It's slower than a normal copy, but the order
stays right.

It also skips formats your device can't play, and helps you choose what to
leave out when the music doesn't fit.

There is a Spotify feature that checks which songs of a playlist you already
have as local files. It doesn't download anything. Spotify now wants the
developer to have Premium for that API, and I don't, so for now you paste the
track list as text instead.

It's free and MIT licensed, built with Electron, and runs on Windows, macOS
and Linux. No account, and the app doesn't track you.

The installers aren't signed yet because the certificates cost money, so
Windows and macOS will show a warning. The code is public if you'd rather
build it yourself.

If you have another player with strange behaviour, tell me which one and what
it does. I'd like to support more devices.

Code: https://github.com/alexandremarquesricardo-star/trackport
```
