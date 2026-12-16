# Prompt to continue adding dishes

Paste everything below the line into Claude Code, opened in this project folder.

---

Continue growing Dish Dictionary with new batches of dishes, the same way as before.

**Rules**
- Never include cow: no beef, veal or beef stock, and no beef in photos or stories. Keep it veg-first: vegetarian or vegan versions, and egg is fine.
- Write original recipes. Take only dish names from websites.
- The PC copy must keep working fully offline (opened from index.html). The phone copy is GitHub Pages at wolfer1729/dish_dictionary. Don't use Claude artifacts.
- Ask me before every `git push`.

**Before writing anything**, list all existing dish ids (`grep -ohE "id: '[a-z0-9-]+'" js/data/*.js`). Skip duplicates, including the same dish under another name.

**Each batch (about 40–90 dishes)**
1. Write a new file `js/data/india-more-N.js` or `js/data/world-more-N.js`, copying the format of the latest one. Use only valid values for course, method, technique, diet, taste and tags (see `tools/validate.js` and `js/core.js`). "shallow-fry" and "boil" are techniques, not methods.
2. Register the file like `tools/apply-batch11.js` does:
   - add it to index.html (before regional.js) and to the sw.js SHELL list;
   - bump `CACHE` in sw.js;
   - add it to the validator's file list;
   - add every new dish to a family in `js/data/regional.js`.
3. Run `node tools/validate.js .` until it prints NO ERRORS. Also check by hand:
   - gluten-free labels (granola, cornflakes, miso and semolina are not gluten-free);
   - high-protein only when a serving has 12 g of protein or more (`tools/hp5.js`).
4. Run `node tools/nutcheck.js . tools/out`. Add rows to `js/nutrition.js` for unmatched ingredients, and an `e:` per-piece weight for anything counted by number.
5. Run the browser tests (`e2e*.js`), `offline.js`, `mobile-audit.js` (360 and 412) and the dish-page audit. Update the README counts. Commit.
6. Photos:
   - Run `photos3.js` with only the new ids.
   - Check every photo on the contact sheets (`sheet2.js`). Reject anything that isn't the dish: people, places, buildings, ingredients only, brand labels, any meat or fish, and egg on egg-free dishes.
   - Remove rejects with the `b5fix2.js` template.
   - Run a file-name scan for meat and beef words, then commit.
7. Ask me before pushing.

**What to add next, in this order**
1. More Indian regional home cooking: sabzis, dals, chutneys, pickles, everyday breakfasts.
2. Quick weeknight vegetarian dinners from any cuisine.
3. Countries that still have only 1–2 dishes.

Stop at about 1,250 dishes and ask me whether to go on. On 2026-12-16 the app had 1,198 dishes from 123 countries. The last batches were 33 everyday Telugu kuralu, vepudu and pulusulu, then 10 garelu (`js/data/telugu-home-1..3.js`), each with Telugu text and an oil-free method (`nooil` / `te.nooil`). telugu-home-3.js also has a `PATCH` helper that gives older dishes extra search names (`aka`) and an oil-free method after they load. New dishes should follow that format.

**Second track: detailed steps + Telugu recipe text (the user asked for this on 2026-11-29)**
Already done: tappable ingredients with an ingredient guide (`js/data/ingredients-*.js`, `#/ingredients`), a Telugu switch for menus and labels (`js/data/te.js`, `js/i18n.js`, the అ/EN button), and the Chef's library (`js/data/chef-*.js`, `#/chef`, 95 preparations).
Progress on 2026-11-29: 86 of 512 Indian dishes done, in `js/data/detail-1.js` to `detail-6.js`. Run `node tools/detailcheck.js` for the current count.

**To continue this track, do the next batch (about 14 dishes) like this:**
1. List the Indian veg dishes not done yet (dishes whose id is not in `DD.DETAIL`). Pick well-known ones first. Next up: chilli-paneer, veg-hakka-noodles, dhokla, pani-puri, aloo-tikki-chaat, bhel-puri, misal-pav, rasgulla, jalebi, gajar-halwa, mysore-masala-dosa, rava-dosa, neer-dosa, puliyogare, tomato-rice, avial.
2. Print their current recipes: `node tools/dumpdish.js id id ...`.
3. Write `js/data/detail-7.js` (copy the format of `detail-6.js`): `DD.detail(id, { steps, te: { name, desc, steps } })`.
   - If a dish's English steps are short (2–3 lines), write new detailed `steps`: what to look, smell and listen for, the heat, how to tell it is done, and how to fix mistakes. Keep them consistent with the dish's ingredient list.
   - If the English steps are already detailed, leave out `steps` and write Telugu only.
   - Telugu steps are `[title, text, tip]`, one for each English step, in the same order. Add a Telugu tip wherever the English step has a tip. Technique links work in Telugu too: `[[tadka|తాలింపు]]`.
4. Register the file with `node tools/add-detail.js 7`. Then run `node tools/validate.js .`, `node tools/detailcheck.js` (it must say NO PROBLEMS), and the e2e and offline tests.
5. Look at one Telugu dish page on a phone: `DD_LANG=te DD_DISH=<id> node tools/mobile-audit.js ROOT OUT BROWSER 360 1 steps`, then open `tools/out/mob/360-steps.jpg`.
6. Commit, and ask me before pushing.
- New interface labels go in `js/data/te.js`. Check them with `node tools/uitext.js ROOT OUT BROWSER te`.
- When writing regex patterns into `te.js` with a script, check that the backslashes survive (`\d`, not `d`). This broke three times.

**Oil-free cooking (added 2026-12-16)**
- Explore has an **Oil** filter (no added oil / low oil / has an oil-free method), worked out from each recipe's ingredients by `DD.oilFlags` in `js/core.js`. The home page has an "Oil-free & low oil" tile.
- Dishes can have `nooil: 'English method'` and `te.nooil: 'Telugu method'`; the dish page then shows a "Make it without oil" box.
- The Chef's library has an "Oil-free cooking" section (`js/data/chef-3.js`) with Telugu steps (`teSteps`, `teWhat`, `teTips`, `teMeta`).
