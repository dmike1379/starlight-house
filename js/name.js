/* The game's name lives here and only here.
   To rename the game: change NAME below, then run  node tools/apply-name.js  so the install icon label (manifest) and the page title match.
   SAVE_ID is where the house is kept in the browser and the start of the offline-copy name. It is NOT the name:
   never change it once she has started playing, or the game opens with a new empty house (the old one stays hidden in the browser). */
'use strict';
self.GAME = Object.freeze({
  NAME: 'Starlight House',
  SAVE_ID: 'starlight-house'
});
