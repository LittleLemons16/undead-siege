# Undead Siege – project map (read this first, don't search the whole repo)

Plain HTML/JS canvas game, no framework. Deployed as static files (GitHub Pages).

## Edit workflow
1. Edit the file in `src/` (or `css/style.css`, `index.html`, `web.js`).
2. Run `./build.sh` – it joins `src/*.js` (numeric order) into `js/game.js`, which is what `index.html` loads.
3. Never edit `js/game.js` by hand. Commit both `src/` and `js/game.js`.
4. New version: bump `GV` in `src/13-download-update-loop.js`, `version.json`, and the "What's new" text in `index.html`.

## Files
| File | Contents |
|---|---|
| `index.html` | Menu/overlay markup only (small) |
| `css/style.css` | All styles |
| `js/lib/` | Third-party QR libs (jsQR, qrcode) – don't touch |
| `peerjs.min.js`, `web.js` | PeerJS + room adapter for online co-op |
| `sw.js`, `manifest.json`, `version.json` | PWA / service worker / version |
| `src/01-core.js` | Globals, canvas setup, save/settings, scaling |
| `src/02-sprites-guns.js` | Loading, gun sprite drawing, camos, Dark Matter, gameplay core pieces (shoot, zombies) |
| `src/03-sprites-outfits.js` | Player/zombie outfit & head sprites |
| `src/04-daily-game.js` | Daily challenge, results screen, buying |
| `src/05-audio.js` | Sound layers |
| `src/06-floors.js` | Floor surfaces, doors, graphics quality |
| `src/07-menus-misc.js` | Add-to-home, dev mode, feedback, quit |
| `src/08-levels-bench.js` | Levels/rooms/pathfinding, Overclock bench, Pack-a-Punch, perks |
| `src/09-features-friends.js` | Barricades, hounds, traps, drops, wonder weapons, mastery camos, pings, scoreboard, friends list |
| `src/10-input-minimap.js` | Mouse/touch/controller input, minimap |
| `src/11-multiplayer.js` | Host-authoritative co-op, direct connect (WebRTC/QR) |
| `src/12-lobby.js` | Play menu, waiting room, countdown |
| `src/13-download-update-loop.js` | Offline download, update notice (`GV` version), main game loop |

To find something inside a file, grep within that one file (e.g. `grep -n "function frStart" src/*.js`), not the repo.
Note: all `src` files share one global scope after build (function hoisting across files works only because they're concatenated).

## Rules for saving usage
- Edit only the file/function asked about; use Edit, don't reprint whole files.
- Never read `js/game.js` (generated) or `index.html` fully; find code with `grep -n "name" src/<file>.js`.
- One change at a time, commit after each working change.
- Game data (gun stats `GKIT`/`GSPEC`, zombie HP `ZHP`, `MAPS`, `ITM`) lives inline in `src/` files above; no JSON config yet.
