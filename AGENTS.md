# Ghost Protocol

Part of Astra's PetOS. Public credit: Astra.

Keep existing product behavior and source intact. The pet interface is ghost-protocol-20261008.html; metadata is pet.json. Never commit credentials, personal health or finance data, local settings, caches, or logs. Imported or user-entered text must be rendered as text, not HTML. State integration limits plainly. New filenames use lowercase words and a date immediately before the extension.

Pet interface and art integration: OpenAI Codex (GPT-6), 2026-10-08.

Desktop artwork and size sync: OpenAI Codex (GPT-6), 2026-10-11. Read https://raw.githubusercontent.com/findastra/astras-pet-os/main/desktop-art/ghost-protocol/desktop-pet-20261011.json. No sparkles. Keep draft and approved design status explicit.

Desktop appearance revision by OpenAI Codex (GPT-6), 2026-10-11. See https://raw.githubusercontent.com/findastra/astras-pet-os/main/desktop-art/ghost-protocol/desktop-pet-20261011.json; runtime behavior is in astras-pet-os.

Checklist text escaping (typed and AI-suggested items; links kept to http and https and fully escaped): Claude Opus 5.5, 2026-10-17. Finding 6 in findastra/astras-pet-os docs/security-assessment-20261016.md; regression test there: test/ghost-protocol-escape-test-20261017.mjs (ghost-protocol-20261008.html is byte-identical to that repo's copy).

Pictures moved to the hub (one art source, Flash Audit A58, Astra 2026-10-18): every picture of Gone Ghost lives only in [findastra/astras-pet-os](https://github.com/findastra/astras-pet-os) (`art/frames/ghost-protocol/`, `desktop-art/ghost-protocol/`); this repo links to them and keeps no copy, so change a picture there, never here. By Claude Opus 5.5 (`claude-opus-5-5`), 2026-10-18.

Unified footer (the Astra's PetOS footer box from PET-PROGRAM-FRAMEWORK.md section 3, item 9, copied from the hub's generated pet program page) added below the page footer in index.html, content.html and ghost-protocol-20261008.html: Claude Opus 5.5, 2026-11-09. The private copy, Am I a Ghost?, has the same footer.

Audit fixes (2026-11-11): fonts served from fonts/ (OFL), 24 px tap targets, readable eyebrow text, tier names as headings, a page description, and README "How to open it" with a worksheet picture: Claude Opus 5.5, 2026-11-11.

I DARE YOU sticker page (`dare-20261128.html`) and its Dare Wall worker (`worker/`, Cloudflare Worker + D1): Claude Opus 5.5, 2026-11-28. The wall stores only fixed-list device, OS and browser labels, battery and time; never an IP, location or name. Keep it that way. Everything the worker returns is rendered with textContent.

Compact phone header and one-line footer (changes/compact-header-footer-20261128.md): Claude Opus 5.5, 2026-11-28.
Pass marks (✓ passing, ✗ leaking, — can't hide, site's job) and a "fixable leaks closed" score on What This Page Can See About You, plus a clock-based VPN check, in all three pages: Claude Opus 5.5, 2026-11-28. See changes/footprint-pass-marks-20261128.md.
