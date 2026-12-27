/* Copies the game name from js/name.js into the two files a browser reads before any script runs:
   manifest.webmanifest (the name under the Home Screen icon) and index.html (page title, iPhone/iPad icon label, splash heading).
   Run from the game folder:  node tools/apply-name.js      Not part of the game; nothing here is loaded by the page. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8'), write = (f, s) => fs.writeFileSync(path.join(root, f), s);
const box = { self: {} }; vm.runInNewContext(read('js/name.js'), box); const { NAME } = box.self.GAME, SHORT = box.self.GAME.SHORT || NAME;   // SHORT (optional): the Home Screen label
if (!NAME || /[<>&"]/.test(NAME + SHORT)) throw new Error('NAME in js/name.js must be plain text without < > & "');
const m = JSON.parse(read('manifest.webmanifest')); m.name = NAME; m.short_name = SHORT;
write('manifest.webmanifest', JSON.stringify(m, null, 2) + '\n');
let h = read('index.html');
h = h.replace(/<title>[^<]*<\/title>/, `<title>${NAME}</title>`)
  .replace(/(<meta name="apple-mobile-web-app-title" content=")[^"]*(">)/, `$1${SHORT}$2`)
  .replace(/(<div id="splash">.*?<h1>)[^<]*(<\/h1>)/, `$1${NAME}$2`);
write('index.html', h);
console.log('Name set to "' + NAME + '" in manifest.webmanifest and index.html. Now bump VERSION in sw.js so installed copies update.');
