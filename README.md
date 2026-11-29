# Ghost Protocol

*By Astra.* A single-file, self-contained, interactive personal cybersecurity checklist: matrix rain, a rank and
threat-meter HUD, a hidden terminal, an AI chat assistant, and a stack of easter eggs.

## The Checklist

<a href="https://findastra.github.io/ghost-protocol/"><img src="docs/images/ghost-protocol-live-site-20261017.png" alt="Ghost Protocol's personal cybersecurity checklist: the exposure meter, rank, and the first tiers (Root Access, Perimeter, Deep Field)" width="100%"></a>

The live version on a first visit, before any item is checked.

**[▶ Open Ghost Protocol](https://findastra.github.io/ghost-protocol/)**

**Needs:** a browser.

## How to open it

- **On the web:** open [findastra.github.io/ghost-protocol](https://findastra.github.io/ghost-protocol/). Nothing to
  install.
- **On your own computer:** download `index.html` and the `fonts/` folder, keep them side by side, and open
  `index.html` in any browser. Without `fonts/` the page uses your system's fonts.
- **AI chat and AI suggest** only work when the page runs as a Claude artifact. Everywhere else the terminal keeps its
  fixed commands, and you add items by hand.
- Your checks stay in your own browser. The only outside request is the location lookup (ipapi.co) in "What This Page
  Can See About You".

<img src="docs/images/ghost-protocol-worksheet-20261111.png" alt="The Root Access tier opened: Get a password manager checked off, its explanation, a five-step worksheet with two steps done, links to Bitwarden and 1Password, and the note that this item has no live browser check." width="700">

Each item opens into a worksheet: why it matters, numbered steps you can tick off, and links.

## What it is

41 checklist items across four tiers, ordered from "do this today" to "this is genuinely nitty-gritty":

- **00 · ROOT ACCESS** — the critical path (password manager, MFA, updates, disk encryption, backups, router defaults, credit freeze, recovery codes)
- **01 · PERIMETER** — hardware keys, login alerts, email separation, OAuth audits, Wi-Fi hardening, VPN, breach monitoring
- **02 · DEEP FIELD** — DNS, tracker blocking, email aliases, social privacy, data brokers, encrypted messaging, firewalls
- **03 · GHOST PROTOCOL** — key rotation, canary tokens, isolated browsing, self-hosted vaults, hardware SSH keys, VLANs, GPG, air-gapped backups

Each item has a small chevron dot — click it to reveal *why it matters* and how to do it, written in plain language with real detail rather than a one-line summary (nothing shows until you click it). Specific tools/services mentioned there (password managers, encryption tools, breach-check sites, etc.) are hyperlinked straight to their current official pages.

Right under the exposure meter, a small note points out that the AI chat in the bottom-right corner (`>_`) can explain any item in plain language or help figure out what to add for your own setup — in case that isn't obvious from the terminal button alone.

## Customize each tier

Every tier can be reshaped to fit your actual life. Click **"Customize this list"** right under a tier's header to reveal:

- **+ Add item** — add your own item to that tier: title, optional one-line note, optional detail, and an optional link — for anything specific to you (a particular account, device, or habit) that isn't already covered. A bare domain or URL without `http(s)://` is normalized automatically, and the item's expanded detail gets an "Open link ↗" button that opens it in a new tab.
- **✦ AI suggest** — asks the AI chat to propose several new, non-duplicate items for that tier — often broken out per-account (e.g. one item each for your email, bank, work SSO, socials) — and lets you pick which ones to actually add. Needs the live AI-connected version of the page.
- **N hidden** — restores anything you've hidden.

**×** on any item (built-in or one you added yourself) hides it from view — nothing is ever deleted, it "remains" in your saved data and comes back from the hidden list above. Each item's expanded detail also has its own **"+ add a related item"** link, so you can add something specific to that exact item (like a particular account) without hunting for the tier-wide controls.

Hiding or adding items changes what counts toward your percentage and rank — hide something that doesn't apply to you and it stops being held against your score; add something and it becomes part of your checklist, same as anything built in.

## Each item as a worksheet

Expand any of the 41 built-in items and, below the "why it matters" explanation, you'll find:

- **Step-by-step** — the same guidance, but broken into an explicit numbered checklist with its own small checkboxes. Each step is tracked separately from the main item checkbox, remembered per browser, with a running "N/M done" counter.
- **Resources** — direct links to the specific tools/sites that step mentions, pulled out into their own list instead of buried mid-paragraph.
- **Verify below** — on the handful of items a browser can actually check live (mainly the VPN item, tracker-blocking, DNS, Wi-Fi hardening, and automatic updates), a row of pill buttons that jump straight down to the matching widget(s) in the "What This Page Can See About You" panel and flash them. Every other item honestly says "No live browser check for this one — it stays on the honor system," rather than pretending a webpage can verify things like whether you actually use a password manager.

## AI chat

The bottom-right terminal (`>_`) doubles as a chat assistant — ask it anything about the checklist or security in general and it'll answer in-terminal. It runs on Claude's built-in Artifact chat capability (no API key, no separate backend, no meaningful token cost), so it only works on the live Artifact-hosted version, not a plain static copy of `index.html`. If it's unavailable in a given viewer's context, the terminal quietly falls back to its fixed command set.

## Sound

Small synthesized sound effects (checkbox ticks, achievement chimes, terminal blips) via the Web Audio API — no audio files. Muted by default is off; toggle with the speaker icon in the top HUD. The setting is remembered per browser. Checking an item off also pairs its tick sound with a small burst of 0/1 particles right at the checkbox.

## What This Page Can See About You

Near the bottom of the page, above the footer, a live readout panel shows 39 real, verifiable things an ordinary website can detect about a visitor — no login, no special permissions, nothing exotic. It's grouped into three sections:

- **Network & location** — your public IP, approximate city/region/country and ISP (via a third-party IP-geolocation lookup your browser makes directly), your IP-derived timezone vs. your browser's actual timezone (a mismatch is a classic, though not certain, VPN/proxy signal), connection type, online status, a network speed estimate, and a WebRTC IP-leak check (WebRTC can expose your real IP even through a VPN that otherwise hides it).
- **Device & browser** — browser and OS, device type, screen and viewport size, pixel ratio, color depth, CPU core count, approximate device memory, GPU renderer string, touch support, battery level where exposed, a canvas-fingerprint hash, color gamut/HDR support, screen orientation, reported plugin count, and built-in PDF viewer support.
- **Privacy signals** — language, dark/light mode preference, reduced-motion preference, Do Not Track, Global Privacy Control (a newer, legally-backed alternative to Do Not Track), cookies, local storage, HTTPS status, the referrer sent to this page, and a heuristic ad/tracker-blocker check (a bait element styled like an ad — if something hides it, you're running a blocker).

Click any widget to expand it in place: every one explains **exactly how the check works** under the hood, and where a browser can genuinely do something about it, an explicit numbered "how to reduce it" list with its own small checkboxes — same worksheet pattern as the checklist items above. Widgets that are just a status flag (online status, viewport size, color depth) say so plainly instead of inventing steps to block something that isn't really a privacy concern.

This is intentionally framed as privacy education, not a pass/fail audit — most of the 41 checklist items above genuinely can't be verified by a webpage (there's no way for a page to check whether you actually use a password manager). What's shown here is exactly what a webpage *can* check, so the exposure feels concrete rather than abstract. If your browser or an extension blocks the IP lookup, the panel says so plainly — that's itself a sign the block is working.

**Is 39 widgets "enough"?** Pretty close to as far as this idea sensibly goes — it now covers every category a plain webpage can genuinely check: your network/location, your exact hardware and rendering fingerprint (including the classic canvas-fingerprint and WebRTC-leak tricks trackers actually use), and every real browser-exposed privacy signal, including the newer Global Privacy Control alongside the older Do Not Track. Going meaningfully further would mean padding with near-duplicate or purely trivial signals rather than anything new — so this is treated as the practical ceiling unless something genuinely different comes to mind.

## I DARE YOU: the sticker page

[`dare-20261128.html`](dare-20261128.html) is the page the **I DARE YOU** QR sticker opens
([findastra.github.io/ghost-protocol/dare-20261128.html](https://findastra.github.io/ghost-protocol/dare-20261128.html)).
Black and red, and it calls you an idiot: a red bar across the top counts how many people fell for it, then the page
shows the visitor what one scan of a stranger's sticker exposes (IP, rough city, provider, VPN check, device, exact
Android model where Chrome reports it, OS and browser versions, battery, screen, graphics chip, specs, languages, dark
mode, tracking signals, canvas fingerprint), four rules for not doing it again, a link back to the checklist, and at
the very bottom the **Wall of Idiots**: the newest 25 people who fell for it.

- **What it keeps:** one line per visitor for the wall (device, OS, browser, battery, time), and the count. No IP,
  location or name is stored. Visitors can take their own line down ("Get me off the wall"); the count keeps them.
- **Backend:** the count and the wall live in a small Cloudflare Worker with a D1 database, in [`worker/`](worker/).
  Setup takes about 5 minutes: [worker/dare-wall-setup-20261128.md](worker/dare-wall-setup-20261128.md).
- **Until the worker is set up** the page runs in preview mode: the reveal works, the count shows `???` and the wall
  shows rows marked "Sample".
- Not in search results (`noindex`), so the only way in is the sticker.

## How state works

- **Checkbox progress** is saved in `localStorage`, per browser. Anyone who opens the link gets their own blank run — nothing is shared or synced between viewers by default.
- **The visit counter** tries to use a shared backend store (Claude's `db` artifact capability) for a real cross-visitor count; if that's unavailable to a given viewer (e.g. they're outside the artifact owner's org), it falls back to a local per-browser tally, labeled accordingly.

## Easter eggs

Told, not hidden — per request:

1. **The mini terminal** (bottom-right `>_` button) — type `help` for the full command list (`whoami`, `rank`, `progress`, `achievements`, `matrix`, `neo`, `sudo`, `credits`, `clear`, `exit`), or just ask it a question.
2. **Konami code** — ↑ ↑ ↓ ↓ ← → ← → B A anywhere on the page triggers a full-screen matrix flash and an achievement.
3. **Logo click** — click the `GHOST_PROTOCOL` logo top-left 5 times quickly to pop a hidden credits panel.
4. **The hidden pixel** — a barely-visible dot in the footer next to the version number. Click it for a "bug bounty" achievement.
5. **"Touch grass"** — the last item in tier 03 is only half a joke; checking it triggers its own reaction.
6. **`matrix` terminal command** — flashes a full-screen matrix takeover.
7. **`neo` terminal command** — flips an "invert" mode. The first time you ever type it, it says "Follow the white rabbit." Every time after that, it replies with a different random line from *The Matrix* or *Alice in Wonderland*.
8. **The white rabbit** — every so often, a small, compact always-white pixel rabbit (side-on, ears back, one eye, a little cottontail) appears at the bottom of the screen, holds still for a beat, then leaps left to right in a handful of big, choppy hops rather than a smooth run — it snaps to each new spot the instant the frame changes and holds still through the rest of that hop's pose, the way an old 8-bit sprite actually moved (no sliding, no rotation, no squash-and-stretch). Sometimes, instead of crossing the bottom, it sneaks up to a hole in one of the title letters (the O's, A's, B's, D's, P's, Q's, and R's) and hides inside it for a moment before dashing back off the bottom of the screen. Click it before it escapes: the first catch turns the whole site red, the second turns it pink, and every catch after that shifts it to a new random neon color from a much wider palette (24 hues) — and it explodes into a shower of 0s and 1s that also ripples outward through the matrix rain behind it, no popup needed. From the third catch on, the new color sometimes arrives as a flat tone like before, but can also land as a two-tone gradient across the progress bars and rank badge, a faint diagonal stripe pattern over the whole page, or a scattered dot-grid texture — so the same catch doesn't always look the same way twice. Whatever color and style you land on sticks around (saved per browser) until you catch it again.
9. **The browser console** — open devtools on the page for an ASCII-styled greeting most visitors will never see.
10. **100% completion** — clearing all 41 items triggers a full-screen "DIGITAL GHOST / FULL CLEARANCE" celebration: a burst of 0/1 particles, the theme cycling through every color, the matrix rain turning rainbow, and sparkles scattered across the whole screen — the final easter egg.
11. **Achievements** — tracked quietly per browser: first check, each tier cleared, 3 easter eggs found ("EASTER HUNTER"), and full clearance.

## Ghost Protocol pet interface

Open [ghost-protocol-20261008.html](ghost-protocol-20261008.html) in a modern browser, or double-click Ghost Protocol in Astra's PetOS. The nine original pet moods and manifest are included.

## Quirks

1. The pet interface (the browser page) does not install or start native programs. Where an existing web app is available, the old pets page opens that app. Draft controls store their data in the current browser and do not imply connected services.
2. What is not done, plainly. From the hub's [intelligence levels](https://github.com/findastra/astras-pet-os/blob/main/INTELLIGENCE-LEVELS.md) (checked 2026-10-18):

   - **Program (L1/L2):** ✅ **Made by Astra:** **Ghost Protocol**: [findastra.github.io/ghost-protocol](https://findastra.github.io/ghost-protocol/), the public security website
   - **Runtime (L2):** — **Should:** watch the public Ghost Protocol website and check Astra's own security against its research
   - **Agentic harness (L3):** — not built yet

## Developer Notes

1. **Tech:** Single HTML file. No build step and no dependencies. Its two fonts, Orbitron and JetBrains Mono (SIL Open Font License), are served from `fonts/` on this site, so no visitor's address goes to Google. Matrix rain is a `<canvas>` loop; everything else is vanilla CSS/JS. `index.html` — the whole site.
2. **Running it locally:** just open `index.html` in a browser. No server required.
3. **Version:** Version [v0.1.0-20261008-pets](https://github.com/findastra/ghost-protocol/tree/v0.1.0-20261008-pets). Added with OpenAI Codex (GPT-6), 2026-10-08.
4. **Desktop pet update, 2026-10-11:** Original ghost body restored. Pointed-tail alternate rejected. Desktop size reduced 20%. Desktop artwork status: approved-original. Manifest: [desktop-pet-20261011.json (in the hub)](https://raw.githubusercontent.com/findastra/astras-pet-os/main/desktop-art/ghost-protocol/desktop-pet-20261011.json). The native companion renders this art; existing browser interface behavior is unchanged. Generated character artwork uses OpenAI image generation; source sheets and derived frames are included where applicable. Public credit: Astra. Integrated by OpenAI Codex (GPT-6).
5. **Rules:** [AGENTS.md](AGENTS.md) and [CLAUDE.md](CLAUDE.md).

## Credits

1. Built with Claude Sonnet 5, 2026-09-12 to 2026-09-14 ("Built by Claude, for Astra.").
2. The pet interface: OpenAI Codex (GPT-6), 2026-10-08. The desktop pet's artwork: OpenAI image generation, integrated
   by OpenAI Codex (GPT-6), 2026-10-11.
3. The picture: a screenshot taken 2026-10-17 with GitHub Goldfish's
   [project-image-generator](https://github.com/findastra/github-goldfish#project-image-generator); added with Claude
   Opus 5.5 (`claude-opus-5-5`), 2026-10-17.
4. The I DARE YOU page, its Dare Wall worker and the sticker: Claude Opus 5.5 (`claude-opus-5-5`), 2026-11-28. Fonts
   Anton (SIL OFL 1.1) and Permanent Marker (Apache 2.0), served from `fonts/`.

## License

MIT, see [LICENSE](LICENSE).
