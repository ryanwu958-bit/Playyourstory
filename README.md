# PlayYourStory

A gift maker with a standalone pixel-art game. The storefront, builder and recipient player run in the browser. No account, backend, package install or API key is needed.

## Run locally

Run `python3 -m http.server 8000 --directory dist` from the project folder and open http://localhost:8000/. Use a local web server for development so the live preview and offline export can load their files. Localhost links only work on your own machine.

## Deploy

Use the contents of `dist/` as the site's public root. Keep the file names and the fonts subfolder intact. On a static host set the output directory to `dist`. If using a repository with index.html at the root, copy the contents of dist into the root in a new branch and preview before merging. Use the final HTTPS domain when generating links for other people. Preserve game.html and the gift format on future releases to keep sent links working.

## Edit

- dist/index.html and dist/style.css contain the storefront, navigation and FAQ.
- dist/shop.js handles the catalog, editor, draft, gift link and offline export.
- dist/catalog.js contains the 228 variations, 34 gameplay types, examples and local keyword matcher.
- arcade.js powers the ten arcade games and the catalog thumbnails. journey.js handles the map, effects, postcards and finale. Run `node test-arcade.cjs` for the game logic checks.
- game-source.html contains the game template and mechanics. recipient.js handles gifts, scenes and companions. recipient.css styles the opening and map. After changing any of those or the catalog, run `python3 build.py` to regenerate dist/game.html. The generated file is already included.
- dist/Gift-Studio.html remains available for old bookmarks. It is the earlier standalone editor.

## Routes and testing

Open /, /#games, /#create and /game.html#demo. Test selecting a scene, naming a collectible, writing memories, overriding a game, entering a letter, copying a link and opening it in another browser. Check progress and the letter at the end. Keep the included font license files with the fonts.

## Before selling

The preview is free. There is no checkout, text messaging, order storage or customer account. Drafts use local browser storage. Gift text is encoded in the URL fragment or embedded in the downloaded file. Anyone with a copy can read it. Existing copies cannot be revoked. Long links can be truncated by messaging services. For paid orders, add server-side payment verification and access controls before relying on a paywall.

## Winter edition

The animated landing page is in dist/holiday.js and dist/holiday.css. winter.png and phone.png are its wide and portrait illustrations. Snowfall Village uses village.png and world ID 3. IDs 0 through 2 are unchanged. The holiday demo opens at game.html#christmas while game.html#demo preserves the original sample.
