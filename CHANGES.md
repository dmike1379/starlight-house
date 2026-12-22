# Starlight House: changes from Thimblewink House v2.2

Starting point: thimblewink-house `main` at commit fe982d2 (v2.2). The engine is the same; everything below is what differs.

## Its own game, its own saves

| What | Thimblewink House v2.2 | Starlight House |
|---|---|---|
| Name | "Thimblewink House" written in several files | One constant, `NAME` in the new `js/name.js`; `tools/apply-name.js` copies it into `manifest.webmanifest` and `index.html` |
| Save space (IndexedDB) | `thimblewink-house` | `starlight-house` (`SAVE_ID` in `js/name.js`) |
| Offline copy (service worker cache) | prefix `thimblewink-`, version `v2.2` | prefix `starlight-house-`, version `s1.0`; it only ever deletes its own caches |
| Save to file / Load from file | `thimblewink-house.json`, app tag `thimblewink-house` | `starlight-house.json`, app tag `starlight-house`; a Thimblewink save file is refused, so the two games never mix |
| Home Screen | name "Thimblewink", pink theme colour | name "Starlight House", lavender theme colour (`#c6b4f2`), new icons (a house under a smiling star) |
| Splash | Chocolate, the girl, a creature and the bunny | The girl under stars and a moon; title from `NAME` |

Both games can be installed side by side on the same iPad, even under the same GitHub Pages address, without touching each other's houses.

## Empty starter house

1. A new game starts with the five rooms and the roof, and only her own girl ("Me") in the living room. No furniture, no food, and none of Thimblewink's preset friends (Chocolate, the bunny, the two creatures).
2. The Boxes tray, furniture tab, now offers every piece of the old house so she can furnish from scratch: 56 things in room order (living room, kitchen, bedroom, play, bathroom, roof, little things). New to the tray: fridge, counter, stove, kitchen table, wall shelf, TV, clock, wardrobe, toy chest, toilet, bathroom sink, washer, towel, hutch, telescope, moon lamp, book, ball, duck, blocks, wand, cup, kettle, toaster, tooth cup.
3. The roof's floor button and the Map's home picture show a star instead of the bunny, since the bunny is not in her house.

## Made for her designs

1. New file `js/designs.js`: the one place for her furniture, friends and room looks, with a template for each (see ADDING_DESIGNS.md).
2. `js/rooms.js` exposes the room looks and wallpaper patterns (`TH.ROOMS`, `TH.PAT`) so `designs.js` can change them.
3. `js/chars2.js`: a character's name and feet now come from its entry in `TH.kinds`, so a new friend needs no edits elsewhere.
4. `js/main.js`: a designed friend with `home: <floor>` moves in once, on the next start, also into a house already being played with.
5. `js/ui.js`: designed friends appear in the Creatures list; only made creatures and stuffies can be deleted, as before.

## Kept unchanged

1. `?from=town` shows the green "Back to town" button to https://dmike1379.github.io/cutesy-town/ (checked).
2. `?trip=korea` still flies straight to Korea after Play, and back home works (checked; kept because it works unchanged).
3. Closet, Creature Maker, Stuffy Maker, shops, snow place, Korea trip, holiday boxes, Save to file / Load from file, grown-ups hold button, sound, day and night.
4. Same Content Security Policy, no accounts, no network calls, no ads, no money.

## Files

New: `js/name.js`, `js/designs.js`, `tools/apply-name.js`, `ADDING_DESIGNS.md`, `CHANGES.md`.
Changed: `index.html`, `manifest.webmanifest`, `sw.js`, `js/core.js`, `js/main.js`, `js/ui.js`, `js/rooms.js`, `js/chars2.js`, the four icon PNGs.
Unchanged: every other file.
