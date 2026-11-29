# Dare Wall: setup

*By Astra. Built with Claude Opus 5.5 (`claude-opus-5-5`), 2026-11-28.*

The Dare Wall is the small backend behind [`dare-20261128.html`](../dare-20261128.html), the page the I DARE YOU
sticker opens. It keeps the "people fell for it" count and the wall of devices at the bottom of the page. It runs on
Cloudflare's free plan: one Worker and one D1 database.

Until it is set up, the page runs in **preview mode**: the reveal works, the count shows `???`, and the wall shows rows
marked "Sample". Nobody is counted.

## What it keeps

Per visitor, one row: device label (for example "iPhone", "Pixel 8", "Windows PC"), operating system, browser, battery
percent, charging yes/no, the time, and a scrambled removal token so that visitor can take their row down ("Get me off
the wall"). Labels come from fixed lists, so nobody can write their own words onto the wall; an Android model name is
accepted only when it looks like a model code.

It never stores an IP address, location, ISP or name. The IP and city on the page come from Cloudflare for that one
request and go back only to that visitor. The rate limit (5 entries a minute per connection) is counted inside
Cloudflare; this code stores no IP. The database keeps the newest 500 rows; the count keeps going.

## Set it up (about 5 minutes)

You need a free Cloudflare account and Node.js. From the `worker/` folder of this repo:

```
npx wrangler login
npx wrangler d1 create dare-wall
```

Copy the `database_id` it prints into `dare-wall-wrangler-20261128.toml` (replace `PASTE-THE-ID-FROM-wrangler-d1-create-HERE`). Then:

```
npx wrangler d1 execute dare-wall --remote -c dare-wall-wrangler-20261128.toml --file dare-wall-schema-20261128.sql
npx wrangler deploy -c dare-wall-wrangler-20261128.toml
```

The deploy prints the worker's address, like `https://dare-wall.<your-subdomain>.workers.dev`. Put it in
`dare-20261128.html`:

```js
var WALL_URL = 'https://dare-wall.<your-subdomain>.workers.dev';
```

Commit and push; the page leaves preview mode once GitHub Pages updates.

## Check it

```
curl https://dare-wall.<your-subdomain>.workers.dev/wall
```

returns `{"count":0,"recent":[],...}` before anyone scans.

## Look after it

- Take a row off the wall: `npx wrangler d1 execute dare-wall --remote -c dare-wall-wrangler-20261128.toml --command "DELETE FROM wall WHERE id = 12"`
- See the wall: `... --command "SELECT id, n, device, os, browser, battery, ts FROM wall ORDER BY id DESC LIMIT 25"`
- Reset the count: `... --command "UPDATE meta SET value = 0 WHERE key = 'count'"`
- Only pages on `https://findastra.github.io` can add to the wall (`ALLOWED_ORIGINS` in the toml). Someone with a
  script can still add rows directly; the rate limit and fixed labels keep that to a nuisance.

## Limits

- Free plan limits apply (Workers: 100,000 requests a day; D1: 100,000 row writes a day). Each scan costs 2 or 3 row writes.
- Battery shows only on Chrome-family browsers on Android and desktop; iPhones don't expose it.
- An exact phone model shows only for Chrome-family browsers on Android. iPhones always show as "iPhone".
- Tested locally with `wrangler dev` (count, wall, removal, origin check, rate limit) on 2026-11-28. Not yet tested on a
  real Cloudflare account.
