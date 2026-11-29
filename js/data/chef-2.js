/* Chef's library, part 2: dressings & world sauces, stocks, doughs & kitchen basics, toppings, sides, ratios. */
'use strict';
(function () {
  const S_ = DD.chefSection, C = DD.chefAdd;
  S_('dressings', '🥗', 'Dressings & world sauces', 'డ్రెస్సింగ్‌లు & సాస్‌లు', 'Vinaigrettes, pesto, tahini, peanut, teriyaki, Schezwan and more: the sauces that make salads, noodles and snacks taste restaurant-made.');
  S_('stocks', '🍲', 'Stocks & broths', 'స్టాక్‌లు', 'Water makes food taste of nothing; stock makes it taste of something. Vegetable, mushroom and dashi stocks from scraps.');
  S_('basics', '🧑‍🍳', 'Doughs & kitchen basics', 'పిండ్లు & మూలాలు', 'Homemade paneer, curd, ghee, pastes, batters and doughs. The things good cooks never buy.');
  S_('toppings', '✨', 'Toppings, crunch & finishing', 'టాపింగ్‌లు & అలంకరణ', 'The last 10% that makes a dish look and taste finished: crunch, colour, fat, acid and fresh herbs.');
  S_('sides', '🍚', 'Sides that complete the plate', 'సైడ్ డిష్‌లు', 'Perfect rice, raitas, salads, papad, mash and garlic bread.');
  S_('ratios', '📐', 'Ratios & numbers chefs remember', 'కొలతలు & నిష్పత్తులు', 'Chefs cook from ratios, not recipes. Learn these numbers and you can scale or invent anything.');

  /* ---------------- Dressings & world sauces ---------------- */
  C('dressings', 'vinaigrette', '🫒', 'Classic vinaigrette (3:1)', 'వినైగ్రెట్',
    'Three parts oil to one part acid, plus mustard to hold it together. Once you know the ratio, you never need bottled dressing again.',
    ['about 120 ml', '1 week in the fridge', '5 min'],
    [[1, 'tsp', 'mustard', 'Dijon or any smooth mustard'], [2, 'tbsp', 'vinegar', 'or lemon juice'], [1, 'pinch', 'salt'], [1, 'tsp', 'honey', 'or sugar'], [6, 'tbsp', 'olive oil'], [null, '', 'black pepper']],
    [['Dissolve the salt in the acid', 'Whisk mustard, vinegar, salt and honey in a bowl. Salt dissolves in vinegar but not in oil, so it always goes in first.'],
      ['Whisk in the oil', 'Pour in the oil slowly while [[whisk|whisking]], or shake everything in a closed jar for 20 seconds. Mustard is the [[emulsify|emulsifier]] that keeps it creamy.'],
      ['Taste on a leaf', 'Dip a lettuce leaf, not a spoon: dressing tastes different on food. Adjust salt and acid.']],
    ['Variations: lemon-herb (lemon + parsley), balsamic, honey-mustard (1 tbsp honey, 1 tbsp mustard), Asian (rice vinegar, soy, sesame oil, ginger).', 'Dress salad just before serving; acid wilts leaves.'],
    'salad|nicoise|caprese');

  C('dressings', 'tahini-sauce', '🥣', 'Tahini sauce', 'తహీనీ సాస్',
    'Sesame paste whisked with lemon, garlic and ice water until it turns creamy and pale. For falafel, roast vegetables, bowls and shawarma wraps.',
    ['about 200 ml', '1 week in the fridge', '5 min'],
    [[80, 'g', 'tahini'], [3, 'tbsp', 'lemon juice'], [1, 'clove', 'garlic', 'grated'], [0.5, 'tsp', 'salt'], [80, 'ml', 'water', 'ice cold']],
    [['Mix tahini and lemon', 'Stir tahini, lemon, garlic and salt. It will seize and turn thick and grainy: that is normal.'],
      ['Whisk in ice water', 'Add the ice water 1 tbsp at a time, [[whisk|whisking]] hard. It suddenly turns smooth, pale and creamy. Stop when it pours like thick cream.']],
    ['Homemade tahini: toast 150 g white sesame until pale gold, cool, and blend 5 minutes with 3 tbsp neutral oil.'],
    'falafel|shawarma|hummus|sabich|baba|bowl');

  C('dressings', 'peanut-sauce', '🥜', 'Peanut (satay) sauce', 'పల్లీ సాస్',
    'Sweet, salty, tangy and spicy. For satay, noodle salads, spring rolls and steamed vegetables.',
    ['about 300 ml', '1 week in the fridge', '10 min'],
    [[100, 'g', 'peanut butter', 'or ground roasted peanuts'], [200, 'ml', 'coconut milk'], [1, 'tbsp', 'soy sauce'], [1, 'tbsp', 'lime juice'], [1, 'tbsp', 'jaggery', 'or brown sugar'], [1, 'tsp', 'red curry paste', 'or ½ tsp chili flakes'], [1, 'clove', 'garlic', 'grated']],
    [['Warm and whisk', 'Warm everything in a small pan on low, whisking, for 3 to 4 minutes until smooth and glossy. Do not boil.'],
      ['Adjust', 'Taste for balance: more lime for tang, sugar for sweetness, soy for salt. Thin with warm water.']],
    ['It thickens as it cools: loosen with warm water before serving.'],
    'satay|gado|spring roll|noodle salad|summer roll');

  C('dressings', 'pesto', '🌿', 'Basil pesto', 'పెస్టో',
    'Basil, pine nuts (or cashews), parmesan, garlic and olive oil. For pasta, sandwiches and drizzling on soups.',
    ['about 200 ml', '5 days in the fridge (oil on top), 3 months frozen', '10 min'],
    [[50, 'g', 'basil leaves', '2 big handfuls'], [30, 'g', 'pine nuts', 'or cashews or walnuts, toasted'], [1, 'clove', 'garlic'], [40, 'g', 'parmesan', 'grated'], [100, 'ml', 'olive oil'], [0.5, 'tsp', 'salt'], [1, 'tsp', 'lemon juice']],
    [['Toast the nuts', '[[toast|Dry-toast]] the nuts until lightly golden. Cool.'],
      ['Blend in pulses', 'Pulse garlic, nuts and salt, then add basil and pulse to a rough paste. Long blending heats and darkens the basil.'],
      ['Stir in cheese and oil', 'Stir in the cheese and oil by hand, plus lemon. Press cling film on the surface to keep it green.']],
    ['Indian twist: half basil, half coriander with a green chili and cashews.', 'When tossing pasta, loosen pesto with 2 tbsp of starchy pasta water, never heat it in a pan.'],
    'pesto|pasta|genovese|gnocchi|minestrone');

  C('dressings', 'teriyaki', '🍶', 'Teriyaki sauce', 'టెరియాకి సాస్',
    'Japanese glaze of soy, mirin and sugar. Brush on tofu, paneer, mushrooms, vegetables and rice bowls.',
    ['about 200 ml', '2 weeks in the fridge', '10 min'],
    [[100, 'ml', 'soy sauce'], [60, 'ml', 'mirin', 'or 3 tbsp water + 1 tbsp sugar'], [2, 'tbsp', 'sugar'], [1, 'tsp', 'ginger', 'grated'], [1, 'clove', 'garlic', 'grated'], [1, 'tsp', 'cornstarch', 'in 2 tbsp water']],
    [['Simmer', 'Simmer soy, mirin, sugar, ginger and garlic for 3 minutes.'],
      ['Thicken', 'Stir in the cornstarch slurry and cook 1 minute until glossy and syrupy. It will thicken more as it cools.'],
      ['Glaze, do not marinate', 'Brush onto food in the **last 2 minutes** of cooking. The sugar burns if it goes on too early.']],
    [],
    'teriyaki|donburi|bowl|tofu');

  C('dressings', 'schezwan-sauce', '🌶️', 'Schezwan sauce (Indo-Chinese)', 'షెజ్వాన్ సాస్',
    'The fiery red Indo-Chinese chutney: soaked dried chilies, garlic, ginger and vinegar. For fried rice, noodles, momos and frankies.',
    ['about 300 ml', '1 month in the fridge', '25 min'],
    [[20, '', 'dried red chilies', 'Kashmiri, soaked in hot water 20 min'], [5, '', 'dried red chilies', 'hot variety, soaked'], [5, 'tbsp', 'neutral oil'], [12, 'cloves', 'garlic', 'finely chopped'], [1, 'piece', 'ginger', '4 cm, finely chopped'], [2, 'tbsp', 'celery', 'finely chopped, optional'], [2, 'tbsp', 'soy sauce'], [2, 'tbsp', 'vinegar'], [1, 'tbsp', 'tomato ketchup'], [1.5, 'tsp', 'sugar'], [1, 'tsp', 'salt'], [0.5, 'tsp', 'Sichuan pepper', 'crushed, optional']],
    [['Make the chili paste', 'Drain the soaked chilies (keep the water) and blend to a smooth paste with 3 to 4 tbsp of the soaking water.'],
      ['Fry garlic and ginger', 'Heat oil on medium. Fry garlic, ginger and celery for 2 minutes until fragrant and light golden.'],
      ['Cook the paste', 'Add the chili paste. Cook on low 8 to 10 minutes, stirring, until it darkens and **oil floats to the top**. Uncooked paste tastes raw and harsh.'],
      ['Season', 'Add soy, vinegar, ketchup, sugar, salt and Sichuan pepper. Simmer 2 minutes. Cool and jar with a film of oil on top.']],
    ['Kashmiri chilies give the colour; a few hot chilies give the punch. Adjust the ratio to your heat level.'],
    'schezwan|szechuan|fried rice|hakka|momo|frankie|manchurian|triple');

  C('dressings', 'sweet-chili', '🍯', 'Sweet chili sauce', 'స్వీట్ చిల్లీ సాస్',
    'Sticky, sweet and gently hot. A dip for spring rolls, pakoras, fries and paneer fingers.',
    ['about 250 ml', '1 month in the fridge', '15 min'],
    [[4, '', 'red chilies', 'fresh, or 2 tsp chili flakes'], [3, 'cloves', 'garlic'], [120, 'ml', 'vinegar', 'rice or white'], [120, 'ml', 'water'], [100, 'g', 'sugar'], [0.5, 'tsp', 'salt'], [1, 'tbsp', 'cornstarch', 'in 2 tbsp water']],
    [['Chop fine', 'Finely chop or pulse the chilies and garlic (with seeds for more heat).'],
      ['Simmer', 'Simmer with vinegar, water, sugar and salt 5 minutes.'],
      ['Thicken', 'Stir in the slurry and cook 1 minute until glossy. Cool: the flakes stay suspended as it thickens.']],
    [],
    'spring roll|pakora|fries|wonton|fritter|cutlet');

  C('dressings', 'eggless-mayo', '🥛', 'Eggless mayonnaise', 'ఎగ్‌లెస్ మయోనైజ్',
    'Creamy mayonnaise made with cold milk instead of eggs. For sandwiches, burgers, coleslaw and dips.',
    ['about 250 ml', '5 days in the fridge', '5 min'],
    [[100, 'ml', 'milk', 'full-fat, very cold'], [200, 'ml', 'neutral oil', 'cold'], [1, 'tbsp', 'lemon juice', 'or vinegar'], [0.5, 'tsp', 'mustard', 'or mustard powder'], [0.5, 'tsp', 'salt'], [1, 'tsp', 'sugar']],
    [['Start with milk', 'Put the cold milk, mustard, salt and sugar into a tall narrow jar that just fits a stick blender.'],
      ['Drizzle in the oil', 'With the blender running at the bottom, pour in the oil in a thin stream. The mixture turns white and thick within 30 seconds as it [[emulsify|emulsifies]]. Slowly lift the blender to pull in the oil on top.'],
      ['Add the acid last', 'Blend in the lemon juice; it thickens it further.']],
    ['Runny mayo? The milk or oil was not cold enough, or the oil went in too fast. Chill and re-blend with a little more oil.', 'Garlic mayo: add 1 grated clove. Tandoori mayo: 1 tsp tandoori masala. Sriracha mayo: 1 tbsp hot sauce.'],
    'sandwich|burger|coleslaw|wrap|frankie|shawarma|club');

  C('dressings', 'yogurt-sauce', '🥒', 'Garlic yogurt sauce (tzatziki style)', 'పెరుగు సాస్',
    'Thick yogurt with grated cucumber, garlic, olive oil and herbs. Cools down spicy food, kebabs and wraps.',
    ['about 350 ml', '3 days in the fridge', '10 min'],
    [[250, 'g', 'yogurt', 'thick (hung curd or Greek)'], [1, '', 'cucumber', 'small, grated'], [1, 'clove', 'garlic', 'grated'], [1, 'tbsp', 'olive oil'], [1, 'tbsp', 'lemon juice'], [1, 'tbsp', 'dill', 'or mint, chopped'], [0.5, 'tsp', 'salt']],
    [['Squeeze the cucumber', 'Salt the grated cucumber lightly, wait 5 minutes, then squeeze it hard in your hands or a cloth. This stops the sauce from turning watery.'],
      ['Mix', 'Stir everything into the yogurt. Rest 10 minutes so the garlic mellows.']],
    ['Hung curd: tie yogurt in a muslin cloth and hang for 2 hours (or leave in a sieve in the fridge overnight).'],
    'souvlaki|gyro|falafel|kebab|wrap|shawarma|pita');

  C('dressings', 'toum', '🧄', 'Toum (Lebanese garlic sauce)', 'టూమ్ (వెల్లుల్లి సాస్)',
    'A fluffy, snow-white garlic emulsion with no egg: garlic, lemon, salt and oil. Spread it in wraps or serve with grilled vegetables and fries.',
    ['about 400 ml', '3 weeks in the fridge', '15 min'],
    [[60, 'g', 'garlic', 'peeled, germ removed (1 head)'], [1, 'tsp', 'salt'], [500, 'ml', 'neutral oil', 'not olive oil'], [60, 'ml', 'lemon juice'], [2, 'tbsp', 'water', 'ice cold']],
    [['Make a garlic paste', 'Blend garlic and salt in a food processor to a fine paste, scraping down often.'],
      ['Alternate oil and lemon', 'With the motor running, drip in 1 tbsp oil at a time. After about 120 ml oil, add 1 tbsp lemon juice. Keep alternating: oil, oil, oil, lemon. It takes 10 minutes. This slow [[emulsify|emulsion]] is what makes it fluffy.'],
      ['Finish with cold water', 'Blend in the ice water. It should be white, thick and hold peaks.']],
    ['Remove the green sprout in the middle of the garlic cloves: it makes toum bitter.'],
    'shawarma|falafel|kebab|wrap|fries');

  C('dressings', 'chimichurri', '🌱', 'Chimichurri', 'చిమిచుర్రి',
    'Argentina’s herby, garlicky, vinegar-sharp sauce. Spoon over grilled vegetables, paneer, corn and potatoes.',
    ['about 200 ml', '1 week in the fridge', '10 min'],
    [[40, 'g', 'parsley', 'finely chopped (1 cup)'], [1, 'tbsp', 'oregano', 'dried, or 2 tbsp fresh'], [3, 'cloves', 'garlic', 'minced'], [1, 'tsp', 'chili flakes'], [3, 'tbsp', 'vinegar', 'red wine or any'], [120, 'ml', 'olive oil'], [0.75, 'tsp', 'salt']],
    [['Chop by hand', 'Chop the parsley finely by hand. A blender makes it a puree; real chimichurri has texture.'],
      ['Mix and rest', 'Stir everything together. Rest 20 minutes so the garlic and herbs flavour the oil.']],
    ['Coriander-mint version makes a brilliant Indian-style chimichurri for tandoori vegetables.'],
    'grill|asado|empanada|choripan|corn');

  /* ---------------- Stocks ---------------- */
  C('stocks', 'veg-stock', '🥕', 'Vegetable stock', 'వెజిటబుల్ స్టాక్',
    'A golden, savoury stock from onions, carrots, celery and scraps. Use it instead of water in soups, risotto, pulao and gravies.',
    ['about 2 litres', '5 days in the fridge, 3 months frozen', '1 hour'],
    [[1, 'tbsp', 'neutral oil'], [2, '', 'onions', 'halved, skins on for colour'], [2, '', 'carrots', 'chunked'], [2, '', 'celery sticks', 'chunked'], [100, 'g', 'mushrooms', 'or stems'], [1, '', 'tomato', 'halved'], [6, 'cloves', 'garlic', 'crushed'], [1, 'bunch', 'parsley stems'], [2, '', 'bay leaves'], [1, 'tsp', 'black peppercorns'], [2.5, 'l', 'water', 'cold']],
    [['Brown for depth', 'Heat oil in a big pot and cook onions, carrots and celery on medium-high for 8 minutes until browned at the edges. Browning is the difference between flat and rich stock.'],
      ['Add everything and cold water', 'Add the rest and cold water. Starting cold extracts more flavour.'],
      ['Simmer, never boil', 'Bring to a bare [[simmer]] and cook uncovered 45 minutes. A hard boil makes stock cloudy and muddy. [[skim|Skim]] any foam.'],
      ['Strain', 'Strain without pressing hard. No salt yet: salt the dish you use it in.']],
    ['Keep a bag in the freezer for onion ends, carrot peels, celery leaves, mushroom stems and herb stems. When it is full, make stock.', 'Avoid cabbage, broccoli and cauliflower: they make stock taste sulphurous.'],
    'soup|risotto|pulao|minestrone|stew|chowder|ramen|pho');

  C('stocks', 'mushroom-stock', '🍄', 'Mushroom stock', 'మష్‌రూమ్ స్టాక్',
    'Dark, deep and meaty-tasting. The best vegetarian base for gravies, noodle soups and brown sauces.',
    ['about 1.5 litres', '5 days in the fridge, 3 months frozen', '1 hour'],
    [[20, 'g', 'dried mushrooms', 'shiitake or porcini'], [300, 'g', 'mushrooms', 'fresh, sliced'], [1, 'tbsp', 'neutral oil'], [1, '', 'onion', 'quartered'], [3, 'cloves', 'garlic'], [1, 'tbsp', 'soy sauce'], [1, '', 'bay leaf'], [2, 'l', 'water']],
    [['Soak dried mushrooms', 'Soak dried mushrooms in 500 ml warm water for 20 minutes. Keep the water: it is the best part.'],
      ['Brown fresh mushrooms', '[[sear|Brown]] the fresh mushrooms and onion in oil on high for 8 minutes, without stirring too often, until well coloured.'],
      ['Simmer', 'Add the soaked mushrooms, their water (leave the gritty last spoon behind), garlic, soy, bay and remaining water. [[simmer|Simmer]] 40 minutes. Strain.']],
    [],
    'ramen|noodle|gravy|stroganoff|soup|hot and sour');

  C('stocks', 'veg-dashi', '🌊', 'Kombu-shiitake dashi', 'దాషి (కొంబు-షిటాకే)',
    'Japan’s light, savoury stock, vegetarian version: kelp and dried shiitake. The base of miso soup, ramen, udon broth and many sauces.',
    ['about 1 litre', '4 days in the fridge', '30 min + soaking'],
    [[10, 'g', 'kombu', 'a 10 cm piece'], [4, '', 'dried shiitake'], [1.1, 'l', 'water', 'cold']],
    [['Cold soak', 'Soak kombu and shiitake in the cold water for at least 30 minutes, ideally overnight in the fridge.'],
      ['Heat gently', 'Heat slowly. Remove the kombu just **before the water boils** (when tiny bubbles appear at the edge). Boiled kombu turns slimy and bitter.'],
      ['Simmer the mushrooms', 'Simmer the shiitake 10 minutes more, then strain. Slice the shiitake and use them in the soup.']],
    ['For miso soup: never boil after adding miso; dissolve it in a ladle of warm dashi and stir in off the heat.'],
    'miso|ramen|udon|soba|agedashi|dashi|noodle soup');

  /* ---------------- Doughs & kitchen basics ---------------- */
  C('basics', 'homemade-paneer', '🧀', 'Homemade paneer', 'ఇంట్లో పనీర్',
    'Soft, fresh paneer from 1 litre of milk in 30 minutes. Softer and creamier than shop paneer, and it never turns rubbery.',
    ['about 200 g from 1 litre milk', '3 days in the fridge, in water', '30 min + 1 hour pressing'],
    [[1, 'l', 'milk', 'full-fat, not UHT'], [3, 'tbsp', 'lemon juice', 'or vinegar, mixed with 3 tbsp water'], [null, '', 'ice', 'and cold water']],
    [['Boil the milk', 'Bring the milk to a full rolling boil in a heavy pan, stirring the bottom so it does not stick. Switch off and wait 1 minute: slightly cooled milk gives softer paneer.'],
      ['Curdle gently', 'Add the diluted lemon juice 1 tbsp at a time, stirring slowly. Stop as soon as the milk splits into white curds and **clear, greenish whey**. Too much acid makes paneer sour and hard.'],
      ['Cool and drain', 'Add a few ice cubes to stop the cooking. Pour through a muslin cloth in a sieve. Rinse under cold water to wash away the lemon taste.'],
      ['Press', 'Gather the cloth, squeeze gently, flatten into a block and put something heavy on it (a pot of water) for 45 minutes to 1 hour. Shorter pressing = softer paneer for bhurji; longer = firm cubes for tikka.'],
      ['Cut and store', 'Cut into cubes. Store in a box of water in the fridge and change the water daily.']],
    ['Save the whey: use it to knead roti dough, cook rice or dal. It is full of protein.', 'Chhena for rasgulla and sandesh: same method, but hang the curds for 30 minutes instead of pressing.', 'Soak shop paneer in hot salted water for 10 minutes to soften it.'],
    'paneer|rasgulla|sandesh|chhena|rasmalai');

  C('basics', 'homemade-curd', '🥛', 'Homemade curd (dahi / perugu)', 'ఇంట్లో పెరుగు',
    'Thick, set curd with a gentle sour taste. All you need is warm milk and a spoon of yesterday’s curd.',
    ['500 g', '4 days in the fridge', '5 min + 6 to 10 hours'],
    [[500, 'ml', 'milk', 'full-fat'], [1, 'tbsp', 'yogurt', 'starter, from a previous batch or shop plain curd']],
    [['Boil and cool to lukewarm', 'Boil the milk (simmer 5 minutes for thicker curd), then cool until **lukewarm**: a finger dipped in should feel warm for 10 seconds, about {{40C}}. Too hot kills the culture; too cold sets slowly and sour.'],
      ['Add the starter', 'Stir the starter into a little of the milk, then mix it into the rest. Pour into a steel or clay pot.'],
      ['Set somewhere warm', 'Cover and leave undisturbed in a warm place (inside an oven with only the light on, or wrapped in a towel) for 6 to 10 hours. In winter it needs longer.'],
      ['Chill', 'When it is set and wobbles in one piece, refrigerate. Chilling stops it getting sour.']],
    ['Clay pots absorb extra water and make extra thick curd.', 'Keep 1 tbsp aside as the starter for the next batch.'],
    'raita|curd rice|kadhi|lassi|dahi|majjiga|mor|perugu');

  C('basics', 'homemade-ghee', '🫕', 'Homemade ghee', 'ఇంట్లో నెయ్యి',
    'Butter slowly simmered until the milk solids brown and the fat turns clear gold. Its nutty aroma is the soul of Indian sweets and dals.',
    ['about 400 ml from 500 g butter', '3 months at room temperature, 1 year in the fridge', '25 min'],
    [[500, 'g', 'butter', 'unsalted, or homemade white butter'], [3, '', 'curry leaves', 'or 1 drumstick leaf sprig, optional']],
    [['Melt on low', 'Melt butter in a heavy pan on low. It will foam and crackle as the water boils off.'],
      ['Watch the solids', 'Simmer gently 15 to 20 minutes. The foam settles, the crackling stops and the milk solids at the bottom turn **golden brown**. The ghee turns clear. Add curry leaves in the last minute for aroma.'],
      ['Strain', 'Switch off immediately (it burns fast at this stage), cool 5 minutes, and strain through a fine cloth into a dry jar.']],
    ['The browned bits (gasi / ghee residue) are delicious mixed with sugar or rice.', 'Ghee from home-collected cream (malai) churned into butter tastes even better.'],
    'dal|halwa|laddoo|pongal|biryani|sweet|roti|paratha');

  C('basics', 'ginger-garlic-paste', '🧄', 'Ginger-garlic paste', 'అల్లం-వెల్లుల్లి ముద్ద',
    'Equal parts ginger and garlic ground with a little oil and salt. Fresh paste tastes far better than jarred and keeps for weeks.',
    ['about 250 g', '3 weeks in the fridge, 3 months frozen', '15 min'],
    [[125, 'g', 'ginger', 'peeled'], [125, 'g', 'garlic', 'peeled'], [1, 'tbsp', 'neutral oil'], [0.5, 'tsp', 'salt'], [0.25, 'tsp', 'turmeric', 'optional, helps it keep']],
    [['Chop', 'Roughly chop the ginger across the fibres so they do not make strings.'],
      ['Grind without water', 'Grind with oil, salt and turmeric, scraping down often. Add water only if it will not move: water makes it spoil faster.'],
      ['Store', 'Pack in a clean, dry jar with a film of oil on top, or freeze flat in a bag and break off pieces.']],
    ['Garlic paste turning green or blue is harmless; it is a reaction with acid or metal.'],
    'masala|curry|biryani|tikka');

  C('basics', 'tamarind-pulp', '🟤', 'Tamarind pulp', 'చింతపండు గుజ్జు',
    'Thick, clean tamarind extract to keep ready for sambar, rasam, pulusu, pulihora and chutneys.',
    ['about 300 ml', '2 weeks in the fridge, 3 months frozen', '30 min'],
    [[100, 'g', 'tamarind', 'seedless block'], [400, 'ml', 'water', 'hot']],
    [['Soak', 'Break the tamarind into pieces and soak in the hot water 20 minutes.'],
      ['Squeeze and strain', 'Squeeze and mash with your hand until it dissolves. Strain, pressing hard. Return the fibres to the bowl with 100 ml more water and squeeze again.'],
      ['Cook briefly', 'Boil the pulp 3 to 4 minutes: it keeps much longer. Cool and jar.']],
    ['1 tbsp of this pulp ≈ a grape-sized ball of tamarind.'],
    'sambar|rasam|pulusu|pulihora|chutney|pani puri');

  C('basics', 'roti-dough', '🫓', 'Soft roti (chapati) dough', 'చపాతీ పిండి',
    'The dough that gives soft, puffing rotis: whole wheat atta, warm water, a little oil and a long rest.',
    ['8 to 10 rotis', '2 days in the fridge', '10 min + 30 min rest'],
    [[300, 'g', 'atta', 'whole wheat flour (2 cups)'], [190, 'ml', 'water', 'warm, approximately'], [0.5, 'tsp', 'salt'], [1, 'tsp', 'neutral oil', 'or ghee']],
    [['Add water gradually', 'Mix flour and salt. Add warm water a little at a time, mixing with your fingers. Atta absorbs differently each time, so do not pour all at once. Stop when it forms a soft dough that is slightly sticky.'],
      ['Knead', '[[knead|Knead]] 5 to 7 minutes, pressing with your knuckles and folding, until smooth and soft like an earlobe. Add the oil in the last minute.'],
      ['Rest', 'Cover and rest 30 minutes. Resting relaxes the gluten so rotis roll easily without shrinking and puff better.'],
      ['Roll and cook', 'Divide into lemon-sized balls. [[roll-roti|Roll]] evenly thin, cook on a hot tawa 30 seconds until bubbles appear, flip until brown spots form, then puff over a flame or press with a cloth.']],
    ['Soft dough = soft rotis. Hard dough always gives hard rotis.', 'Knead with warm milk or whey for extra soft rotis.', 'Keep rotis in a cloth-lined box: the steam keeps them soft.'],
    'roti|chapati|phulka|paratha');

  C('basics', 'laccha-paratha', '🌀', 'Layered paratha method', 'పొరల పరాటా',
    'How to fold ghee and flour into dough to make flaky, many-layered parathas, as used for laccha and Kerala-style parathas.',
    ['6 parathas', 'dough 1 day in the fridge', '45 min'],
    [[300, 'g', 'atta', 'or half atta, half maida'], [180, 'ml', 'water', 'warm'], [0.5, 'tsp', 'salt'], [3, 'tbsp', 'ghee', 'soft'], [2, 'tbsp', 'all-purpose flour', 'for sprinkling']],
    [['Make a soft dough', 'Knead flour, salt and water into a soft dough, as for roti. Rest 20 minutes.'],
      ['Roll thin and layer', 'Roll a ball into a thin 20 cm circle. Spread ½ tsp ghee all over and sprinkle a pinch of flour. Flour between the layers keeps them separate.'],
      ['Pleat and coil', 'Fold it like a paper fan (pleats), then stretch the pleated strip and coil it into a spiral like a snail. Tuck the end underneath. Rest 10 minutes.'],
      ['Roll and cook', 'Gently roll the spiral into a 15 cm paratha. Cook on a medium-hot tawa, ghee on both sides, until golden. Scrunch it between your palms while hot to open the layers.']],
    ['Rest after coiling: rushed coils spring back and lose their layers.'],
    'paratha|laccha|parotta|kerala');

  C('basics', 'puri-dough', '🫓', 'Puri dough', 'పూరీ పిండి',
    'A stiffer dough than roti, so puris puff up round and do not soak oil.',
    ['16 to 20 puris', 'make the same day', '10 min + 15 min rest'],
    [[250, 'g', 'atta'], [1, 'tbsp', 'semolina (sooji)', 'for crispness'], [0.5, 'tsp', 'salt'], [1, 'tbsp', 'neutral oil'], [120, 'ml', 'water', 'approximately']],
    [['Make a firm dough', 'Mix flour, semolina, salt and oil. Add water gradually and knead to a **firm, smooth** dough, stiffer than roti. Soft dough makes oily, flat puris.'],
      ['Short rest', 'Rest only 15 minutes.'],
      ['Roll with oil, not flour', 'Roll 10 cm circles, even thickness, using a drop of oil on the board instead of dry flour (dry flour burns in the oil).'],
      ['Fry hot', '[[deep-fry|Deep-fry]] at about {{190C}}. Slide one in, press gently with a slotted spoon: it should puff within seconds. Flip and fry until golden.']],
    [],
    'puri|poori|bhature|chole');

  C('basics', 'naan-dough', '🫓', 'Naan dough (tawa or oven)', 'నాన్ పిండి',
    'Soft, chewy naan dough made with yeast and yogurt. Cooks on a tawa or in a hot oven, no tandoor needed.',
    ['6 naans', '2 days in the fridge', '15 min + 2 hours rise'],
    [[300, 'g', 'all-purpose flour'], [1, 'tsp', 'instant yeast'], [1, 'tsp', 'sugar'], [0.75, 'tsp', 'salt'], [0.5, 'tsp', 'baking powder'], [80, 'g', 'yogurt'], [2, 'tbsp', 'neutral oil'], [120, 'ml', 'water', 'warm']],
    [['Mix and knead', 'Mix the dry ingredients, then add yogurt, oil and warm water. [[knead|Knead]] 8 minutes to a soft, slightly sticky, stretchy dough.'],
      ['Rise', 'Cover and leave in a warm place for 1½ to 2 hours until doubled. This is [[proof|proofing]].'],
      ['Shape', 'Divide into 6, rest 10 minutes, and stretch into teardrops by hand or rolling pin, 5 mm thick.'],
      ['Cook on a tawa', 'Wet one side with water and slap it wet-side down on a very hot iron tawa. When bubbles appear (1 minute), flip the tawa upside down over a flame to char the top. Brush with butter and garlic.']],
    ['No yeast: use ¾ tsp baking powder + ¼ tsp baking soda and rest 2 hours.'],
    'naan|kulcha|butter|garlic naan');

  C('basics', 'pizza-dough', '🍕', 'Pizza dough', 'పిజ్జా పిండి',
    'A simple dough for thin, crisp-chewy pizza. Longer, colder rises give more flavour.',
    ['3 pizzas (30 cm)', '3 days in the fridge, 3 months frozen', '15 min + 2 hours (or overnight)'],
    [[400, 'g', 'all-purpose flour', 'or bread flour'], [260, 'ml', 'water', 'lukewarm (65% of flour)'], [1, 'tsp', 'instant yeast'], [8, 'g', 'salt'], [1, 'tbsp', 'olive oil']],
    [['Mix', 'Mix flour and yeast, add water and oil, mix to a shaggy dough. Rest 15 minutes (flour soaks up the water, so kneading is easier).'],
      ['Knead with salt', 'Add salt and [[knead]] 8 to 10 minutes until smooth and it stretches thin enough to see light through without tearing (the windowpane test).'],
      ['Rise', 'Rise 1½ to 2 hours at room temperature, or 24 to 72 hours in the fridge for a better flavour.'],
      ['Shape and bake', 'Divide into 3 balls. Press out from the centre with fingertips, leaving a puffy rim. Bake on the hottest tray or stone your oven can manage, {{250C}} or higher, 8 to 10 minutes.']],
    ['Never use a rolling pin on pizza dough: it squeezes out the bubbles.'],
    'pizza|calzone|focaccia|garlic bread');

  C('basics', 'idli-dosa-batter', '🥞', 'Idli & dosa batter', 'ఇడ్లీ-దోసె పిండి',
    'One fermented rice-and-urad batter for soft idlis and crisp dosas all week.',
    ['about 1.5 kg batter', '5 days in the fridge', '10 min + 6 h soak + 10 h ferment'],
    [[600, 'g', 'idli rice', 'parboiled rice (3 cups)'], [200, 'g', 'urad dal', 'whole skinless (1 cup)'], [1, 'tsp', 'fenugreek seeds'], [25, 'g', 'poha', 'thick, optional, for softness'], [1.5, 'tsp', 'salt']],
    [['Soak separately', 'Wash rice and dal 3 times. Soak rice (with poha) and urad dal with fenugreek in separate bowls for 5 to 6 hours.'],
      ['Grind the urad fluffy', 'Grind the urad dal with ice-cold water added little by little, 10 to 15 minutes in a wet grinder (or in 2 batches in a mixer, resting so it does not heat up), until it is light, fluffy and doubled in volume. A drop should float in water. Fluffy urad = soft idlis.'],
      ['Grind the rice', 'Grind the rice to a slightly coarse, rava-like batter (fine for dosa).'],
      ['Mix by hand and ferment', 'Combine with salt and mix with your hand for 2 minutes: the warmth and natural yeasts on your hands help. Cover loosely and [[ferment]] in a warm place 8 to 12 hours until doubled, bubbly and pleasantly sour.'],
      ['Use', 'For idli use it thick, straight from the pot, without stirring too much. For dosa, thin a portion with water to a pourable cream.']],
    ['Cold climate: keep the batter in an oven with the light on.', 'Dosa-only ratio: 3 rice : 1 urad with 2 tbsp chana dal for colour.'],
    'idli|dosa|uttapam|paniyaram|appam');

  C('basics', 'fresh-pasta', '🍝', 'Fresh egg pasta', 'ఫ్రెష్ పాస్తా (గుడ్డుతో)',
    'Silky fresh pasta from flour and eggs: 100 g flour to 1 egg per person.',
    ['4 servings', '1 day in the fridge, 1 month frozen', '20 min + 30 min rest'],
    [[400, 'g', 'all-purpose flour', 'or 00 flour'], [4, '', 'eggs'], [1, 'pinch', 'salt']],
    [['Make a well', 'Pile the flour on the counter, make a wide well and crack in the eggs with the salt.'],
      ['Mix from the inside', 'Beat the eggs with a fork, drawing in flour from the inner wall little by little until it is too thick to stir.'],
      ['Knead', '[[knead|Knead]] 8 to 10 minutes until smooth and springy. Too dry: wet hands. Too sticky: a sprinkle of flour.'],
      ['Rest and roll', 'Wrap and rest 30 minutes. Roll very thin (you should see your hand through it), dust with flour and cut. Fresh pasta cooks in 2 to 3 minutes.']],
    ['Eggless: 200 g semolina + 100 ml warm water, as in southern Italy.'],
    'pasta|tagliatelle|ravioli|lasagn|fettuccine');

  C('basics', 'shortcrust', '🥧', 'Shortcrust pastry', 'షార్ట్‌క్రస్ట్ పేస్ట్రీ',
    'Crumbly, buttery pastry for tarts, quiches and pies: 2 parts flour to 1 part cold butter.',
    ['one 23 cm tart', '3 days in the fridge, 3 months frozen', '15 min + 30 min chill'],
    [[250, 'g', 'all-purpose flour'], [125, 'g', 'butter', 'very cold, cubed'], [0.5, 'tsp', 'salt'], [1, 'tbsp', 'sugar', 'for sweet tarts'], [4, 'tbsp', 'water', 'ice cold']],
    [['Rub in', 'Rub the cold butter into the flour and salt with your fingertips until it looks like breadcrumbs with a few pea-sized bits. Work fast: warm butter makes tough pastry.'],
      ['Bring together', 'Sprinkle in ice water 1 tbsp at a time and press together until it just holds. Do not knead.'],
      ['Chill', 'Flatten into a disc, wrap and chill 30 minutes. Chilling relaxes it so it does not shrink in the oven.'],
      ['Blind bake', 'Roll out, line the tin, prick with a fork, line with paper and fill with dried beans. Bake at {{190C}} for 15 minutes, remove the beans, and bake 5 to 8 minutes more until pale golden.']],
    ['Warm hands? Pulse in a food processor instead, 10 short pulses.'],
    'tart|quiche|pie|galette');

  /* ---------------- Toppings ---------------- */
  C('toppings', 'birista', '🧅', 'Birista (crispy fried onions)', 'బిరిస్తా (వేయించిన ఉల్లి)',
    'Thinly sliced onions fried slowly until deep golden and crisp. The essential topping for biryani, pulao, haleem-style dishes and korma.',
    ['about 1 cup', '1 month airtight', '30 min'],
    [[3, '', 'onions', 'large, thinly sliced'], [1, 'pinch', 'salt'], [300, 'ml', 'neutral oil', 'for frying']],
    [['Slice evenly and dry', '[[slice|Slice]] onions thin and evenly (uneven slices burn in patches). Sprinkle with a pinch of salt, wait 5 minutes and squeeze out the moisture. Spread on a towel 10 minutes.'],
      ['Fry slowly', 'Heat oil to medium (about {{160C}}). Add the onions and fry, stirring often, for 15 to 20 minutes. They first steam, then turn pale gold, then brown quickly.'],
      ['Remove early', 'Lift them out when **light golden-brown**: they keep darkening for a minute after leaving the oil. Spread on paper to crisp.']],
    ['Save the onion-flavoured oil for cooking the biryani masala.', 'A spoon of cornflour tossed with the dried onions makes them extra crisp.'],
    'biryani|pulao|korma|dum|khichdi|mujadara|koshari');

  C('toppings', 'crispy-garlic', '🧄', 'Crispy garlic & garlic oil', 'క్రిస్పీ వెల్లుల్లి',
    'Golden garlic chips and fragrant oil. Sprinkle on noodles, fried rice, soups, salads and dal.',
    ['about ½ cup', '2 weeks airtight', '15 min'],
    [[1, '', 'garlic', 'whole head, thinly sliced or minced'], [120, 'ml', 'neutral oil']],
    [['Start in cold oil', 'Put garlic and oil in a cold pan and heat on medium-low. Starting cold cooks it evenly.'],
      ['Stir and watch', 'Stir constantly. After 5 to 6 minutes it turns pale gold: strain immediately. Garlic goes from golden to bitter in seconds.'],
      ['Crisp', 'Spread on paper; it crisps as it cools. Keep the oil for stir-fries and dressings.']],
    [],
    'noodle|fried rice|ramen|soup|garlic|congee');

  C('toppings', 'ghee-nuts', '🥜', 'Ghee-roasted cashews & raisins', 'నెయ్యిలో జీడిపప్పు-కిస్మిస్',
    'The classic finish for payasam, kesari, pongal, pulao and biryani.',
    ['for 4 servings', 'use fresh', '3 min'],
    [[1, 'tbsp', 'ghee'], [12, '', 'cashews', 'halved'], [1, 'tbsp', 'raisins']],
    [['Cashews first', 'Heat ghee on medium-low, add cashews and stir 1 to 2 minutes until golden.'],
      ['Raisins last', 'Add raisins and stir until they puff up like little balls, 10 seconds. Pour everything, ghee included, over the dish.']],
    ['Add 1 tsp of melon seeds or slivered almonds for variety.'],
    'payasam|kheer|kesari|pongal|pulao|biryani|halwa|sheer|semiya');

  C('toppings', 'croutons', '🍞', 'Garlic croutons', 'క్రూటాన్లు',
    'Crisp, golden bread cubes for soups and salads. The best use of stale bread.',
    ['2 cups', '1 week airtight', '15 min'],
    [[3, 'slice', 'bread', 'day-old, in 1.5 cm cubes'], [2, 'tbsp', 'olive oil', 'or butter'], [1, 'clove', 'garlic', 'grated'], [0.5, 'tsp', 'Italian herb mix'], [1, 'pinch', 'salt']],
    [['Toss', 'Mix oil, garlic, herbs and salt, then toss with the bread until coated.'],
      ['Bake or pan-fry', 'Bake at {{190C}} for 10 to 12 minutes, shaking once, or toast in a pan on medium for 6 to 8 minutes until golden on all sides.']],
    [],
    'soup|caesar|salad|tomato soup|panzanella');

  C('toppings', 'toasted-seeds', '🌻', 'Toasted seeds & spiced nuts', 'వేయించిన గింజలు',
    'A jar of toasted seeds adds crunch and nutrition to salads, poha, raita, soups and bowls.',
    ['1 cup', '1 month airtight', '10 min'],
    [[3, 'tbsp', 'pumpkin seeds'], [3, 'tbsp', 'sunflower seeds'], [2, 'tbsp', 'sesame seeds'], [2, 'tbsp', 'peanuts'], [1, 'tsp', 'soy sauce', 'or ¼ tsp salt'], [0.5, 'tsp', 'chili powder', 'or chaat masala']],
    [['Toast together', '[[toast|Dry-toast]] seeds and peanuts on medium-low for 4 to 5 minutes, shaking, until the pumpkin seeds puff and pop.'],
      ['Season while hot', 'Off the heat, add soy sauce or salt and chili and toss: it sizzles and coats. Cool on a plate.']],
    [],
    'salad|poha|bowl|soup|raita');

  C('toppings', 'herb-oil', '💚', 'Herb oil & flavoured butters', 'హెర్బ్ ఆయిల్',
    'Bright green oil for drizzling on soups and plates, and compound butters to melt over corn, bread and vegetables.',
    ['about 120 ml oil', 'oil 1 week in the fridge', '15 min'],
    ['# Green herb oil', [40, 'g', 'coriander leaves', 'or basil, parsley (1 cup)'], [120, 'ml', 'neutral oil'], [1, 'pinch', 'salt'], '# Garlic-herb butter', [100, 'g', 'butter', 'soft'], [2, 'cloves', 'garlic', 'grated'], [2, 'tbsp', 'parsley', 'or coriander, chopped'], [0.5, 'tsp', 'chili flakes']],
    [['Blanch herbs for colour', '[[blanch|Blanch]] the herbs 10 seconds, plunge into ice water, squeeze dry.'],
      ['Blend and strain', 'Blend with oil and salt 1 minute, then strain through a coffee filter or cloth without squeezing. Clear green oil.'],
      ['Compound butter', 'Mash soft butter with garlic, herbs and chili. Roll into a log in baking paper and chill. Slice coins as needed.']],
    ['Drop a few dots of herb oil on a white soup or dal: instant restaurant plating.'],
    'soup|corn|garlic bread|steak|grill');

  C('toppings', 'finishing-touches', '✨', 'The finishing touches', 'చివరి మెరుగులు',
    'What chefs do in the last 60 seconds. A dish usually needs one of these five things before it leaves the kitchen.',
    ['a habit, not a recipe', '', ''],
    [],
    [['Acid', 'Taste. If it tastes flat or heavy, it needs **acid**: a squeeze of lemon or lime, a splash of vinegar, a pinch of amchur or a spoon of yogurt. Acid wakes up every other flavour.'],
      ['Salt', 'Still flat after acid? It needs salt. Add a pinch, stir and taste again. Flaky salt on top adds crunch.'],
      ['Fat', 'Tastes harsh or thin? Finish with fat: a spoon of ghee on dal, butter in a sauce, cream swirled into gravy, good olive oil over pasta or soup.'],
      ['Freshness', 'Fresh herbs added at the end (coriander, mint, basil, spring onion greens, dill) bring colour and a fresh smell. Crush kasuri methi between your palms over North Indian gravies.'],
      ['Crunch and colour', 'Something crisp on something soft: fried onions, toasted seeds, sev, crispy garlic, croutons, papad. And contrast: a red chili oil swirl, green herb, white cream.']],
    ['Plating rules: warm plates for hot food, wipe the rim, odd numbers of pieces, height in the middle, sauce under (not over) crisp things.'],
    '');

  /* ---------------- Sides ---------------- */
  C('sides', 'perfect-basmati', '🍚', 'Perfect basmati rice', 'బాస్మతి అన్నం',
    'Long, separate, fluffy grains every time, by the absorption method.',
    ['4 servings', '3 days in the fridge', '10 min + 30 min soak + 15 min'],
    [[300, 'g', 'basmati rice', '1½ cups'], [450, 'ml', 'water', '1 : 1.5 after soaking'], [0.75, 'tsp', 'salt'], [1, 'tsp', 'ghee', 'or a few drops of lemon juice']],
    [['Wash until clear', '[[wash-rice|Wash]] the rice gently in a bowl of water, swirling with your fingers, 4 to 5 times until the water runs almost clear. This removes surface starch that makes rice sticky.'],
      ['Soak', 'Soak 30 minutes. Soaked grains cook evenly and grow longer instead of breaking. Drain well.'],
      ['Cook covered', 'Bring the measured water, salt and ghee to a boil, add rice, return to a boil, then cover tightly and cook on the **lowest heat for 12 minutes**. Do not lift the lid or stir.'],
      ['Rest and fluff', 'Switch off and rest 5 minutes, still covered. Fluff gently with a fork from the sides.']],
    ['Jeera rice: fry 1 tsp cumin, 1 bay leaf and 2 cardamom in 1 tbsp ghee before adding water.', 'Boiling method: cook in lots of salted water like pasta for 8 to 9 minutes, drain, and steam covered 5 minutes. Foolproof for biryani layers.'],
    'curry|dal|rajma|chole|biryani|pulao|butter|korma|makhani');

  C('sides', 'raita', '🥒', 'Raita, three ways', 'రైతా',
    'Cool, spiced yogurt that balances spicy food. Cucumber, boondi and onion-tomato.',
    ['4 servings', '1 day in the fridge', '10 min'],
    [[300, 'g', 'yogurt', 'chilled, whisked smooth'], [0.5, 'tsp', 'cumin seeds', 'roasted and ground'], [0.5, 'tsp', 'salt'], [0.25, 'tsp', 'black salt'], [1, 'tbsp', 'mint', 'or coriander, chopped'], '# Choose one', [1, '', 'cucumber', 'grated and squeezed'], [40, 'g', 'boondi', 'soaked 2 min in warm water, squeezed'], [1, '', 'onion', 'small, finely chopped, with 1 tomato']],
    [['Whisk the yogurt', 'Whisk yogurt with 2 to 3 tbsp cold water until smooth and pourable.'],
      ['Season', 'Add roasted cumin, both salts and herbs.'],
      ['Fold in', 'Fold in your choice of cucumber, boondi or onion-tomato. Top with a pinch of chili powder and roasted cumin.']],
    ['Roasting cumin: dry-roast seeds until a shade darker, then crush. It tastes completely different from raw ground cumin.'],
    'biryani|pulao|paratha|kebab|tikka|curry');

  C('sides', 'kachumber', '🥗', 'Kachumber salad', 'కచుంబర్ సలాడ్',
    'Finely diced cucumber, tomato and onion with lemon, chili and coriander. The fresh crunch next to any Indian meal.',
    ['4 servings', 'eat within 2 hours', '10 min'],
    [[1, '', 'cucumber', 'diced small'], [2, '', 'tomatoes', 'seeded, diced'], [1, '', 'red onion', 'small, diced'], [1, '', 'green chili', 'finely chopped'], [2, 'tbsp', 'coriander leaves', 'chopped'], [1, 'tbsp', 'lemon juice'], [0.5, 'tsp', 'chaat masala'], [0.25, 'tsp', 'salt']],
    [['Dice evenly', '[[dice|Dice]] everything to the same small size so every spoonful has a bit of each.'],
      ['Dress just before serving', 'Toss with lemon, chaat masala, salt and coriander right before serving: salt draws out water and makes it soggy.']],
    ['Add boiled peanuts or sprouts for kosambari-style protein.'],
    'biryani|pulao|thali|dal|kebab|tikka');

  C('sides', 'papad', '🫓', 'Papad: roasted, fried or masala', 'అప్పడం',
    'Three ways to serve papad, from oil-free flame-roasted to masala papad loaded with salad.',
    ['4 papads', 'serve immediately', '5 min'],
    [[4, '', 'papad', 'urad or moong'], [null, '', 'neutral oil', 'for frying, optional'], '# Masala topping', [1, '', 'onion', 'small, finely chopped'], [1, '', 'tomato', 'finely chopped'], [1, 'tbsp', 'coriander leaves'], [0.5, 'tsp', 'chaat masala'], [0.25, 'tsp', 'red chili powder']],
    [['Flame-roast', 'Hold the papad with tongs over a medium flame, moving it constantly and flipping every few seconds, until it blisters and lightens all over, 30 seconds. No oil needed.'],
      ['Or fry', 'Slide into oil at about {{190C}}: it expands within 3 seconds. Press it flat with a spoon, lift out and drain.'],
      ['Masala papad', 'Top roasted papads with onion, tomato, coriander, chaat masala and chili right before serving, or they go soft.']],
    [],
    'dal|thali|rice|curd rice|rasam');

  C('sides', 'mashed-potatoes', '🥔', 'Creamy mashed potatoes', 'మెత్తని ఆలూ (మాష్)',
    'Smooth, buttery mash with no lumps and no glue.',
    ['4 servings', '2 days in the fridge', '30 min'],
    [[800, 'g', 'potatoes', 'floury, peeled, in even chunks'], [60, 'g', 'butter'], [150, 'ml', 'milk', 'hot'], [1, 'tsp', 'salt'], [null, '', 'black pepper'], [1, 'pinch', 'nutmeg', 'optional']],
    [['Start in cold salted water', 'Cover the potatoes with cold water, add salt and bring to a boil. Starting cold cooks them evenly through. Simmer 15 to 18 minutes until a knife slides in with no resistance.'],
      ['Steam dry', 'Drain and return to the hot pan on low for 1 minute, shaking, to steam off moisture. Dry potatoes absorb more butter.'],
      ['Mash, do not blend', 'Mash with a masher or ricer. Never use a blender: it turns potatoes gluey.'],
      ['Butter, then milk', 'Beat in butter first (it coats the starch), then hot milk a little at a time. Season.']],
    ['Garlic mash: simmer 4 garlic cloves with the potatoes and mash them in.'],
    'pie|shepherd|sausage|mushroom|gravy|cottage');

  C('sides', 'garlic-bread', '🥖', 'Garlic bread', 'గార్లిక్ బ్రెడ్',
    'Crisp-edged, buttery garlic bread for pasta, soups and salads.',
    ['4 servings', 'eat fresh', '15 min'],
    [[1, '', 'baguette', 'or 8 thick slices of bread'], [80, 'g', 'butter', 'soft'], [4, 'cloves', 'garlic', 'grated'], [2, 'tbsp', 'parsley', 'or coriander, chopped'], [0.5, 'tsp', 'Italian herb mix'], [0.25, 'tsp', 'chili flakes'], [40, 'g', 'mozzarella', 'grated, optional']],
    [['Make garlic butter', 'Mash butter with garlic, herbs and chili flakes.'],
      ['Spread', 'Slice the bread (not all the way through for a loaf). Spread butter generously on the cut surfaces; top with cheese if using.'],
      ['Bake', 'Bake at {{200C}} for 8 to 10 minutes until the edges are golden and crisp. Or cook buttered-side down in a pan until golden.']],
    [],
    'pasta|soup|lasagn|spaghetti|salad');

  C('sides', 'roast-veg', '🥕', 'Perfect roasted vegetables', 'రోస్ట్ చేసిన కూరగాయలు',
    'Caramelised outside, tender inside. The rules: high heat, enough oil, space on the tray.',
    ['4 servings', '3 days in the fridge', '40 min'],
    [[800, 'g', 'mixed vegetables', 'potatoes, carrots, cauliflower, peppers, onions, pumpkin'], [3, 'tbsp', 'olive oil'], [1, 'tsp', 'salt'], [1, 'tsp', 'Italian herb mix', 'or 1 tsp cumin + 1 tsp chili'], [4, 'cloves', 'garlic', 'smashed']],
    [['Cut to size', 'Cut hard vegetables (potato, carrot) smaller than soft ones (peppers, onions) so they finish together.'],
      ['Coat well', 'Toss with oil, salt and seasoning until every piece is shiny.'],
      ['Spread out', 'Spread in a single layer with space between pieces, using 2 trays if needed. Crowded vegetables steam and go soggy instead of browning.'],
      ['Roast hot', '[[roast|Roast]] at {{220C}} for 30 to 35 minutes, turning once halfway, until browned at the edges.']],
    ['Finish with lemon juice, chopped herbs or a spoon of pesto or tahini sauce.'],
    'salad|bowl|roast|tray|grain');

  /* ---------------- Ratios & numbers (tables) ---------------- */
  const T = (id, icon, name, te, what, table, tips) => DD.CHEF.items.push({ s: 'ratios', id, icon, name, te, what, meta: ['', '', ''], ing: [], steps: [], table, tips: tips || [], uses: '' });
  T('rice-ratios', '🍚', 'Rice & grain water ratios', 'అన్నం-నీళ్ళ నిష్పత్తి', 'Water by volume for 1 cup of grain. Soaked rice needs less water.', [
    ['Basmati (soaked 30 min), pot', '1 : 1.5', '12 min low heat + 5 min rest'],
    ['Sona masoori / regular rice, pot', '1 : 2', '15 min + rest'],
    ['Regular rice, pressure cooker', '1 : 2', '3 whistles on medium'],
    ['Soft rice for curd rice / pongal', '1 : 3', '4 to 5 whistles'],
    ['Brown rice', '1 : 2.25', '35 to 40 min'],
    ['Quinoa (rinsed)', '1 : 1.75', '15 min + 5 min rest'],
    ['Millets (foxtail, little)', '1 : 2.5', 'soak 2 h, 15 min'],
    ['Rava upma (semolina)', '1 : 2.5', 'roast rava first'],
    ['Idli batter (rice : urad)', '3 or 4 : 1', 'soak 5 to 6 h each'],
  ], ['Measure with the same cup for grain and water.']);
  T('dal-ratios', '🫘', 'Dal & bean cooking guide', 'పప్పుల ఉడకబెట్టే సమయాలు', 'Pressure-cooker water and whistles for 1 cup of dal or beans.', [
    ['Toor dal (kandi pappu)', '1 : 3 water', '3 to 4 whistles; no soak needed (30 min soak = faster)'],
    ['Moong dal (pesara pappu), split', '1 : 3', '2 whistles'],
    ['Masoor dal (red lentils)', '1 : 3', '2 whistles or 15 min in a pot'],
    ['Chana dal (senaga pappu)', '1 : 2.5', 'soak 1 h, 3 whistles'],
    ['Whole moong / masoor', '1 : 3', 'soak 4 h, 3 to 4 whistles'],
    ['Chickpeas (chole)', '1 : 3', 'soak 8 h, 5 to 6 whistles + 10 min low'],
    ['Rajma (kidney beans)', '1 : 3', 'soak 8 h, boil hard 10 min, 6 to 8 whistles'],
    ['Black urad (dal makhani)', '1 : 4', 'soak 8 h, 8 to 10 whistles, then simmer 1 h'],
  ], ['Add turmeric and a few drops of oil to stop foaming. Add salt after cooking for beans: it keeps the skins tender.', 'Always boil rajma hard for 10 minutes: undercooked kidney beans can make you sick.']);
  T('sugar-syrup', '🍯', 'Sugar syrup stages (for Indian sweets)', 'పాకం దశలు', 'Test by touching a drop of cooled syrup between thumb and finger and pulling apart.', [
    ['Thin syrup (no string)', '~103°C', 'gulab jamun, rasgulla soaking, jalebi (slightly sticky)'],
    ['Half string', '~105°C', 'jalebi, imarti, shakkarpara coating'],
    ['One string (ek taar)', '~107°C', 'besan laddoo, boondi laddoo, coconut laddoo'],
    ['Two string', '~110°C', 'barfi, coconut burfi, chikki (start)'],
    ['Three string / soft ball', '~113 to 116°C', 'mysore pak, dry coatings, fudge'],
    ['Hard crack', '~150°C', 'chikki, brittle, caramel shards'],
  ], ['Usual ratio: 1 part sugar to ½ part water for string syrups, 1 : 1 for soaking syrups.', 'A few drops of lemon juice stop the syrup from crystallising.']);
  T('oil-temps', '🌡️', 'Frying temperatures', 'వేయించే ఉష్ణోగ్రతలు', 'No thermometer? Drop in a small piece of batter or bread.', [
    ['Low, 150 to 160°C', 'rises slowly with gentle bubbles', 'first fry of fries, birista, thick vadas, murukku'],
    ['Medium, 170 to 175°C', 'rises in 2 to 3 seconds; bread browns in 60 seconds', 'pakoras, bajji, samosa (start at lower), cutlets'],
    ['High, 180 to 190°C', 'rises immediately and sizzles hard', 'puri, bhatura, papad, second fry of fries, appalam'],
    ['Too hot, above 200°C', 'smokes; outside browns before the inside cooks', 'lower the heat'],
  ], ['Fry in small batches: too many pieces drop the oil temperature and make food greasy.', 'Samosas start in warm oil (about 150°C) for 10 minutes, then the heat goes up: that gives blistered, crisp pastry.']);
  T('dough-hydration', '🫓', 'Dough water ratios', 'పిండి-నీళ్ళ నిష్పత్తి', 'Water as a share of flour weight. 100 g flour + 60 ml water = 60%.', [
    ['Puri, mathri, crackers', '45 to 50%', 'firm dough, fries crisp'],
    ['Roti / chapati / paratha', '60 to 68%', 'soft dough, rest 30 min (atta varies)'],
    ['Pizza dough', '60 to 70%', 'higher = more open, chewier crust'],
    ['Naan, kulcha', '65 to 70% (with yogurt)', 'soft and sticky'],
    ['Focaccia', '75 to 80%', 'very wet, stretched not kneaded'],
    ['Fresh pasta', '1 egg per 100 g flour', ''],
    ['Shortcrust pastry', '2 flour : 1 butter, little water', 'cold, barely mixed'],
  ]);
  T('seasoning-numbers', '🧂', 'Salt, acid & batter numbers', 'ఉప్పు & కొలతలు', 'The numbers good cooks quietly remember.', [
    ['Pasta water', '10 g salt per litre', 'should taste pleasantly salty'],
    ['General seasoning', 'about 1% salt by weight of the dish', '1 kg curry ≈ 10 g (2 tsp) salt'],
    ['Vinaigrette', '3 oil : 1 acid', 'plus mustard to hold it'],
    ['Quick pickle brine', '1 vinegar : 1 water, 1 tbsp sugar, 1½ tsp salt', 'per 250 ml'],
    ['Long-keeping oil pickle', '10 to 15% salt by vegetable weight', 'oil 1 cm above the top'],
    ['Avakaya', '1 mustard : 1 chili : 1 salt (by weight)', 'per 1 kg mango ≈ 100 g each'],
    ['Pakora / bajji batter', 'coats a spoon thickly and drips slowly', 'besan : water ≈ 1 : 0.6 by volume'],
    ['Dosa batter', 'pours like thick cream', 'idli batter: thick ribbon that holds shape'],
    ['Whole spices in tadka', '15 to 40 seconds', 'ground spices: 10 to 20 seconds, with a splash of water'],
    ['Béchamel', '1 tbsp butter + 1 tbsp flour per 250 ml milk', 'for a medium sauce'],
  ]);
})();
