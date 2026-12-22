/* HER DESIGNS GO IN THIS FILE. Loaded after every built-in thing, so anything here can add to or change them.
   How to add each kind of design is in ADDING_DESIGNS.md (kept beside the game, not shown in it).
   After any change: bump VERSION in sw.js, or a tablet with the game on its Home Screen keeps the old copy. */
'use strict';
(() => {
  const { ink, lite, dark, rr, el, paint, box, ball, line, shine, heart, star, flower, dots, face, INK, eyes, mouth } = TH, D = TH.defs;

  /* ---------- the Boxes tray, furniture tab ----------
     The house starts empty, so every piece of the first game's house can be placed from here, in room order.
     A new thing appears in the tray once its key is in this list. */
  const ORDER = [
    'sofa', 'ctable', 'lamp', 'tv', 'shelf', 'plant', 'rug1', 'picture', 'clock', 'lights',                  // living room
    'fridge', 'counter', 'stove', 'ktable', 'stool', 'wshelf', 'bin',                                         // kitchen
    'bed', 'night', 'wardrobe', 'chest', 'tent', 'rug2', 'vanity', 'mirror',                                  // bedroom
    'castle', 'ballpit', 'shroom', 'tramp', 'swing', 'beanbag', 'hammock', 'piano', 'fishtank', 'balloon',    // play
    'tub', 'bsink', 'toilet', 'washer', 'towel', 'rug3',                                                      // bathroom
    'hutch', 'planter', 'lounger', 'scope',                                                                   // roof
    'musicbox', 'moonlamp', 'book', 'ball', 'duck', 'blocks', 'wand', 'cup', 'kettle', 'toaster', 'toothcup' // little things
  ];
  TH.FURN = [...ORDER, ...TH.FURN.filter(t => !ORDER.includes(t))].filter(t => D[t]);

  /* ---------- her furniture and things ----------
     Template (copy, rename 'mything', draw your own shape; origin is the bottom centre, up is negative y):

  D.mything = { w: 120, h: 100, cat: 'furn',                       // cat: 'furn' stands on the floor, 'small' can be carried, 'wall' hangs, 'rug' lies flat
    surf: [{ x0: -50, x1: 50, y: -100, tol: 30 }],                 // optional: a top that things and friends can sit on (pose: 'sit' or 'lie')
    tap: it => { it.on = it.on ? 0 : 1; TH.audio.play('pop'); },   // optional: what a tap does
    draw(c, it, t) { box(c, -60, -100, 120, 100, 18, '#c6b4f2'); face(c, 0, -50, 1); }
  };
  TH.FURN.push('mything');
  */

  /* ---------- her friends (characters) ----------
     Template (a friend with home: N moves in on floor N, once, the next time the game starts; 0 = living room, 5 = roof):

  TH.kinds.mypal = { name: 'Mypal', home: 0, w: 80, h: 100,
    head: () => ({ x: 0, y: -80, s: .8 }),          // where a hat goes and how big
    mouth: () => ({ x: 0, y: -55 }),                // where food goes
    hand: (it, side) => ({ x: side * 30, y: -40 }), // where held things go (side is -1 or 1)
    draw: (c, it, t) => { ball(c, 0, -50, 40, 50, '#f9b3c8'); eyes(c, it.r, 12, -65); mouth(c, it.r, 0, -50, 1, t); }
  };
  */

  /* ---------- room looks ----------
     TH.ROOMS[0..4] = the 5 rooms, bottom floor first (0 living room, 1 kitchen, 2 bedroom, 3 bouncy houses, 4 bathroom). Example:

  Object.assign(TH.ROOMS[2], { wall: '#e0d5fb', pat: 'star', a: '#fff3c9', fl: '#d9c2f0', trim: '#b8a2ee' });
  */
})();
