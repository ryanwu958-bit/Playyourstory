# PlayYourStory

[playyourstory.org](https://playyourstory.org) runs on the playyourstory Cloudflare Worker. GitHub main is the production source. Cloudflare builds with `npx wrangler deploy` at the repository root. Both domain names use the same Worker. The www hostname redirects to the root so a buyer returns to the same browser storage after checkout.

## Files

The storefront and historical player assets live in `dist`. The Worker build in `build-stories.mjs` assembles the current editor, gift reader and game runtime into `.wrangler/story`. Edit the source modules and rebuild.

## Generated games

Each new stop needs a validated `composed` program. A failed design keeps the sender’s memory available for a retry or a more specific detail. Catalog entries remain available to open historical gifts and demos. Resuming an old draft preserves the words and photos but requires a generated game for each stop before checkout. The zero in the ID field of a composed plan allows it to travel in the existing gift format. It has no role in selecting the interaction.

### What changes when a memory changes

1. The first pass extracts the setting, characters, objects, physical relationships, distinctive details, emotion and remembered payoff. The text of the current memory provides the evidence for each action. Other games contribute only mode, control and central mechanic codes.
2. The next pass proposes six different decisions. `memory-audition.mjs` checks quoted anchors, filters duplicate ideas and ranks by fidelity, agency and variety. Three designers work in parallel. Each writes a closed data structure with one to five objects and two to five actions. Each object must participate in the action. An original 12×12 sprite can stand in for an unfamiliar object.
3. `memory-composer.mjs` checks the words, roles, counts, objects, source excerpts and control rules. `memory-world.mjs` gives moving objects state that can survive an action, including heat, tilt, liquid level, markings, position, visibility, possession and clothing. The same integrator drives the Worker, the preview and the recipient's game.
4. Each valid proposal runs through two physical experiments with different input. For a catch the Worker also checks a stationary plate. It then tries the real touch handlers with guided input and repeated taps at a fixed point. A failed guided run, success by repeated taps, or a conflicting control instruction sends the design back. These checks test reachability and selected failure modes. They cannot prove a game is fun.
5. An independent reader receives wordless motion descriptions, visible object codes, pixel drawings and simulated state changes. The reviewer compares that reading against the memory. The acceptance estimate gives 25% to memory-specific play, 20% to decisions and predicted enjoyment, 15% each to emotion and expected art, 10% each to physics and originality and 5% to clarity. A model-designed program requires at least 85/100, dimension floors and a reason for a repeated central mechanic. `X-Scene-Estimate` reports this editorial estimate. Actual enjoyment and visual recognition need human playtests.
6. A normal accepted design uses seven text calls. If necessary the Worker can request a corrected shortlist, or two new programs followed by another reading and review. The core estimate excludes writing, illustrations, image checks, transport retries and corrections. The new design path retains the existing budget limits.
7. `scene-editor.mjs` commissions separate distant scenery, middle-distance props and foreground framing in parallel. Each artist receives the setting, lighting, scene action and reserved play space. Two distant paintings compete. The other layers are cut out and stored with masks by `memory-planes.mjs`. The player renders them at different depths, keeps the route clear and matches separate sprites by name. Every object must pass a sheet check. The final three-layer scene is rendered with default characters, without labels, and graded on every action and the ending. Only a score of 85 or above with no conflicts, quality issues or outstanding repairs can proceed. A repaired object must pass both checks again.
8. `memory-continuity.mjs` reads the three accepted games together on the device. It compares central decisions, order, tone, recurring items and links to the letter. A completed gesture can put the right scarf on a character during travel or carry the player's actual drawing into the letter. Skipping a scene never earns a new drawing. The final pass leaves private photos and letter text on the device.

In the synthetic barbecue test, flipping the chicken twice leads into a moving catch. Release timing changes the landing, the plate can miss and the dog takes off from the actual catch point. An explicit theft of the loaded plate differs from taking only the food. Another memory in the same setting can call for sneaking a bite when the cook looks away, or holding a wing over the heat and reserving it at the right time.

In a drawing memory the traced path can be a star, heart or crescent, with the mark appearing on the named surface. When a lost item is found under a backpack, the cover must move and the item must be pulled free. A search with no discovery keeps the item missing.

When a sender previews a different design for the same words, the editor keeps its artwork separate until the sender chooses it. Dropping a preview also disconnects its late artwork. Closing an older gift or dismissing a preview leaves the previously accepted pictures intact.

### Mandatory generation and review

The production Worker only accepts a new game from `composeMemory`. All three proposals must return, and the selected proposal must compile, pass the control tests and receive an independent reading and passing verdict. An unsuccessful first round may receive two model-written repairs. No locally generated program is returned or used as a seed. The historical offline tests can still import the previous algorithm, which is omitted from the Worker build.

A successful plan carries an integer `review` score of at least 85. The Worker returns matching `X-Scene-Estimate`, `X-Scene-Source: ai-reviewed` and the reviewing model name. These are editorial scores, not human ratings. An upstream 429 returns no plan. `X-Scene-Availability: provider-quota` distinguishes an exhausted provider account from temporary capacity, visitor throttling and the site's daily allowance. Quota and safety responses never unlock an alternative game.

The trial and the three-stop editor require the generated artwork and the final frame verdict before showing a playable design or accepting a new stop. Opening another memory does not skip review. The editor checks the stored review markers, body, stage and complete cast again when resuming a draft and before checkout. These checks are client-side because checkout receives encrypted gift data. Older purchased gifts continue to open. Earlier unapproved drafts keep their text and need a new design.

### How to verify changes

Use Node 24 at the repository root. Run `node build-stories.mjs` first and repeat it after editing the generator or the player. Run `npm test` for the full offline suite, `npm run test:composed` for the Worker and generated player, and `node test-memory-score-play.mjs --stress` for a broader input sweep. Use `node test-memory-score-play.mjs --matrix` for 309,600 control, geometry, timing and device combinations. Add `--logic` to skip drawing inside the large sweep. Use `node test-physics-play.mjs` for 52 release timings through the entire input and drawing path. Set `FIRST` and `LAST` to run a range of cases. The Worker tests use scripted provider responses, synthetic memories and in-memory SQLite. Historical fixtures call `replayRecordedDesign` directly. There is no HTTP parameter that selects that replay path.

`npm run exam` requires an authorized API key and makes paid calls on invented memories. Review the actual actions as well as the checks. A benchmark can spot an absent object, a switched role or a changed ending. Visual fidelity and difficulty still need to be checked in the player. For release verification, use synthetic text in the production preview. Check that the background fills the frame, all active objects are legible and the remembered ending survives play. Branch previews deliberately disable the provider.

The instructions below on numbered activities document the older gift formats and their test fixtures. They are retained so previous recipients can still play their gifts.


## Flight artwork

The player keeps the 600 × 360 game coordinates independent of the canvas buffer. The buffer follows the display density with a pixel limit for mobile devices. The same pilot, companion and badge artwork runs in the game, previews and new downloads. The three-stop map uses crosswind.webp at scenery index 65. Keep this file in the preloader and the offline export alongside both flight backgrounds. Test the map on narrow displays, with long stop names and with reduced motion enabled.

The opening scene (`prologue` in pixel-flight.js) sets up the letter. It is too dark to read, three lights are out, and each game brings one back. `gloom` draws the darkness, and `landing` lifts it a third at a time as the lanterns arrive. The scene names both people and, when every memory has a place, all three places. Skip intro is always available and a replay goes straight to the map.

Characters and companions are plotted on one integer grid in `castSprites`. One sprite pixel is one playfield unit at scale 1. Finished frames are cached. Keep the `fly`, `friend`, `ropeHands` and `bust` signatures stable because the games call them directly. The storefront sprites and the animated layer over each painting live in dist/critters.js. Its light positions were traced from the paintings, so update them when a painting changes.

## Night, lamplight and scene changes

`gloom(level,pools)` draws the darkness in ten stepped levels. `nightCell` is one playfield unit on a desktop with a fine pointer and eight or more cores, and two everywhere else, which is a quarter of the work on a phone. Each pool is `[x,y,radius,strength]`. It clears the cells the last pass lit before adding the new pools, so keep that step when changing it. `lampReach` asks the same question for anything that should only exist in the light. `nightLife` uses it for the warm wash on the boards, the two moths, and whatever falls through the lantern light: snow in Snowfall Village, petals, leaves or dust elsewhere, and fireflies in the two warm worlds. `farLamps` thins the dark over the lamps painted into each world, from `sceneSets[place].lamp`.

`inLamplight` draws one figure alone on a sheet that shares the screen's pixel grid, tints it warm on the lantern side and cool on the far side, and sets it back in place. It falls back to a plain draw wherever a second canvas is unavailable.

`nightStars` and `handwriting` are drawn on the screen, not in the scene, so the camera can move beneath them. Both fade as the town lights up. The name on the opening frame uses the handwriting font and waits until it has loaded.

`keepScene` opens a story beat through a ring of light. The map, the landing and the letter keep their cloud pass or their continuous shot, a game still starts with a quick fade, and reduced motion skips all of it.

The gift page waits under a dark sky with one lantern (`.waiting` in flight.html). The sealed and error cards share that backdrop.

## Storefront artwork

`artwork.js` draws every `canvas[data-art]` it finds, including ones stamped later from the landing template. `card`, `moment` and `fix` are the three scenes under “Give it like a real gift”. `horizon` is the night village above the footer: its roofs carry snow only in the Christmas season, its lanterns come on when it scrolls into view, and it stops when the page is paused. It also watches for two moments. When a `.scene-studio` panel turns busy with a status line, a small diorama builds itself under it for the length of the design wait. When a panel becomes `.gift-ready` on the way back from checkout (`#return`), sky lanterns rise over the page once. The six world cards start unlit and come on the first time they are scrolled into view. Styles are in `artwork.css`. The footer tag stays a bare `<footer>` because the recovery test looks for it, so its night styling hangs on `footer:has(canvas.horizon)`.

The occasion pages and the not-found page carry no scripts, so they use still exports of the same pictures: `pages/night-village.png` behind the footer, `pages/gift-card.png`, `gift-moment.png` and `gift-fix.png` in the gift cards, and `pages/balloon.png` adrift above the not-found heading. When a scene in `artwork.js` changes, open a page holding its canvas with reduced motion on, save the canvas as a PNG and replace the file.

### Quiet layer (`dist/calm.css`)

`calm.css` loads last on the storefront and only removes things: pill chips become plain words with a small dot under the chosen one, links lose their underlines until hovered, heading accents stay upright, and hover lifts are off. In the gift editor it hides helper lines that repeat what the controls already say, turns the letter box into a plain text area, and unboxes the "You two" step. It adds no markup and no script, so deleting the one `<link>` in `index.html` restores the earlier look.

After a game is designed, the same file puts the game's name first, then Use this game, then "Edit the details", and keeps the fine-tuning controls (instructions, drawn object, the two lines, the likeness check) folded until that disclosure is opened. It is CSS `order` and `:has()` on `.scene-draft` only; `scene-editor.mjs` is untouched, so a new control added there shows under the fold unless it is given its own rule.

The gift loading, countdown and help screens in `flight.html` sit on `dist/night-lake.webp`, a painted night lake seen from a dock. It lives outside `dist/pixel/` because the tests count the paintings in that folder.

Figures on the landing boards and in the memory cards are smoothed with the same Scale2x pass as the intro (`rounded()` in `pixel-flight.js`), and a won game sends two light rings and a few climbing sparks out from the lit lantern.

## What they keep

The letter page ends with "Yours to keep". `keepsakePrint()` in `pixel-flight.js` paints one 1200 × 1800 picture (a 4 × 6 print): the reunion scene from `landing()` drawn off screen with all three lanterns lit, the letter, the letter's photo if there is one, the memories and the day it was opened. `makeKeepsake()` shows it and offers the share sheet on phones (Save Image) or a download. It is drawn in the page, so offline copies make it too. A long letter is never cut: the picture goes from 3:2 to 2:1 to a strip, and the memory rows drop to titles, before the type goes below 26 px. Lines never start with closing punctuation, which matters for Chinese and Japanese letters. The recipient can also save the whole gift as an offline file from the same place.

- `keepsakeWallpaper()` paints a second picture for a lock screen (1170 × 2532): the same scene with the sky carried up and the water carried down in the scene's own colours, the name and the date. The letter is left off on purpose, because other people see a phone. It is painted together with the card, so saving it is one tap.
- The same picture is shown to the sender on Check and send once the gift is complete ("What they keep"), from their draft. The preview lends the scene a finished route, because the editor has none.
- `keepsake()` is already the name of the charm painter in the player. The picture's functions are `keepsakeScene`, `keepsakeLines`, `keepsakePrint`, `makeKeepsake`, `keepsakeCard` and `keepStyle`. None of them uses a top-level `const` or `let`, because a gift can start before the end of the file has run.
- Its styles come from `keepStyle()`, placed at the start of the page's markup. The tests read everything after the last `</style>` as content, so no style block may sit inside the content.
- The first time the letter opens, the letter stands alone for about two seconds before the keepsake, the album and the buttons arrive (`.first-read`, skipped with reduced motion).
- A gift that has been read leaves a fingerprint in `localStorage` (`pys.read.<hash>`, no words). On a later visit the opening card says "Welcome back" and offers "Open your letter" beside "Play again". The storefront demo and the sender's preview never set or read it.

Other small things from the same pass: the look editor keeps a mirror of the whole character in view while you scroll its options (`#lf-mirror`), hair choices show the full figure, the flight between memories says how many lights are home, and "Give it like a real gift" has a fourth drawn scene (`scenes.keep` in `artwork.js`).

## Checkout

One game costs $13.99 USD before applicable taxes. Managed Payments is configured on the Stripe Payment Link. Checkout sends the random order ID as client_reference_id. A signed event marks a matching order paid once. The redirect alone cannot unlock a gift. Buyer names from the game, memories, and letters never go into Stripe metadata.

The D1 binding is DB. The schema in orders.sql has already been applied to the production database. Use a separate D1 database for local development. Run npm test on Node 24 for local verification without payment credentials. Keep signing secrets in the Worker’s encrypted secret settings. Never commit a credential.

Use Stripe snapshot events checkout.session.completed and checkout.session.async_payment_succeeded for https://playyourstory.org/api/stripe/webhook. Set the matching signing secret as STRIPE_WEBHOOK_SECRET. In test mode, visit /?sandbox=1#create to exercise checkout. Ordinary visitors only see the preview. Use /?sandbox=0 to leave test mode. The link should redirect to https://playyourstory.org/#return. Only distribute links made by the editor, never the bare Stripe URL.

After merchant activation and sandbox verification, replace the payment link URL, payment link ID, mode and signing secret with a matching live set. Verify pricing, tax treatment, and business details before accepting sales. Use one item with a fixed quantity of one. Keep discounts and shipping disabled.

## Photo matching, free edits and opening times

`look-design.mjs` serves `/api/look`. It sends one photo to the AI service and returns wardrobe numbers only. The option lists must stay in the same order as `crewLimits` in pixel-flight.js, and `test-look.mjs` checks this. `PYS_LOOK_DAILY_LIMIT` caps daily photo matches (default 200). `PYS_SCENE_DAILY_LIMIT` caps daily AI calls for games (default 300, about five calls per game).

`/api/revise` replaces a paid gift's encrypted copy or sets its opening time. It needs the edit code kept in the buyer's browser. The Worker creates the `gift_extras` table on first use. Orders placed before this release have no edit code.

`gift-card.js` draws the printable card in the browser. Its airmail edge, the ribbon on the photo and the small lights beside the code are stamped on whole pixels in the colours of the chosen look, so they print as crisply as the code. Keep the margins beside the names clear. `qrcode.js` is qrcode-generator 2.0.4 (MIT).

The homepage follows the calendar. Preview another season with `/?season=christmas`, `valentine` or `everyday`.

The support address on the site is support@playyourstory.org. Turn on mail forwarding for it before release.

## Player checks

Run `npm test` on Node 24. The suite uses the distributed player and needs no API keys. The arcade checks drive the games with synthetic taps, releases, drag paths and a simulated clock. Some legacy tests exercise the old alternative timing mode internally. That mode is absent from the player controls. The route tests exercise touch and keyboard input, both balloon flights, the score on the landing and letter, skipping, and replay. The gift tests include the new games and original game IDs, all six destinations, the encrypted order snapshot and self-contained offline player.

Before publishing a player change, try a sample gift on a phone and a desktop. Watch a tutorial before playing. A basketball attempt should be possible at any point while aiming, a missed note should travel below the piano keys, and flying again should start with an empty score. Keep old stop IDs stable when adding games.

## Previous gift templates

`scene-play.mjs` supports earlier gifts with 40 templates on one shared run (three waves, combos, one to three stars, a best score kept on the device). `scene-art.mjs` prepares the props and people, then calls `remaster`. The twenty-six newest (stack, merge, slice, climb, rhythm, match, fish, drive, ski, beat, simmer, maze, rally, glide, snap, trace, dance, row, sneak, pour, echo, dash, balance, dive, herd, tend) are chosen with `play` on a catalog plan. `vigil` never fails and never celebrates. `node test-new-scenes.cjs` checks that each can be won, that doing nothing or tapping at random never wins, that a mistake costs points, and that every frame draws.

## How hard the games are

Start with `node build-stories.mjs`. Then run `MODERN=1 SEED=7 node tools/difficulty.cjs` to test the current games. Omit MODERN to check older gifts. For repeatable comparisons, add `JSONL=1`, test more than one seed and compare the distributions of first-star and three-star scores. The five input patterns include perfect bot input, two levels of intermittent bot input with stray taps, random gestures and center taps. These are simulations. Human testing still matters, especially for comprehension, timing and touch accuracy.

For most scored games, each slip costs a combo and roughly a fortieth of the first star. Memory matching charges 15 points for a missed pair the player has seen. Missing an object on the search board costs 10 points. A few mechanics allow free misses. After a missed first star, the next attempt asks for 75%, then 55%, then 40%. Runs get shorter from the third attempt. In a quiet memory the player can advance without a grade, score or leaderboard.

`simmer` is the game for a pot shared at the table (hotpot, shabu-shabu, fondue, a stew or curry on the stove). Pieces go in from three plates that cook at different speeds, each with its own ring, and come out while the ring is in the gold. Each piece is worth more for every other piece cooking beside it, the flame flares from the second wave and a plate turns gold now and then in the third. The pot is split red and white when the memory says hotpot and holds chocolate when it says fondue. `playableDraft` in scene-design.mjs sends such a memory there when the design chose the old stirring puzzle (75), a recipe or a borrowed template. A theft at that table stays `guard`.

`maze` is for being lost: a tap or swipe chooses a way and the two of them run to the next turning, fog hides unwalked ground from the second wave, and an arrow points to what they are looking for. `playableDraft` sends "we got lost" there when the design chose an older catalog puzzle. `rally` is for anything sent back and forth (tennis, badminton, catch): every return in a row is worth more, the other one never misses, it curves from the second wave and there are two in the third. `glide` is for being in the air: a tap lifts, letting go sinks, and the gaps move and the wind pushes in the later waves.

`snap` is for taking pictures: slide the frame over things that will not sit still, shoot when one sparkles, and each wave has only so many frames. `trace` is for one careful line (a constellation, a signature, icing): drag from the glowing star through each in turn, and drifting off the dotted line breaks it. `dance` is for dancing: arrows reach a ring on the beat, a swipe that way makes the two of them dance it, and a hand means hold still. `row` is for a boat with two oars: left, right, left, right keeps it moving, strokes too close together only splash, and two on one side drift it round the rocks. `sneak` is for trying not to laugh or not to be caught: hold to let it out while the cat sleeps, let go when its ears go up, and a laugh held in too long bursts out by itself. `pour` is for a drink poured for each other: hold to pour, let go as it reaches the dotted line, one pour per glass. `echo` is for something the two of them know by heart: four pads light up in order and are tapped back, and each run right makes the next longer. `dash` is for running and jumping: the two of them run by themselves, a tap jumps a hurdle, a second tap in the air clears water or two hurdles, and nobody jumps under a low sign. `balance` is for carrying something that could fall: a pile on a tray sways when the tray moves, the other one tosses each new piece to a ringed spot, and a taller pile forgives less of a jerk. `dive` is for swimming and diving: hold to go down, let go to come up, deeper things score more, the air runs down under water, and from the second wave jellyfish drift about. `herd` is for rounding up animals: they run from the player, so the player gets behind each one and walks it through the gate before it wanders off the other way. `tend` is for looking after plants: each pot dries at its own speed, a tap waters it, and it flowers only while its gauge stays in the green band, so the player keeps three to five going at once through hot spells and showers.

In the standard arcade games, the player sees a notice as each star is earned. The last six seconds of the final wave pay double unless the game disables that bonus.

`node tools/playable.cjs` checks that no game strands a player: it prints the seconds to the first point, the longest stretch with none and the points in each wave. It found ledges out of reach in `climb`, which now puts each ledge within one jump of the last.

No new memory is given one of the 206 older catalog games. They ran on their own rules, outside the shared run, with no waves, no goals and no way to fall short, and they stay in the player only so that gifts already made keep opening. The designer still names one of them, because the activity carries the place and the look, and `scored` in scene-design.mjs sends every one to the tested game with the same verb (tennis to `rally`, darts and hoops to `aim`, a photo to `snap`, ramen to `simmer`, the piano duet to `rhythm`, folding paper to `trace`, the grill to `simmer`, which cooks over coals on a grate when the memory is a grill, a barbecue or skewers). A rescue, a theft or a share that the planner verified keeps its own tested game. Whatever is still an older game at the end of `playableDraft` becomes the quiet game (`vigil`) when the memory is quiet, tender or sad, and otherwise its tested game; the late call (104) and the shared blanket (105) are always the quiet game. `node test-ways.mjs` checks all 206. The storefront no longer offers a ready-made older game when a design does not come back: the memory is kept, the button tries again, and the simple hold-to-stay version made from the sender's own words is still offered.

## The memory in play

The saved plan records the edition. Edition two checks who did what, which object they used and how the event ended. A new interaction must honor an explicitly selected way to play. Keep inferred roles and art choices separate from the sender’s edits. Verify that appearance and controls survive reopening, link encoding and the standalone download.

Use `node tools/memory-bench.mjs circuit` to check the pet chase against paired stories. For example, chasing a dog around a chair and sharing food beside a sleeping dog use different inputs and outcomes. An edition two kitchen asks for its own ingredients in order. At a grill or shared pot the same food may appear in different serving sizes, with dots indicating its cooking time. A bicycle ride uses moving pedals with the remembered destination in view when available. Searching for a lost object only reveals it when the memory says the search succeeded. A pair of knocks through a shared wall preserves the two counts and their pause.


`taleOf` in scene-play.mjs breaks the sender's own memory into lines, and the shared run shows one before each wave and the last one on the score card. It only breaks a sentence at a comma or a word like "and" or "until", it never writes anything, and a memory with no turn in it is shown whole at the start. A tap turns the page. Trips, quiet nights and multi-step games already use the sender's words and are left alone. The demo stays wordless. The player still gets the whole memory, with its highlight, after the game. The editor lists the same lines under the goal so the sender can see them before saving.

The shared run also taps the phone on a score, a miss, a new wave and each star where the device supports it. Reduced motion turns this off.

`playAs` in scene-editor.mjs lets the sender switch a designed game to another way of playing it (Way to play). Only the template changes. The title, lines, place and props stay, so no new design request is made. Games built around one event (a chase, a recipe, a rescue, a quiet night, a mishap) offer no switch. `node test-ways.mjs` checks every pair. Pace now applies to every template. Rounds is only shown for the older catalog games that still use it.

## A stage painted for the memory

After a plan is ready, `paintStage` can request a backdrop for the place. The player draws people, action, targets and props on top. When an interaction owns a foreground prop, the prompt asks the painter to leave room for it. For example, a chase around a yellow chair should have one chair in play. The editor consults the actual game for its art needs. Some games only need the place, others use one main subject or a cast. The one-memory demo requests at most the background and the main subject, with no repaint loop.

The editor associates the painting with the exact source words and keeps the design usable while the image finishes. It shrinks a stage to 900 by 540 and limits it to 110,000 bytes. If generation is unavailable, the game can use its built-in scenery. The player also supports partially painted scenes, such as a bicycle route with the painted horizon above its scrolling road.

A gift link carries up to three stages after its four photo slots (`dist/flight-links.js`), and one last part with the small painted pictures, so a sealed gift can now be 1,840,000 characters (`MAX_BOX` in `worker.js`, `dist/gift-vault.js`). Older links with four slots open as before.

### The things of the memory

On for everyone. Open the site once with `?paint=off` to turn it off in that browser, and `?paint=all` to turn it back on.

1. **The director** (`action: "cast"`, a text model, `director` and `castResult` in `scene-design.mjs`). It is told the memory, the game that was chosen and the main object. It returns the main object, up to five more things from the memory to play with, up to seven small decorations with a motion each (`hang`, `corner`, `cross`, `float`), what is in the air (`steam`, `snow`, `petals` and so on), and one harmless thing that got in the way in that moment, which the catching and slicing games use as the thing to dodge in place of the cactus ("Dodge the foam!"). Each is a name and a one-line look.
2. **The painters** (`action: "sprite"`, the image models, `spritePrompt`). The editor asks for every thing at once, one request each, fifteen at most: the main object (kept largest, because games draw it largest), four more things, the thing to dodge, up to three pieces of the game's furniture, and the decorations. A painter sees one name and one look, never the memory, and returns the object alone on flat magenta (almost nothing in a memory is magenta, while leaves, food and water would vanish on green or blue). A picture that fails or does not pass the check is asked for once more.
3. **The cut-out** (`cutOut` in `scene-editor.mjs`, in the browser). It takes the flat colour away from the edges inwards, with its shadows and gradients when it is a strong colour, refuses a picture whose edges are not one colour or whose object is too small or fills the frame, and keeps the rest as a small PNG with a dark outline. A refused picture is dropped and the library drawing stays.
**The game's own furniture.** A game is only its rules: what it used to draw for itself is painted for the memory as well, piece by piece. `castParts` in `scene-design.mjs` lists, per game, the pieces it has and what each does (`catch`: the basket the two of them carry and the cart they empty it into; `simmer`: the plates and the two bowls; `share` and `guard`: the plates; `aim`: the baskets; `match`: the card backs; `tend`: the flower pots; `mishap`: the tipping board, laid from short painted pieces, and what it rests on). The director names the real object from the memory or its place that does each job (a laundry basket, a desk drawer). `partShapes` tells that piece's painter the one shape that fits where the game draws it. The picture is kept with role `part` under the name of its place, and the game asks for it with `k.part('basket')?.(x,y,width,height)`, which draws it into that box and answers false while there is no picture, so the game draws its own shape. A game not listed yet still draws its own furniture; adding one means a line in `castParts`, a shape in `partShapes` if it is new, and that call around the game's drawing.

**Size.** A memory carries up to fifteen pictures in 45,000 characters. `palettePNG` in `scene-editor.mjs` writes each as a PNG with a palette of 63 colours, a third of the size of what the canvas writes, so a picture is 96 pixels (the main object 128) where it was 48. A browser without `CompressionStream` gets the canvas PNG and a smaller picture.

**Review in the gift editor.** The client waits for artwork to load, then makes a separate rendering of the opening, play and ending. For sequences, it uses each step in order and includes the ending when there are only two steps. The renderer suppresses text, uses default characters, omits the sender's photos and skips a sheet with an empty frame. One request to `/api/review` carries a three-frame JPEG with the source words and object names, subject to the consent check. This check concerns the editor's own generated artwork. Imported images, stale previews and hand edits stay out of automatic review.

The reviewer can flag a mismatch in the event, actor, place, quantity, sequence or ending. The editor then asks the sender about that part. For an approved request to fix a silhouette, cutout, contrast or style, the editor can redraw up to three pieces once. It checks that the same words, design and artwork are still current before applying any repair.

**Who paints what.** One painter makes the place. Nearly every other painter draws something the game is played with: the main object, up to eight more things, the thing to dodge and up to three pieces of the game's furniture. At most two extras move through the place (a cat, a paper plane); nothing is painted just to stand in the background.

**Played with the memory's things.** Decorations fill the room, but a game feels full when its own pieces are the memory's. The tipping board (`mishap`) is the first rebuilt this way: three painted things at a time drop onto the board from above and are saved by rolling the main object over them, each saved thing flies to a pile beside the player on that side, and from the second round the thing that got in the way lands on the board too and knocks the object back. Its rules are unchanged (tilt, roll, do not fall off); with no pictures it falls back to stars. The director is told this in `castWays.mishap`, so it names five things that could fall there.

Twenty-three more games are played this way. Their rules, speeds and scores are the ones that were tested; what changed is what the player sees and wins. Three small tools in `scene-play.mjs` do it:

- `playPics(k)` is the memory's things as pictures: the painted ones, or else the library's other things for this memory. A game shows them in turn wherever it used to show a star, a note or the main object again.
- `haulOf(pics, spots)` keeps what was won in sight. Each thing flies from where it was won to a pile, and the piles grow through the run.
- `trailOf(pics)` is for games on the move: what is picked up follows whoever picked it up, in a line.

| Game | The memory's things are | What is won |
| --- | --- | --- |
| `beat` | what waits at the gold arc | piles beside the two of them |
| `echo` | the four pads (the main object and three things) | the run just tapped, in piles |
| `balance` | each piece tossed onto the pile, with the next few in a heap by the tosser | the bottom piece is set down once the pile is full |
| `stack` | each row of the tower, a different thing | the tower itself |
| `climb` | what waits on the ledges | a line behind the climbers |
| `glide` | what floats between the posts | a tail like a kite's |
| `dash` | what waits along the path; the bother lies where the water was | a line running behind |
| `dance` | what each arrow brings | piles on the floor round the dancers |
| `rhythm` | the notes | piles over the players |
| `pour` | what stands beside each glass | along the counter |
| `sneak` | a heap under the one who must not notice | piles beside the two of them, one thing per laugh |
| `rally` | three targets on the court (each worth half a star's bonus) | piles in the corners |
| `trace` | the points of the line | piles beside the two of them |
| `snap` | every subject, no two the same, and one more of them | the album |
| `maze` | what waits down the side paths | a line behind the two of them |
| `fish` | what swims under the water and what is pulled out | a pile on the dock |
| `dive` | what lies under the water; the bother drifts where the jellyfish were | a line behind the diver, then into the boat |
| `row` | what floats down the river | a line behind the boat |
| `aim` | what is tossed, one thing after another | a pile on the floor under the baskets |
| `herd` | what runs loose on the field | the pen |
| `ski`, `drive` | what is picked up on the way | the score |
| `claw` | every prize in the machine | the prize |

More furniture is painted too (`castParts`): the rows of `stack`, the ledges of `climb` and the walls of `maze` are laid from `plank` pieces, the posts of `glide` are stacked from `post` pieces, `balance` carries a painted `plate`, `dash` jumps a painted `hurdle` and ducks a painted `hang`, `rally` sends a painted `ball`, `sneak` has a painted `watcher` on a painted `stand`, and `dive` has a painted `boat`. A piece that matters for play (a wall, a ledge, a post) keeps a plain dark shape under its painted pieces, so the game reads whatever the painter drew. On a painted place `rally`, `glide` and `dash` no longer cover the floor with their own court, grass and path. These games keep nothing standing at the back (`row: []` in `castSpots`), because their things are in play.

Without painted things or library things, each of these games looks as it did. `node test-new-scenes.cjs` runs them that way, because Node has no pictures.

4. **The checker** (`/api/check`, `cast-check.mjs`, a model that reads pictures). When every painter has answered, the editor puts the cut-out pictures on one numbered sheet (`sheetOf`) and sends it with their names and the memory. The checker answers with the numbers that should be painted again and why: `wrong` (not the named thing), `cut` (leftover background, or part of the object eaten), `text`, `person`, or `scene`. Those are painted once more and looked at once more, and one that still does not pass is left out. The check fails open: no answer, an error, or a complaint about more than half the sheet changes nothing. It has its own model list (`gpt-6.2-sol`, then `gpt-5.4-mini`), so a model that refuses pictures here never changes which model designs the games, and its own limits (60 per visitor in ten minutes, `PYS_CHECK_DAILY_LIMIT` a day). The answering model is in the `X-Check-Model` header. `test-check.mjs` covers it.

The pictures are kept on the memory as `cast` (`of` the words, `way`, `object`, `air`, `parts`). In the game the main one replaces the library object everywhere, the other things come first wherever a game shows the memory's things (`castProp`, `castOf` in `scene-art.mjs`), and the decorations go where each game has room (`castSpots`, `castDressing`, `airFx` in `scene-play.mjs`): hung on threads, standing near the camera, crossing the floor behind the players, drifting in the air. A game that draws no ground line hangs the things that would have crossed it. A line at the bottom of the page (`tray`) says what is still being painted for which memory after the sender has moved on.

The picture limit a day is 3,000 and a network may make 240 requests in ten minutes, because one game now asks for up to twelve pictures.

In the editor the sender can choose any one picture and have it painted again or left out (the painter's brief for each stays in the draft for that, and does not travel with the gift). The saved memory shows the pictures in a row under its game. Under the name of a newly designed game, above Use this game, one line shows the painted place and things and how far the painters are (`showPainted`); the controls for them are with the folded details. A gift carries at most twelve pictures and 45,000 characters of them for each memory, so the fullest gift there can be still fits its link (`castRoom` in `dist/flight-links.js`, and the same limit in `cast.set`). On a painted place the score bar takes the place's colour (`stageTint` in `scene-play.mjs`). The painted object is also the memory's stamp wherever one is shown: on its card, on the lantern above the letter and in the list of memories (`stampInk` in `composeScene`), and the painted place is behind the memory's card after its game.

### Going on while a game is made

A sender no longer has to wait on a memory's page for its game. While the game is being designed the skip button reads "Go on to memory 2 while this is made". If they leave, the request is not cancelled (`away` and `gone` in the editor's `request`): when the game arrives it is kept for that memory (`keep` in `build-stories.mjs`, which checks the words have not changed), and its place and things are painted (`paintAfter`). The line at the bottom of the page follows it: making the game, painting the place, how many things are ready, ready. If the designer needs one more detail or the game could not be made, the line turns red and leads back to that memory. A sender who comes back early finds the page waiting for the game, and it appears there when it is ready. A game kept this way was not looked at first, so the memory shows it with Redesign beside it, as any saved game does.

`wrangler.jsonc` now sets the daily request, picture and visitor limits (`PYS_SCENE_DAILY_LIMIT`, `PYS_PAINT_DAILY_LIMIT`, `PYS_VISITOR_LIMIT`).

## Drawn objects

When the library has no picture for the thing a memory is about, the designer draws it as a 12 by 12 grid (`item: memento` with `illustration.icon`). The ten arcade templates accept it now, as well as the event games that already did, so Way to play offers all fifteen. A second drawn object (the supplementary icon of a game whose main thing is in the library) joins `kit.bits`, so the templates that scatter, hide or reward the memory's things use it.

The editor shows the drawing under the goal. Redraw sends `action: "draw"` to `/api/scene` with the memory, the object's own words as `focus` and the last grid. It costs one model call, counts against the same visitor and daily limits, and returns only a grid, checked by `drawnRows`. Touch it up opens a 12 by 12 grid with the same sixteen inks, so the sender can fix a square or redo it. Draw it yourself is offered when the main thing came from the library and the template can show a drawn one. It opens on a sketch of the library picture, read back from the canvas as twelve rows of the sixteen inks, so there is something to change. It replaces the library picture only once the drawing passes the same checks, and Use the original puts it back. None of this needs a new design. `node test-drawn.mjs` covers the request.

Edit the details also lets the sender set the Setting (any scene), the Time of day, the Weather and the Object picture (any library item). Each change is checked by `show` and put back if the template cannot use it. `test-ways.mjs` draws every option.

The sky can be `fog`, and only when the memory says fog, mist or haze. `groundLines` sets or clears it. A word joined by a hyphen ("off-key", "phone-free") is never drawn as an object.

## Recorded design fixtures for previous gifts

`scene-design.mjs` turns one memory into a plan. In order: a brief finds the heart (who did what to whom, and how it felt) and compares three concepts; a director picks the interaction; a reviewer hides the captions and asks whether the two people would recognize the moment, and can send it back once with the reason; a last pass edits the captions. Plain code then checks every claim against the sender's words. An unusual memory gets a simpler true scene, never an empty result.

A memory without one specific detail is held back. The sender gets one question and three example answers to react to, and there is no skip. `rule` is what makes a scene theirs: a third person who was there, what the spill landed on, shaky hands, a speech cut short, the kindness that made a dog follow, the hours someone drove. Every part is quoted. Someone who has died is never staged.

After each preview the sender answers "Is this the two of you?". The counts are `fit_yes`, `fit_almost` and `fit_no` in `pys_funnel`. The share of `fit_yes` is the number to improve.

`vigil` is for staying with someone. `mishap` is for things that went wrong. A `journey` can have a `pursuer`. Each needs proof in the sender's own words.

Requests use `gpt-6.2-sol`, then `gpt-6.1-terra`, then `gpt-5.4-mini` if one is unavailable. `PYS_MODEL` on the Worker puts another model first for designing a game; it is set to `gpt-6.2-astra` in `wrangler.jsonc`. The quick helpers (writing, a redrawn icon, the cast) keep `gpt-6.2-sol` first, because they have 24 seconds. Every answer names the model that gave it in an `X-Scene-Model` header. `PYS_SCENE_DAILY_LIMIT` caps paid requests per UTC day. Check the deployed value in `wrangler.jsonc`. Design, writing, art direction and retries share a counter. Image generation and checking have separate limits.

Use `npm run test:memories` for offline regression checks and `node tools/memory-bench.mjs check` for the paired story fixtures. These tests do not measure live model performance. The separate `npm run exam` requires an authorized budget and a configured `PYS_OPENAI_KEY` because it makes paid requests. When a customer's game misses the point, add an invented memory of the same kind to `eval-memories.mjs`. Never put an exam memory in a prompt. `eval-holdout.json` is for before and after comparisons only.

## Paint this moment

`action:'paint'` on /api/scene turns one memory into one picture with the Images API. `paintPrompt` in scene-design.mjs holds the rules: nobody and nothing the memory does not mention, no lettering, and never someone who has died. The sender can describe how the two people look. The result is resized by `preparePrint` and, only if the sender keeps it, saved in the memory's photo slot. Checkout, links and offline copies treat it as any other photo. `PYS_PAINT_DAILY_LIMIT` caps pictures per UTC day (60 by default).

The build fails if storefront text names the tools behind it. Keep the privacy page accurate about the outside service.

## Occasion pages, previews and sources

`site-pages.mjs` holds the pages with real addresses: one per occasion (`/christmas-gift`, `/valentines-day-gift` and so on), the not-found page, `sitemap.xml` and `robots.txt`. `build-stories.mjs` writes them and reads the price from `AMOUNT` in `worker.js`. They load no game code. Add an occasion by adding an entry to `pages` with artwork in `dist/pages` (a wide file and a `-s` file for phones). Every claim on a page must stay true of the product, and sample quotes come from `dist/flight-stories.js`. Never add ratings, counts or customer quotes that are not real.

`share.jpg` is the preview for the storefront and the occasion pages. `share-gift.jpg` is what a message app shows for a gift link, so `robots.txt` must never block `/flight`. Both, and the icons, are drawn by `tools/make-share-art.py dist` from the site's own paintings and fonts.

The Worker lets a browser keep a script or stylesheet for a year only when its `?v=` matches this build (`BUILDS`, filled in by the build). Paintings, fonts and icons are checked once a day, so a changed painting can take a day to reach a returning visitor. Pages always revalidate.

`pys_funnel` also counts which kind of link brought a visit (`src_search`, `src_tiktok`, `src_gift`, `src_page`, `src_direct` and others) and a checkout click (`buy_` with the same names). Only the name is sent. Occasion pages link to the editor with `?from=<page>`, and the line under a recipient's letter links with `?from=gift`. Tag a link you post with `?utm_source=tiktok`, `instagram`, `reddit`, `youtube` or `x` to see it in the funnel:

    SELECT day,stage,n FROM pys_funnel WHERE stage LIKE 'src_%' OR stage LIKE 'buy_%' ORDER BY day DESC,n DESC

Google Search Console has the domain verified by a TXT record in Cloudflare DNS, and `sitemap.xml` is submitted there. Do not remove that record. `dist/ca091de6629907ace3ed3dcfe8883674.txt` is the IndexNow key for Bing and the engines that share its index. IndexNow takes page addresses, not a sitemap. After adding or changing a page, open this address once for that page, with the page's own address after `url=`. An empty reply with status 200 means it was accepted:

    https://api.indexnow.org/indexnow?url=https://playyourstory.org/gift-for-dad&key=ca091de6629907ace3ed3dcfe8883674

`node test-site.mjs` checks all of this after a build.

## When a design fails

`scene_fallback` counts a session where a design request ended without a game. The `fall_` stages beside it say why: `fall_visitor` (too many requests from one network), `fall_daily` (the daily limit), `fall_busy` (the service was busy), `fall_timeout`, `fall_provider`, `fall_error`, `fall_invalid` (a design that could not be staged) and `fall_network` (the request never came back).

    SELECT day,stage,n FROM pys_funnel WHERE stage LIKE 'fall_%' OR stage LIKE 'scene_%' ORDER BY day DESC,n DESC

The repository configuration allows 240 requests per network per ten minutes. Set `PYS_VISITOR_LIMIT` on the Worker to change that. Worker logs are on (`observability` in `wrangler.jsonc`), and a failed design logs its reason and status, never the memory.
