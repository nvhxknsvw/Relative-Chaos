# Relative Chaos

An original survey game show for family night. One screen hosts on the TV; everyone else joins from a phone or laptop.

**Play:** https://nvhxknsvw.github.io/Relative-Chaos/

1. Open the link on the computer plugged into the TV and pick **Host on this TV**.
2. Everyone else scans the QR code, or opens the link and types the four-letter code.
3. Pick teams or free for all, then start the show.

Names and answers travel through free public relay servers, so keep them family-safe.

## Changing it

Questions live in `src/q1.txt` to `src/q5.txt`, one per line: `Question|Top answer/other spelling|Next answer|...`

Run `npm install`, then `npm run build` to rebuild `index.html`.
