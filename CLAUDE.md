# The Long Way Home • developer handoff

Continue this existing game as a working product. Preserve the pixel-art waterfront, animated couple, music, three personal memories and final letter unless the owner asks for a redesign. Start by asking which change the owner wants if no specific change is given. Keep edits local unless the owner asks to publish.

## Run and edit

- Double-click `dist/Gift-Studio.html` for the complete offline creator. Use this file for a quick play test.
- Edit `dist/index.html` as the source of truth. Its only external art asset is the adjacent `bay.png`. No package manager, framework, API key or database is needed.
- From the project folder, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist` and visit http://127.0.0.1:8000/ for the website. The online source fetches the image when exporting, so use HTTP for that version.
- After edits run `python3 rebuild.py`. It updates the base64 copy of the main layout used for recipient exports, optionally checks JS syntax if Node is installed, and regenerates the offline HTML. If you change script tags or split files, update the rebuild script AND downloadGift to keep exports self-contained.
- This is an independent snapshot of private site version 3, commit 0ca933c50a7674b57b38e444b72ac62e544daf55. It has no hosting credentials or automatic connection to the original website.

## How it works

A customer enters names, three memories and a letter. Each memory suggests a game. The customer can preview, swap, rename and save, then download an HTML gift containing the game, story and art. The recipient plays three stops and unlocks a letter. This is a prototype. There is no checkout, account system, hosted AI service or unique gift link.

- Search for themes, examples, group, labels, rankGames and plan. There are 228 themed variations across 24 mechanics. The first 30 use array entries, then 198 are parsed from grouped lines. Keep indices stable because saved drafts and gifts use numeric IDs. Append new entries. The fallback uses a word puzzle or hearts.
- Matching uses keywords, exact example matching and optional local LanguageModel suggestions on supported devices. Examples matching exactly do not prove that paraphrases work. Test natural language with unrelated details and overlapping terms.
- Search for compose, review, catalog, launch, extra, memory and finale. Preview state must be restored on exit. Timers should respect token so closing a game cancels stale callbacks.
- Canvas draws the characters and title. Music uses Web Audio. CSS and classic JavaScript live inline. Keep the script in the gameCode element. The original background is bay.png.
- localStorage.longway holds one saved gift on the current browser. Downloaded gifts include the text as readable base64 data. Keep customer details out of analytics. Render customer text with textContent. Use fictional stories in tests.

## Regression checks

1. Open the demo, enable audio, complete three games, read the letter and replay.
2. Create a gift with a train ride, an escape room and a piano lesson. Check the suggested games. Select another game in the library, edit the example and confirm the pinned selection survives.
3. Preview several game types and exit midway. Check the saved names, titles and letter after refresh.
4. Export a gift containing Unicode names and punctuation. Open the download offline. Confirm recipient mode hides creator tools and the final letter is intact.
5. Check phone width around 390 px and desktop. Test touch controls, the keyboard, long titles and narrow menus.

## Product direction

The goal is a self-service personalized gift business. Candidate improvements include better story matching, distinct game objectives, personal avatars, a storefront and private gift links with deletion controls. These are ideas for later decisions. No paid service is configured.
