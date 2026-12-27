# Adding her designs to Starlight House

For the PC that builds the game. Nothing in this file is shown in the game.

All of her designs go in **one file: `js/designs.js`**. The game itself is the dollhouse engine in `shared/dollhouse/`, a copy made from family-shared (`dollhouse/`) that Thimblewink House uses too: never edit the copy here; a change there goes to both houses. It loads after every built-in thing, so it can add new things and change old ones without touching the engine. It already holds a commented-out template for each kind of design below; copy a template, rename it, draw.

Rules that always apply:

1. All art is drawn in code with the helpers in `shared/dollhouse/core.js` (`box`, `ball`, `el`, `rr`, `line`, `star`, `heart`, `flower`, `face`, `paint`, `shine`, `dots`). No picture files, no copied characters, no real names (the repo is public). Her own names for her own characters are fine.
2. Coordinates: origin is the **bottom centre** of the thing, up is **negative y**. A room is 1140 wide and 360 tall; the floor line is y = 0 of each storey.
3. Colours: every outline is the fill colour mixed with plum (`paint` does this for you), which keeps her designs in the same look as the house.
4. After any change, **bump `VERSION` in `sw.js`** (for example `s1.0` to `s1.1`). Without that, a tablet that has the game on its Home Screen keeps the old copy.
5. Keys (the short names like `mything`) must be letters and digits only and must never be reused or renamed once she has played with the thing, or saved copies of it disappear from her house.

## 1. A new piece of furniture or a small thing

In `js/designs.js`, under "her furniture and things":

```js
D.mything = { w: 120, h: 100, cat: 'furn',
  surf: [{ x0: -50, x1: 50, y: -100, tol: 30 }],
  tap: it => { it.on = it.on ? 0 : 1; TH.audio.play('pop'); },
  draw(c, it, t) { box(c, -60, -100, 120, 100, 18, '#c6b4f2'); face(c, 0, -50, 1); }
};
TH.FURN.push('mything');
```

Fields:

| Field | Meaning |
|---|---|
| `w`, `h` | Size used for grabbing and for the tray picture. |
| `cat` | `'furn'` stands on the floor, `'small'` can be carried and held, `'wall'` hangs on the wall, `'rug'` lies flat on the floor. |
| `draw(c, it, t)` | Draws it. `it.on` is its saved on/off state, `t` is time in seconds (for animation). |
| `surf` (optional) | Tops that things and friends can rest on: `x0`, `x1`, `y`, `tol`, and `pose: 'sit'` or `'lie'` for friends, `bounce` for bouncy things. |
| `tap` (optional) | What a tap does. Sounds are in `shared/dollhouse/audio.js` (`pop`, `tap`, `yay`, `squeak`, `whoosh` and more). |
| `live: () => 1` (optional) | Redraw every frame. Leave it out for things that only change when tapped (faster). |

`TH.FURN.push('mything')` puts it in the Boxes tray, furniture tab. The built-in items in `shared/dollhouse/items.js` and `shared/dollhouse/items2.js` are good examples to copy from.

## 2. A new character (a friend who lives in the house)

In `js/designs.js`, under "her friends":

```js
TH.kinds.mypal = { name: 'Mypal', home: 0, w: 80, h: 100,
  head: () => ({ x: 0, y: -80, s: .8 }),
  mouth: () => ({ x: 0, y: -55 }),
  hand: (it, side) => ({ x: side * 30, y: -40 }),
  draw: (c, it, t) => { ball(c, 0, -50, 40, 50, '#f9b3c8'); eyes(c, it.r, 12, -65); mouth(c, it.r, 0, -50, 1, t); }
};
```

1. `name` is the name shown over the friend's head.
2. `home` is the floor the friend moves in on (0 living room, 1 kitchen, 2 bedroom, 3 bouncy houses, 4 bathroom, 5 roof). The friend moves in **once, the next time the game starts**, also into a house she has already been playing with.
3. `head` is where a hat sits and how big it is; `mouth` is where food goes; `hand` is where held things go (`side` is -1 or 1).
4. `draw` gets `it.r`, the live look: `pose` (`'stand'`, `'sit'`, `'lie'`, `'drag'`, `'bounce'`), `blink`, `happy`, `munch`, `up` (arms 0 to 1). Use `eyes(c, it.r, x, y)` and `mouth(c, it.r, x, y, scale, t)` so blinking, smiling and eating work on their own.
5. Optional `feet: [x, y]` for where skates and skis go.

Designed friends appear in the Creatures list (they cannot be deleted there, like the built-in friends) and can go on trips from the Map. Chocolate and the bunny in `shared/dollhouse/chars.js` / `shared/dollhouse/chars2.js` are full examples.

She can also make friends inside the game without the PC: **Creatures, New creature** builds one from parts, and **Stuffies, New stuffy** turns a photo into a cut-out.

## 3. A room look

In `js/designs.js`, under "room looks":

```js
Object.assign(TH.ROOMS[2], { wall: '#e0d5fb', pat: 'star', a: '#fff3c9', fl: '#d9c2f0', trim: '#b8a2ee' });
```

`TH.ROOMS[0]` to `TH.ROOMS[4]` are the five rooms, bottom floor first. Fields: `wall` wall colour, `pat` wallpaper (`'stripe'`, `'gingham'`, `'star'`, `'cloud'`, `'tile'`), `a` wallpaper pattern colour, `base` skirting colour, `fl` floor colour, `trim` scalloped ceiling trim, optional `check` (chequered floor colour) or `mat: 1` (play-mat floor).

A new wallpaper pattern: `TH.PAT.hearts = (c, a) => { ... }` draws across x 84..1056, y -342..-56 in colour `a`; then use `pat: 'hearts'`.

The roof (floor 5) and the fixed parts of each room (door, windows) are drawn in `shared/dollhouse/rooms.js` (`roof()`, `room()`): engine files, so a change there is made in family-shared and reaches both houses. The pictures on the left-hand floor buttons are `FLO` in `shared/dollhouse/ui.js`.

## 4. Clothes and hats for her own girl

These live in `shared/dollhouse/wardrobe.js`: add the key to `TH.OUTFIT`, `TH.HAT` or `TH.SHOES` (1 = in the closet from day one) and its drawing in the matching draw function in that file. This is the one design type that is not in `js/designs.js`, because the closet reads those tables directly. It is an engine file: add it in family-shared `dollhouse/wardrobe.js` (Thimblewink House gets it too), then sync both houses.

## 5. Renaming the game

1. Change `NAME` in `js/name.js`.
2. Run `node tools/apply-name.js` (copies the name into `manifest.webmanifest` and `index.html`, which are read before any script runs).
3. Bump `VERSION` in `sw.js`.

**Never change `SAVE_ID`** in `js/name.js` after she has started playing: it is where her house is kept in the browser. A new `SAVE_ID` opens a new empty house.

To change the Home Screen icon, replace `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` (keep the picture inside the centre 80 percent) and `apple-touch-icon.png` (180 x 180), same file names.
