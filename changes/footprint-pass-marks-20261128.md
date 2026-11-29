# Pass marks on "What This Page Can See About You" (2026-11-28)

Astra, 2026-11-28: "I want a check or an X for if you passed or not, since some of them you cant help right?"
She picked three marks with a score line ("Yes, build it").

Every tile in the section now carries a small mark under its value:

- **✓ passing**: a leak you can close is closed (blocker detected, canvas blocked, no WebRTC IP, and so on).
- **✗ leaking**: a leak you can fix is open; clicking the tile still shows "How to reduce it".
- **— can't hide**: a plain fact about the device (screen, CPU cores, language, dark mode...). Never counted against you.
- **site's job**: connection security (HTTPS) is up to the website, so it is marked but not scored.

A score line under the intro reads "N of M fixable leaks closed". The six IP-lookup tiles count as one leak, as do
the two network-speed tiles. The referrer only counts when one was actually sent. Cookies and local storage show
"can't hide" because turning them off breaks most sites.

Fixed on the way: the location/clock check compared timezone names, so America/Boise vs America/Denver (both Mountain
time) read as a VPN "Mismatch". It now compares what the two clocks read right now.

Same change in index.html, content.html and ghost-protocol-20261008.html (the hub's apps/ copy of the pet page is
not changed here).

By Astra. Built with Claude Opus 5.5 (`claude-opus-5-5`).
