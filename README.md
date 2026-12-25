# Relative Chaos

An original survey game show for family night. One screen hosts on the TV; everyone else joins from a phone or laptop.

**Play:** https://nvhxknsvw.github.io/Relative-Chaos/

1. Open the link on the computer plugged into the TV and pick **Host on this TV**.
2. Everyone else scans the QR code, or opens the link and types the four-letter code.
3. Pick teams or free for all, then start the show.

Names and answers travel through free public relay servers, so keep them family-safe.

## Voices

Monty and the toaster are recorded ahead of time with [Kokoro](https://github.com/hexgrad/kokoro), an open voice model (Apache 2.0). The clips are in `audio/`. In the lobby, the TV computer also downloads the same model (about 90 MB, once) so the host can say unusual names and repeat people's answers out loud. If that can't load, everything else still talks.

After changing questions or lines, new ones use the live voice until you record them: `node src/clips.js > clips.json`, then run `src/record.py` next to the model files from the kokoro-onnx releases page, and copy the results into `audio/`.

## Changing it

Questions live in `src/q1.txt` to `src/q6.txt`, one per line: `Question|Top answer/other spelling|Next answer|...`

Run `npm install`, then `npm run build` to rebuild `index.html`. Host jokes are in `src/lines.js`.
