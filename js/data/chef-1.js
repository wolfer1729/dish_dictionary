/* ==========================================================================
   Chef's library, part 1: the building blocks great cooks make from scratch.
   Item: s (section), id, icon, name, te (Telugu name), what, meta [makes, keeps, time],
   ing (same rows as dishes: [qty, unit, name, note], '# Group' strings),
   steps [[title, text]] (text uses [[technique]], {{180C}}, **bold**),
   tips [..], uses (regex on dish names, to link dishes that use it).
   ========================================================================== */
'use strict';
DD.CHEF = { sections: [], items: [] };
DD.chefSection = (id, icon, title, te, intro) => DD.CHEF.sections.push({ id, icon, title, te, intro });
DD.chefAdd = (s, id, icon, name, te, what, meta, ing, steps, tips, uses) => DD.CHEF.items.push({ s, id, icon, name, te, what, meta, ing, steps, tips: tips || [], uses: uses || '' });

(function () {
  const S_ = DD.chefSection, C = DD.chefAdd;

  S_('sauces', '🥣', 'Mother sauces', 'మూల సాస్‌లు', 'Five classic French sauces (plus pizza sauce) that hundreds of dishes are built on. Learn these and you can invent your own.');
  S_('gravies', '🍛', 'Indian base gravies', 'భారతీయ గ్రేవీ బేస్‌లు', 'Restaurant kitchens do not cook every curry from zero. They keep a few base gravies ready and finish each dish in minutes. Here is how.');
  S_('blends', '🥣', 'Spice blends (masalas)', 'మసాలా పొడులు', 'Home-ground masala smells twice as strong as a packet. Roast, cool, grind and store them right.');
  S_('tadka', '🔥', 'Tadkas (tempering)', 'పోపులు / తాలింపులు', 'Spices bloomed in hot fat and poured over a dish at the start or the end. The single biggest flavour trick in Indian cooking.');
  S_('chutneys', '🌿', 'Chutneys & pachadis', 'పచ్చళ్ళు', 'Fresh, cooked and ground chutneys: the sides that make a plain meal special.');
  S_('pickles', '🫙', 'Pickles (ooragaya)', 'ఊరగాయలు', 'Long-keeping oil pickles and quick fridge pickles, with the rules that stop them from spoiling.');

  /* ---------------- Mother sauces ---------------- */
  C('sauces', 'bechamel', '🥛', 'Béchamel (white sauce)', 'బెషామెల్ (తెల్ల సాస్)',
    'Milk thickened with a butter-and-flour roux. The base of lasagne, mac and cheese, gratins and creamy pasta bakes.',
    ['about 500 ml', '3 days in the fridge', '15 min'],
    [[30, 'g', 'butter'], [30, 'g', 'all-purpose flour'], [500, 'ml', 'milk', 'warm'], [0.25, 'tsp', 'nutmeg', 'freshly grated'], [0.5, 'tsp', 'salt'], [0.25, 'tsp', 'white pepper', 'or black']],
    [['Warm the milk', 'Heat the milk in a small pan or the microwave until it steams. Warm milk blends into the roux without lumps; cold milk seizes it.'],
      ['Make a white roux', 'Melt the butter in a heavy pan on medium-low. Add the flour and stir for **2 minutes** to make a [[roux]]. It should bubble gently and smell like biscuits, but stay pale. This cooks out the raw flour taste.'],
      ['Add the milk in stages', 'Take the pan off the heat. Pour in a splash of milk and [[whisk|whisk]] into a thick paste. Add the rest in three more additions, whisking smooth each time before adding more.'],
      ['Simmer until it coats a spoon', 'Back on medium-low, [[simmer]] for 8 to 10 minutes, stirring the bottom and corners with a spatula so it never catches. It is ready when it coats the back of a spoon and a finger drawn through stays clean.'],
      ['Season', 'Add nutmeg, salt and pepper. Taste. If it is too thick, whisk in a little more milk; too thin, simmer a few minutes more.']],
    ['Thickness guide per 500 ml milk: 15 g butter + 15 g flour for a pouring sauce, 30 + 30 for coating (most uses), 45 + 45 for a thick binding sauce (croquettes, cutlets).', 'Lumps? Whisk hard, or blend for 10 seconds. Never let it boil hard once the cheese is in.', 'To stop a skin forming, press baking paper or cling film right onto the surface.'],
    'lasagn|mac|gratin|croque|moussaka|bake|white sauce|alfredo');

  C('sauces', 'cheese-sauce', '🧀', 'Cheese sauce (Mornay)', 'చీజ్ సాస్',
    'Béchamel with cheese melted in. Pour it over pasta, vegetables, nachos or toast.',
    ['about 600 ml', '3 days in the fridge', '20 min'],
    [[500, 'ml', 'béchamel', 'freshly made, hot'], [100, 'g', 'cheddar', 'grated'], [30, 'g', 'parmesan', 'grated, optional'], [0.5, 'tsp', 'mustard', 'or a pinch of mustard powder'], [null, '', 'salt', 'to taste']],
    [['Take the béchamel off the heat', 'Cheese melts best below boiling. If the sauce bubbles after the cheese goes in, the fat separates and it turns grainy.'],
      ['Add cheese a handful at a time', 'Stir in the cheese in three handfuls, letting each melt before the next. Grate it fine: it melts faster and smoother.'],
      ['Sharpen and season', 'Stir in the mustard; it makes the cheese taste cheesier. Taste before salting, because cheese is already salty.']],
    ['Use a mix: a strong cheese for flavour (aged cheddar, parmesan) and a melty one for stretch (mozzarella, processed cheese).', 'Grainy sauce rescue: add a squeeze of lemon and a spoon of cream and whisk hard off the heat.'],
    'mac|cheese|nacho|gratin');

  C('sauces', 'veloute', '🍄', 'Velouté & mushroom sauce', 'వెలూటే / మష్‌రూమ్ సాస్',
    'Like béchamel, but made with stock instead of milk. Lighter, savoury and silky. Add mushrooms and cream for a classic mushroom sauce.',
    ['about 500 ml', '3 days in the fridge', '25 min'],
    [[30, 'g', 'butter'], [30, 'g', 'all-purpose flour'], [500, 'ml', 'vegetable stock', 'hot'], '# For mushroom sauce', [200, 'g', 'mushrooms', 'sliced'], [1, '', 'shallot', 'finely chopped'], [60, 'ml', 'cream'], [1, 'tsp', 'thyme', 'leaves'], [null, '', 'salt', 'and black pepper']],
    [['Cook a blond roux', 'Melt butter on medium, add flour and stir 3 to 4 minutes until it turns the colour of pale sand and smells nutty. A [[roux]] cooked slightly longer gives stock-based sauces more depth.'],
      ['Whisk in hot stock', 'Off the heat, whisk in the hot stock bit by bit until smooth. Return to the heat and [[simmer]] gently for 10 minutes, [[skim|skimming]] off any foam.'],
      ['For mushroom sauce: brown the mushrooms', 'In a separate pan, [[sear]] the mushrooms in a little butter on high heat without stirring for 2 minutes, until browned. Crowded mushrooms steam and go grey, so cook in two batches if needed. Add the shallot and thyme for 1 minute.'],
      ['Combine and finish', 'Tip the mushrooms into the velouté, add cream, simmer 3 minutes. Season with salt and plenty of pepper.']],
    ['Use the best stock you can: the sauce is only as good as the stock.', 'A spoon of soy sauce in the mushroom sauce adds a deep, meaty savouriness.'],
    'mushroom|stroganoff|pot pie|vol-au');

  C('sauces', 'tomato-sauce', '🍅', 'Classic tomato sauce', 'టమాటా సాస్',
    'The Italian everyday sauce: tomatoes, olive oil, garlic and basil, simmered until sweet. For pasta, pizza, parmigiana and shakshuka.',
    ['about 700 ml', '5 days in the fridge, 3 months frozen', '35 min'],
    [[3, 'tbsp', 'olive oil'], [4, 'cloves', 'garlic', 'thinly sliced'], [0.5, 'tsp', 'chili flakes', 'optional'], [800, 'g', 'canned tomatoes', 'or ripe tomatoes, peeled'], [1, 'tsp', 'salt'], [0.5, 'tsp', 'sugar', 'only if the tomatoes are sour'], [8, '', 'basil leaves']],
    [['Infuse the oil', 'Warm the olive oil on low with the garlic and chili flakes. Let the garlic sizzle gently for 2 minutes until just golden at the edges. Burnt garlic turns bitter, so keep the heat low.'],
      ['Add the tomatoes', 'Add the tomatoes and crush them with a spoon or potato masher. Add salt.'],
      ['Simmer down', '[[simmer|Simmer]] uncovered on medium-low for 20 to 25 minutes, stirring now and then, until thick enough that a spoon dragged through leaves a trail. Water cooking off is what concentrates the flavour.'],
      ['Finish with basil', 'Taste: if sharp, add the sugar. Tear in the basil off the heat. For a smooth sauce, blend it.']],
    ['Butter trick: stir 1 tbsp butter into the finished sauce for a rounder, sweeter taste.', 'For arrabbiata use 1 tsp chili flakes; for puttanesca add olives and capers.'],
    'pasta|spaghetti|pizza|parmigiana|shakshuka|penne|arrabbiata|lasagn');

  C('sauces', 'pizza-sauce', '🍕', 'No-cook pizza sauce', 'పిజ్జా సాస్',
    'Pizza sauce cooks on the pizza, so it starts raw: brighter and fresher than cooked sauce.',
    ['for 4 pizzas', '5 days in the fridge', '5 min'],
    [[400, 'g', 'canned tomatoes', 'whole'], [1, 'tbsp', 'olive oil'], [1, 'clove', 'garlic', 'grated'], [1, 'tsp', 'oregano', 'dried'], [0.75, 'tsp', 'salt'], [0.25, 'tsp', 'sugar']],
    [['Drain the tomatoes', 'Tip the tomatoes into a sieve for 5 minutes. Too much liquid makes a soggy pizza.'],
      ['Crush, do not blend', 'Crush them by hand or pulse 2 to 3 times. Blending whips in air and turns the sauce pink.'],
      ['Season', 'Stir in oil, garlic, oregano, salt and sugar. Use about 3 tbsp per 30 cm pizza: a thin layer.']],
    ['Indian pizza sauce: add ½ tsp Kashmiri chili powder and ½ tsp mixed herbs.'],
    'pizza|calzone');

  C('sauces', 'brown-sauce', '🟫', 'Brown sauce & mushroom gravy', 'బ్రౌన్ సాస్',
    'A deep vegetarian version of French brown sauce (espagnole): browned vegetables, a dark roux and mushroom stock. Pour it over mash, pies and roasts.',
    ['about 500 ml', '4 days in the fridge', '45 min'],
    [[30, 'g', 'butter'], [1, '', 'onion', 'finely chopped'], [1, '', 'carrot', 'finely chopped'], [1, '', 'celery stick', 'finely chopped'], [30, 'g', 'all-purpose flour'], [1, 'tbsp', 'tomato paste'], [600, 'ml', 'mushroom stock', 'hot'], [1, 'tbsp', 'soy sauce'], [1, '', 'bay leaf'], [2, '', 'thyme sprigs'], [null, '', 'black pepper']],
    [['Brown the vegetables', 'Melt butter on medium. Cook onion, carrot and celery for 10 minutes, stirring often, until deep golden. This browning is where the colour and flavour come from.'],
      ['Cook a brown roux', 'Sprinkle in the flour and keep stirring for 5 to 6 minutes until it smells toasty and turns the colour of peanut butter. Stir constantly at this stage: brown roux burns quickly.'],
      ['Add tomato paste', 'Stir in the tomato paste for 1 minute until it darkens slightly.'],
      ['Whisk in stock and simmer', 'Whisk in the hot stock a little at a time. Add soy sauce, bay and thyme. [[simmer|Simmer]] gently 20 minutes, [[skim|skimming]] the top.'],
      ['Strain and finish', 'Pour through a sieve, pressing the vegetables. Season with pepper. For shine, whisk in a small knob of cold butter at the end ([[mount-butter|mount with butter]]).']],
    ['Darker roux = more flavour but less thickening power. If it is thin, simmer longer.'],
    'pie|mash|poutine|gravy|shepherd|loco');

  C('sauces', 'hollandaise', '🍋', 'Hollandaise (contains egg)', 'హాలండైస్ (గుడ్డుతో)',
    'Warm butter whisked into egg yolks and lemon: a rich, tangy sauce for eggs Benedict, asparagus and grilled vegetables.',
    ['about 200 ml', 'serve the same day, keep warm', '15 min'],
    [[2, '', 'egg yolks'], [1, 'tbsp', 'lemon juice'], [1, 'tbsp', 'water'], [120, 'g', 'butter', 'melted and warm'], [null, '', 'salt'], [1, 'pinch', 'cayenne']],
    [['Set up a gentle water bath', 'Bring 3 cm of water to a bare [[simmer]] in a pan. Choose a heatproof bowl that sits on top without touching the water.'],
      ['Whisk the yolks', 'Whisk the yolks, lemon juice and water in the bowl over the steam for 2 to 3 minutes until thick, pale and the whisk leaves trails (ribbon stage). Lift the bowl off if the edges start to look scrambled.'],
      ['Drizzle in the butter', 'Off the heat, drip in the warm butter a teaspoon at a time while [[whisk|whisking]] constantly, then in a thin stream once it thickens. This is an [[emulsify|emulsion]]: too fast and it splits.'],
      ['Season and hold', 'Add salt and cayenne. Keep it warm (not hot) in a flask or over warm water. If too thick, whisk in a few drops of warm water.']],
    ['Split sauce rescue: put a fresh yolk and 1 tbsp warm water in a clean bowl and whisk the split sauce into it drop by drop.', 'Add chopped tarragon and a shallot reduction to make béarnaise.'],
    'benedict|asparagus');

  /* ---------------- Indian base gravies ---------------- */
  C('gravies', 'onion-tomato-masala', '🧅', 'Onion-tomato masala (master base)', 'ఉల్లి-టమాటా మసాలా',
    'The workhorse of North Indian cooking. Make a big batch, freeze it in cubes, and chole, rajma, aloo matar, egg curry and mixed veg take 15 minutes.',
    ['about 600 g (8 to 10 curries)', '5 days in the fridge, 3 months frozen', '45 min'],
    [[4, 'tbsp', 'neutral oil'], [1, 'tsp', 'cumin seeds'], [2, '', 'bay leaves'], [400, 'g', 'onions', 'finely chopped (4 medium)'], [1.5, 'tbsp', 'ginger-garlic paste'], [2, '', 'green chilies', 'slit'], [1, 'tsp', 'turmeric'], [2, 'tsp', 'Kashmiri chili powder'], [1, 'tbsp', 'ground coriander'], [1, 'tsp', 'ground cumin'], [400, 'g', 'tomatoes', 'pureed (4 medium)'], [1.5, 'tsp', 'salt']],
    [['Crackle the whole spices', 'Heat the oil in a wide heavy pan on medium. Add cumin seeds and bay leaves; they should sizzle and darken one shade in about 20 seconds. This is a quick [[tadka]].'],
      ['Brown the onions properly', 'Add the onions and a pinch of the salt (salt pulls out water so they cook faster). Cook 15 to 18 minutes, stirring every minute or two, until **deep golden brown**, not just soft. This colour decides the colour and sweetness of every curry you make with it. If they catch, add 1 tbsp water and scrape.'],
      ['Ginger-garlic and chilies', 'Add the ginger-garlic paste and green chilies. Stir 1 to 2 minutes until the raw, sharp smell is gone.'],
      ['Bloom the powders', 'Lower the heat. Add turmeric, chili, coriander and cumin with 2 tbsp water (the water stops ground spices from burning). Stir 30 seconds to [[bloom]] them.'],
      ['Cook the tomatoes down', 'Add the tomato puree and remaining salt. Cook on medium, stirring often, for 12 to 15 minutes. This is [[bhuna]]: the masala darkens, thickens into a paste, and **oil separates at the edges**. That oil is the sign it is done; undercooked masala tastes raw and sour.'],
      ['Cool and store', 'Cool completely. Fridge in a clean jar, or freeze in an ice-cube tray and keep the cubes in a bag. Use 3 to 4 tbsp (or 3 cubes) per 2 servings of curry.']],
    ['To use: heat 1 tsp oil, add the masala, warm 2 minutes, add your main ingredient (boiled chickpeas, paneer, potatoes, eggs), water, simmer 8 to 10 minutes, finish with garam masala and coriander.', 'Never rush the onions with high heat: they burn outside and stay raw inside.', 'Restaurants add 1 tbsp cashew paste per serving for a richer gravy.'],
    'chole|rajma|aloo|matar|egg curry|mix veg|kadai|chana|dum aloo|curry');

  C('gravies', 'makhani-gravy', '🧈', 'Makhani (butter) gravy', 'మఖనీ గ్రేవీ',
    'The silky orange restaurant gravy behind paneer butter masala, dal makhani-style dishes and malai kofta. Tomatoes and cashews, cooked, blended and finished with butter.',
    ['about 600 ml (4 servings)', '4 days in the fridge, 2 months frozen (before cream)', '40 min'],
    [[1, 'tbsp', 'neutral oil'], [2, '', 'green cardamom pods'], [3, '', 'cloves'], [1, 'piece', 'cinnamon', '2 cm'], [1, '', 'onion', 'roughly chopped, optional'], [1, 'tbsp', 'ginger-garlic paste'], [500, 'g', 'tomatoes', 'roughly chopped'], [40, 'g', 'cashews'], [250, 'ml', 'water'], '# To finish', [30, 'g', 'butter'], [2, 'tsp', 'Kashmiri chili powder'], [1, 'tsp', 'sugar', 'or honey'], [1, 'tsp', 'kasuri methi'], [60, 'ml', 'cream'], [1, 'tsp', 'salt'], [0.5, 'tsp', 'garam masala']],
    [['Soften everything together', 'Heat oil, add cardamom, cloves and cinnamon for 20 seconds. Add onion (if using) for 3 minutes, then ginger-garlic paste for 1 minute. Add tomatoes, cashews and water. Cover and [[simmer]] 15 minutes until the tomatoes collapse.'],
      ['Blend very smooth', 'Cool for 5 minutes, remove the cinnamon stick, and blend until completely smooth, 1 to 2 minutes. For a true restaurant finish, push it through a sieve: this is what makes it velvet-smooth.'],
      ['Cook in butter', 'Melt the butter in the same pan. Add the chili powder for 10 seconds (it colours the butter red), then pour in the puree. It will splutter, so stand back. Cook on medium-low 8 to 10 minutes, stirring, until it thickens and glossy butter shows on top.'],
      ['Balance and finish', 'Add salt and sugar. Crush the kasuri methi between your palms over the pan (rubbing releases its aroma). Stir in cream and garam masala, simmer 1 minute. Taste: it should be tangy, sweet, buttery and gently spiced, all at once.']],
    ['Add paneer, boiled vegetables, kofta or soya chunks in the last 3 minutes.', 'Too sour? More cream and a pinch of sugar. Too sweet? A squeeze of lemon.', 'Kashmiri chili gives the red colour without too much heat; for more heat add ¼ tsp regular chili.'],
    'butter|makhani|malai kofta|lababdar|tikka masala');

  C('gravies', 'white-gravy', '🤍', 'White (shahi korma) gravy', 'తెల్ల గ్రేవీ (షాహీ కుర్మా)',
    'A pale, mild, nutty gravy from boiled onions, cashews and yogurt. The Mughlai base for navratan korma, shahi paneer and malai kofta.',
    ['about 500 ml (4 servings)', '3 days in the fridge', '35 min'],
    [[2, '', 'onions', 'quartered'], [40, 'g', 'cashews'], [1, 'tbsp', 'melon seeds', 'or 10 almonds, optional'], [2, '', 'green chilies'], [250, 'ml', 'water'], [2, 'tbsp', 'ghee'], [1, '', 'bay leaf'], [3, '', 'green cardamom pods'], [3, '', 'cloves'], [1, 'tsp', 'ginger-garlic paste'], [100, 'g', 'yogurt', 'whisked smooth'], [0.5, 'tsp', 'white pepper'], [60, 'ml', 'cream'], [0.25, 'tsp', 'cardamom powder'], [1, 'tsp', 'sugar'], [1, 'tsp', 'salt']],
    [['Boil, do not brown', 'Boil the onions, cashews, melon seeds and green chilies in the water for 8 minutes. Boiling (instead of frying) keeps the gravy white and sweet.'],
      ['Blend to a silky paste', 'Blend with the cooking water until perfectly smooth.'],
      ['Temper in ghee', 'Heat ghee on low. Add bay, cardamom and cloves for 20 seconds. Add the ginger-garlic paste for 30 seconds without letting it colour.'],
      ['Cook the paste gently', 'Add the onion-cashew paste. Cook on low 6 to 8 minutes, stirring often, until it thickens and the raw onion smell is gone. Keep the heat low; any browning tints the gravy.'],
      ['Add yogurt off the heat', 'Take the pan off the heat and stir in the whisked yogurt (adding yogurt to a boiling pan makes it split). Return to low heat and simmer 3 minutes, stirring.'],
      ['Finish', 'Add salt, sugar, white pepper, cream and cardamom powder. Simmer 2 minutes. Add water to reach a pouring consistency.']],
    ['Use white pepper, not black, to keep the colour clean.', 'A few drops of kewra or rose water at the end give a royal, wedding-style aroma.'],
    'korma|shahi|malai|navratan|pasanda|reshmi');

  C('gravies', 'green-gravy', '🥬', 'Bright green palak gravy', 'పాలకూర గ్రేవీ',
    'Spinach puree that stays emerald green. The secret is a short blanch, an ice bath and adding it to the pan last.',
    ['about 400 ml (3 servings)', '2 days in the fridge', '25 min'],
    [[250, 'g', 'spinach', 'washed, thick stems removed'], [2, '', 'green chilies'], [1, 'tbsp', 'ghee'], [1, 'tsp', 'cumin seeds'], [4, 'cloves', 'garlic', 'chopped'], [1, '', 'onion', 'finely chopped'], [1, '', 'tomato', 'chopped'], [0.5, 'tsp', 'garam masala'], [0.75, 'tsp', 'salt'], [2, 'tbsp', 'cream']],
    [['Blanch and shock', 'Drop the spinach into boiling salted water for **1 minute** only, then lift it into a bowl of ice water. This is [[blanch]]ing: the cold bath locks in the green colour.'],
      ['Blend', 'Squeeze lightly and blend with the green chilies and 2 to 3 tbsp of the ice water to a smooth puree.'],
      ['Make a small base', 'Heat ghee, crackle cumin, add garlic until golden, then onion for 6 minutes until soft and light golden. Add tomato and cook 4 minutes until soft.'],
      ['Add the puree last', 'Add the spinach puree, salt and garam masala. Simmer only **2 to 3 minutes**. Longer cooking turns it olive green and dull.'],
      ['Finish', 'Swirl in cream. Add paneer, corn, potatoes or boiled chickpeas, just to warm through.']],
    ['A pinch of sugar or a few cashews blended in softens any bitterness from older spinach.', 'Methi (fenugreek) leaves, 2 tbsp, blended with the spinach give a restaurant flavour.'],
    'palak|saag|spinach|hariyali');

  C('gravies', 'kadai-masala', '🫑', 'Kadai masala & kadai gravy', 'కడాయి మసాలా',
    'A coarse, fresh-roasted spice mix of coriander and dried chilies, tossed with peppers and onions in a hot wok (kadai).',
    ['masala for 4 dishes', 'masala: 1 month airtight', '20 min'],
    ['# Kadai masala', [2, 'tbsp', 'coriander seeds'], [1, 'tsp', 'cumin seeds'], [4, '', 'dried red chilies'], [1, 'tsp', 'black peppercorns'], [0.5, 'tsp', 'fennel seeds'], '# For one kadai dish (2 servings)', [1, 'tbsp', 'neutral oil'], [1, '', 'capsicum', 'in 2 cm squares'], [1, '', 'onion', 'in petals'], [4, 'tbsp', 'onion-tomato masala'], [200, 'g', 'paneer', 'or mushrooms or mixed vegetables'], [0.5, 'tsp', 'kasuri methi'], [0.5, 'tsp', 'salt']],
    [['Dry-roast the spices', '[[toast|Dry-toast]] coriander, cumin, chilies, pepper and fennel in a dry pan on medium-low for 3 to 4 minutes, shaking, until the coriander turns a shade darker and smells warm.'],
      ['Grind coarse', 'Cool completely, then pulse to a coarse powder. Coarse texture is the signature of kadai dishes.'],
      ['Flash-fry the vegetables', 'Heat oil until shimmering on high. Toss the capsicum and onion petals for 2 minutes: you want them charred at the edges and still crunchy.'],
      ['Bring it together', 'Add the onion-tomato masala and 2 tsp kadai masala; stir 1 minute. Add paneer and a splash of water, toss 2 minutes. Finish with crushed kasuri methi and salt.']],
    ['Add 1 tsp of kadai masala to the dish right at the end too: the second dose gives a fresh, roasted aroma.'],
    'kadai|karahi');

  C('gravies', 'kurma-masala', '🥥', 'Coconut kurma paste (South Indian)', 'కుర్మా మసాలా (కొబ్బరి)',
    'A ground paste of coconut, poppy seeds, cashews and fennel: the creamy base of vegetable kurma, served with parotta, chapati and idiyappam.',
    ['paste for 4 servings', '2 days in the fridge, 1 month frozen', '15 min'],
    [[80, 'g', 'grated coconut', 'fresh or frozen (1 cup)'], [1, 'tbsp', 'poppy seeds', 'soaked 15 min in warm water'], [8, '', 'cashews'], [1, 'tsp', 'fennel seeds'], [3, '', 'green chilies'], [1, 'piece', 'ginger', '2 cm'], [3, 'cloves', 'garlic'], [0.5, 'tsp', 'whole black pepper'], [1, 'piece', 'cinnamon', '2 cm'], [3, '', 'cloves'], [120, 'ml', 'water']],
    [['Soak the poppy seeds', 'Soak poppy seeds in warm water for 15 minutes: tiny seeds do not grind smooth when dry.'],
      ['Grind everything fine', 'Blend coconut, drained poppy seeds, cashews, fennel, chilies, ginger, garlic, pepper, cinnamon and cloves with water to a very fine paste, 2 minutes. Rub a little between your fingers: it should feel smooth, not gritty.'],
      ['How to use it', 'Fry onion and tomato, add boiled mixed vegetables, then the paste and 1 cup water. [[simmer|Simmer]] on low 8 to 10 minutes; do not boil hard or the coconut splits. Finish with a curry-leaf [[tadka]].']],
    ['For a white kurma skip turmeric and chili powder; for a hotel-style red kurma add 1 tsp chili powder with the onions.'],
    'kurma|korma|stew|avial');

  C('gravies', 'chettinad-masala', '🌶️', 'Chettinad masala paste', 'చెట్టినాడ్ మసాలా',
    'Tamil Nadu’s fiery, deeply roasted masala of pepper, fennel, coriander, dried chilies and coconut. Turns mushrooms, potatoes or vegetables into a bold curry.',
    ['paste for 4 servings', '3 days in the fridge, 1 month frozen', '20 min'],
    [[1, 'tbsp', 'coriander seeds'], [1, 'tsp', 'cumin seeds'], [1, 'tsp', 'fennel seeds'], [1.5, 'tsp', 'black peppercorns'], [6, '', 'dried red chilies'], [1, '', 'star anise'], [1, 'tsp', 'poppy seeds'], [4, 'tbsp', 'grated coconut'], [1, 'tsp', 'neutral oil'], [6, '', 'shallots', 'peeled'], [80, 'ml', 'water']],
    [['Roast in stages', 'In 1 tsp oil on medium-low, roast chilies first (1 minute, until they puff), then coriander, cumin, fennel, pepper and star anise (2 minutes), then poppy seeds and coconut (2 to 3 minutes) until the coconut is golden brown. Roasting the coconut is what makes Chettinad masala dark and nutty.'],
      ['Soften the shallots', 'Push spices aside and cook the shallots 3 minutes until soft.'],
      ['Grind', 'Cool and grind with water to a thick paste.'],
      ['Use', 'Fry onions and tomatoes with curry leaves, add the paste, cook 4 minutes until oil separates, then add your vegetables or mushrooms and water.']],
    ['Kalpasi (stone flower), a pinch, is the traditional secret ingredient if you can find it.'],
    'chettinad');

  C('gravies', 'pulusu-base', '🟤', 'Tamarind pulusu base', 'పులుసు',
    'The Andhra and Telangana sour-spicy tamarind stew base. Cook vegetables in it for sorakaya, bendakaya or mixed vegetable pulusu.',
    ['4 servings', '3 days in the fridge (tastes better next day)', '30 min'],
    [[30, 'g', 'tamarind', 'lemon-sized ball'], [500, 'ml', 'water', 'warm'], [2, 'tbsp', 'neutral oil'], [0.5, 'tsp', 'mustard seeds'], [0.5, 'tsp', 'cumin seeds'], [0.25, 'tsp', 'fenugreek seeds'], [2, '', 'dried red chilies'], [1, 'sprig', 'curry leaves'], [0.25, 'tsp', 'asafoetida'], [1, '', 'onion', 'sliced'], [3, '', 'green chilies', 'slit'], [0.5, 'tsp', 'turmeric'], [1.5, 'tsp', 'red chili powder'], [1, 'tsp', 'ground coriander'], [25, 'g', 'jaggery', 'grated'], [1.25, 'tsp', 'salt'], [1, 'tsp', 'rice flour', 'mixed in 2 tbsp water, optional']],
    [['Extract the tamarind', 'Soak tamarind in warm water 15 minutes. Squeeze and mash it with your fingers, then strain, pressing the pulp. Repeat once with a little more water to get all the sourness out.'],
      ['Temper', 'Heat oil. Add mustard seeds and wait until they **pop fully**, then cumin, fenugreek, dried chilies, curry leaves and asafoetida (10 seconds). Fenugreek turns bitter if it goes dark brown, so move fast. This is the [[tadka]].'],
      ['Cook onions and vegetables', 'Add onion and green chilies, cook 3 minutes. Add your vegetables (bottle gourd, okra, drumsticks, brinjal) with turmeric and cook 3 to 4 minutes.'],
      ['Simmer with tamarind', 'Add chili powder, coriander, tamarind water, jaggery and salt. [[simmer|Simmer]] uncovered 12 to 15 minutes until the vegetables are tender and the **raw tamarind smell is gone**.'],
      ['Thicken and rest', 'For a slightly thicker pulusu, stir in the rice-flour slurry and simmer 2 minutes. Rest 30 minutes before serving: the flavours deepen.']],
    ['Balance rule: sour first, then sweet (jaggery) just enough to round the edges, then salt. Taste after each.', 'Tamarind concentrate: use 1½ tsp instead of the ball, but fresh pulp tastes brighter.'],
    'pulusu|sambar|kuzhambu|rasam|gojju');

  C('gravies', 'salan-paste', '🥜', 'Peanut-sesame-coconut paste (salan masala)', 'సాలన్ మసాలా (పల్లీ-నువ్వులు)',
    'The Hyderabadi paste behind mirchi ka salan and bagara baingan: roasted peanuts, sesame and dry coconut, ground with tamarind.',
    ['for 4 servings', '3 days in the fridge', '20 min'],
    [[3, 'tbsp', 'peanuts'], [2, 'tbsp', 'sesame seeds'], [2, 'tbsp', 'dry coconut', 'desiccated or grated copra'], [1, 'tsp', 'coriander seeds'], [1, 'tsp', 'cumin seeds'], [15, 'g', 'tamarind', 'soaked in 100 ml warm water'], [1, 'tsp', 'red chili powder'], [0.5, 'tsp', 'turmeric'], [10, 'g', 'jaggery']],
    [['Roast separately', 'Dry-roast peanuts on medium-low 4 minutes until spotted brown; tip out. Roast sesame 1 to 2 minutes until it starts to pop; tip out. Roast coconut, coriander and cumin 1 to 2 minutes until golden. Each cooks at a different speed, so roasting separately prevents burning.'],
      ['Grind to a smooth paste', 'Cool. Grind dry to a powder first, then add tamarind water, chili, turmeric and jaggery and grind to a smooth, thick paste.'],
      ['Cook it out', 'Fry it in oil after a mustard-cumin-curry leaf tempering for 5 minutes on low, until oil separates, then add water and your fried chilies or brinjals and simmer 10 minutes.']],
    ['The nutty paste catches easily: stir from the bottom and keep the heat low.'],
    'salan|baingan|bagara|gutti');

  /* ---------------- Spice blends ---------------- */
  C('blends', 'garam-masala', '🟤', 'Garam masala (Punjabi style)', 'గరం మసాలా',
    'The warm finishing blend of North India. Add it at the end of cooking for aroma, not at the start.',
    ['about 70 g', '3 months airtight, away from light', '20 min'],
    [[2, 'tbsp', 'coriander seeds'], [2, 'tbsp', 'cumin seeds'], [1, 'tbsp', 'black peppercorns'], [1, 'tbsp', 'green cardamom pods'], [2, '', 'black cardamom'], [1, 'tsp', 'cloves'], [2, 'piece', 'cinnamon', '5 cm'], [3, '', 'bay leaves'], [1, '', 'mace', 'blade'], [0.25, '', 'nutmeg', 'whole']],
    [['Toast gently', '[[toast|Dry-toast]] everything except nutmeg in a heavy pan on low for 4 to 5 minutes, shaking often, until the cumin darkens slightly and the kitchen smells warm. Low heat matters: burnt cardamom and cloves turn bitter.'],
      ['Cool completely', 'Spread on a plate and cool for 15 minutes. Warm spices ground immediately release oil and turn into a damp clump.'],
      ['Grind fine', 'Grate in the nutmeg. Grind in a dry spice grinder in short bursts until fine. Sift through a tea strainer and regrind the coarse bits.'],
      ['Store', 'Store in a small airtight glass jar in a dark cupboard. Make small batches often rather than one huge batch.']],
    ['Use ½ tsp per 4 servings, stirred in during the last 2 minutes.', 'Kashmiri-style: double the black cardamom and add 1 tsp fennel and ½ tsp dry ginger.', 'For biryani masala add 1 tsp shahi jeera, 2 star anise, 1 tsp fennel and 1 tbsp dried rose petals.'],
    'masala|curry|biryani|pulao|kofta|chole');

  C('blends', 'sambar-powder', '🟠', 'Sambar powder', 'సాంబారు పొడి',
    'A roasted blend of coriander, dried chilies, lentils and fenugreek that gives sambar its body and aroma.',
    ['about 150 g', '3 months airtight', '25 min'],
    [[40, 'g', 'coriander seeds', '½ cup'], [15, '', 'dried red chilies', 'half Byadgi for colour, half Guntur for heat'], [2, 'tbsp', 'chana dal'], [1, 'tbsp', 'urad dal'], [1, 'tbsp', 'toor dal'], [1, 'tbsp', 'cumin seeds'], [1, 'tsp', 'black peppercorns'], [1, 'tsp', 'fenugreek seeds'], [1, 'sprig', 'curry leaves'], [1, 'tsp', 'turmeric'], [0.5, 'tsp', 'asafoetida'], [1, 'tsp', 'neutral oil']],
    [['Roast the chilies', 'Warm ½ tsp oil on low, roast the chilies for 1 to 2 minutes until they puff and turn crisp, not black. Tip out.'],
      ['Roast the dals', 'In the rest of the oil, roast chana, urad and toor dal for 3 to 4 minutes until golden and nutty. Dals give sambar powder its thickening body.'],
      ['Roast the seeds', 'Add coriander, cumin, pepper and fenugreek and roast 2 to 3 minutes until fragrant and the coriander turns a shade darker. Add curry leaves at the end and stir until crisp.'],
      ['Cool, grind, add turmeric and hing', 'Cool fully. Grind everything with the turmeric and asafoetida to a fine powder.']],
    ['Use 1½ to 2 tbsp for 4 servings of sambar, added with the tamarind water.', 'Andhra-style adds 1 tbsp dry coconut for a rounder taste.'],
    'sambar|kuzhambu|pulusu');

  C('blends', 'rasam-powder', '🔴', 'Rasam powder', 'రసం పొడి',
    'A peppery, cumin-heavy blend for thin, soothing rasam. Lighter than sambar powder: less lentil, more pepper.',
    ['about 80 g', '3 months airtight', '15 min'],
    [[4, 'tbsp', 'coriander seeds'], [2, 'tbsp', 'cumin seeds'], [1, 'tbsp', 'black peppercorns'], [1, 'tbsp', 'toor dal'], [6, '', 'dried red chilies'], [1, 'sprig', 'curry leaves'], [0.5, 'tsp', 'turmeric']],
    [['Dry-roast', '[[toast|Dry-toast]] toor dal 2 minutes, then add chilies, coriander, cumin and pepper for 2 to 3 minutes on low until fragrant. Add curry leaves until crisp.'],
      ['Cool and grind', 'Cool completely and grind with turmeric. Keep it slightly coarse: rasam tastes better with texture.']],
    ['Rasam must never boil hard after the powder goes in: bring it to a froth, then switch off.', 'Use 1 tbsp for 4 servings.'],
    'rasam|charu');

  C('blends', 'chaat-masala', '🍋', 'Chaat masala', 'చాట్ మసాలా',
    'The tangy, salty, funky sprinkle that makes chaat, fruit, raita, fries and salads taste exciting. Black salt gives the eggy-sulphur note.',
    ['about 60 g', '3 months airtight', '10 min'],
    [[2, 'tbsp', 'cumin seeds'], [1, 'tbsp', 'coriander seeds'], [1, 'tsp', 'black peppercorns'], [0.5, 'tsp', 'ajwain'], [2, 'tbsp', 'amchur'], [1, 'tbsp', 'black salt'], [1, 'tsp', 'salt'], [1, 'tsp', 'dried mint'], [0.5, 'tsp', 'dry ginger powder'], [0.25, 'tsp', 'asafoetida'], [0.5, 'tsp', 'red chili powder']],
    [['Roast the seeds', '[[toast|Dry-toast]] cumin, coriander, pepper and ajwain on low for 2 to 3 minutes until the cumin darkens.'],
      ['Grind with everything', 'Cool. Grind with the amchur, both salts, mint, ginger, asafoetida and chili until very fine. Sift.']],
    ['Sprinkle just before serving: its sourness fades with heat.', 'Rub dried mint between your palms before adding to wake it up.'],
    'chaat|pani puri|bhel|papdi|sev|chana|fruit|raita|aloo tikki');

  C('blends', 'goda-masala', '⚫', 'Goda masala (Maharashtrian)', 'గోడా మసాలా',
    'A dark, sweet-smoky blend with sesame and dry coconut, used in Maharashtrian amti, masale bhat and usal.',
    ['about 100 g', '3 months airtight', '25 min'],
    [[4, 'tbsp', 'coriander seeds'], [1, 'tbsp', 'cumin seeds'], [2, 'tbsp', 'sesame seeds'], [3, 'tbsp', 'dry coconut', 'grated'], [1, 'piece', 'cinnamon', '5 cm'], [8, '', 'cloves'], [1, 'tsp', 'black peppercorns'], [2, '', 'bay leaves'], [1, '', 'black cardamom'], [1, 'tbsp', 'stone flower', 'dagad phool, optional'], [1, 'tsp', 'neutral oil']],
    [['Roast in a drop of oil', 'Roast each spice separately in a few drops of oil on low until a shade darker: coriander 3 min, cumin 1 min, sesame until it pops, coconut until deep golden. Goda means sweet: the dark, slow roast creates that sweetness.'],
      ['Grind', 'Cool and grind to a fine, slightly oily powder.']],
    ['Use 1 tsp in amti dal or 1 tbsp in masale bhat.'],
    'usal|amti|misal|masale bhat|bharli');

  C('blends', 'pav-bhaji-masala', '🟥', 'Pav bhaji masala', 'పావ్ భాజీ మసాలా',
    'The tangy, red street-food blend for Mumbai pav bhaji, also great on tawa vegetables and pulao.',
    ['about 60 g', '3 months airtight', '15 min'],
    [[2, 'tbsp', 'coriander seeds'], [1, 'tbsp', 'cumin seeds'], [1, 'tsp', 'fennel seeds'], [6, '', 'dried red chilies', 'Kashmiri'], [1, 'tsp', 'black peppercorns'], [1, '', 'black cardamom'], [4, '', 'cloves'], [1, 'piece', 'cinnamon', '3 cm'], [1, 'tbsp', 'amchur'], [1, 'tsp', 'black salt'], [0.5, 'tsp', 'dry ginger powder'], [0.5, 'tsp', 'turmeric']],
    [['Roast whole spices', '[[toast|Dry-toast]] all the whole spices on low for 3 minutes until fragrant and the chilies are crisp.'],
      ['Grind with the powders', 'Cool, grind fine with amchur, black salt, ginger and turmeric.']],
    ['Add 2 tsp to bhaji while mashing, and a pinch more to the butter you toast the pav in.'],
    'pav bhaji|tawa|pulao');

  C('blends', 'karam-podi', '🔥', 'Idli karam podi (gunpowder)', 'ఇడ్లీ కారం పొడి',
    'The Andhra and Tamil dry chutney powder of roasted lentils, chilies and sesame. Mix with ghee or sesame oil and eat with idli, dosa and hot rice.',
    ['about 200 g', '2 months airtight', '20 min'],
    [[4, 'tbsp', 'urad dal'], [3, 'tbsp', 'chana dal'], [12, '', 'dried red chilies'], [2, 'tbsp', 'sesame seeds'], [6, 'cloves', 'garlic', 'optional, Andhra style'], [1, 'sprig', 'curry leaves'], [0.25, 'tsp', 'asafoetida'], [1, 'tsp', 'salt'], [1, 'tsp', 'jaggery', 'optional'], [1, 'tsp', 'neutral oil']],
    [['Roast the dals slowly', 'In 1 tsp oil on medium-low, roast urad and chana dal for 5 to 6 minutes, stirring, until deep golden and crisp. Undercooked dal makes a raw-tasting, hard powder.'],
      ['Roast the rest', 'Roast chilies until crisp, sesame until it pops, curry leaves until they crumble, and the garlic for 2 minutes. Add asafoetida last.'],
      ['Grind coarse', 'Cool completely. Grind to a slightly coarse, sandy powder with salt and jaggery. Pulse in short bursts so it does not turn oily.']],
    ['Serve: a spoon of podi with a well in the middle filled with ghee or sesame oil.', 'Add a handful of roasted peanuts or flax seeds for variety.'],
    'idli|dosa|uttapam|pesarattu|upma');

  C('blends', 'kobbari-karam', '🥥', 'Kobbari karam (Andhra coconut-chili powder)', 'కొబ్బరి కారం',
    'A rustic Andhra powder of dry coconut, red chili and garlic. Stir into fries (vepudu), stuffed brinjal or eat with rice and ghee.',
    ['about 150 g', '1 month airtight', '15 min'],
    [[100, 'g', 'dry coconut', 'grated'], [8, '', 'dried red chilies'], [1, 'tsp', 'cumin seeds'], [8, 'cloves', 'garlic'], [1, 'tsp', 'salt']],
    [['Roast coconut', '[[toast|Dry-toast]] coconut on low for 3 to 4 minutes until light golden. Tip out.'],
      ['Roast chilies and cumin', 'Roast chilies and cumin 1 to 2 minutes until crisp.'],
      ['Pound with garlic', 'Grind chilies, cumin and salt first, then add coconut and raw garlic and pulse coarse. Traditionally it is pounded in a [[pound|mortar]] for a better texture.']],
    ['Add 1 tbsp to dondakaya, bendakaya or aloo fry in the last 2 minutes.'],
    'vepudu|fry|gutti|vankaya|bendakaya|dondakaya');

  C('blends', 'zaatar', '🌿', 'Za’atar', 'జాతర్',
    'A Middle Eastern blend of dried thyme, sumac and toasted sesame. Mix with olive oil for flatbreads, or sprinkle on eggs, salads and labneh.',
    ['about 60 g', '2 months airtight', '5 min'],
    [[3, 'tbsp', 'thyme', 'dried (or oregano)'], [1.5, 'tbsp', 'sumac'], [2, 'tbsp', 'sesame seeds', 'toasted'], [0.5, 'tsp', 'salt']],
    [['Toast sesame', 'Toast sesame in a dry pan 1 to 2 minutes until golden and popping.'],
      ['Mix', 'Rub the thyme between your palms to a fine crumble. Mix with sumac, sesame and salt. Do not grind: whole sesame is part of the texture.']],
    ['Mix 2 tbsp with 4 tbsp olive oil and spread on flatbread before baking (manakish).'],
    'manakish|labneh|fattoush|hummus|flatbread');

  C('blends', 'cajun', '🌶️', 'Cajun / Creole seasoning', 'కాజున్ మసాలా',
    'A smoky, peppery American Southern blend for grilled corn, potatoes, paneer or tofu, beans and rice.',
    ['about 60 g', '6 months airtight', '5 min'],
    [[2, 'tbsp', 'paprika', 'smoked if possible'], [1, 'tbsp', 'garlic powder'], [1, 'tbsp', 'onion powder'], [2, 'tsp', 'black pepper'], [1, 'tsp', 'cayenne'], [2, 'tsp', 'oregano', 'dried'], [2, 'tsp', 'thyme', 'dried'], [2, 'tsp', 'salt']],
    [['Mix', 'Stir everything together and store in a jar. No roasting needed: the powders toast when they hit the hot pan.']],
    ['Use 2 tsp per 500 g of vegetables, tossed with oil before roasting.'],
    'cajun|jambalaya|gumbo|creole|blackened|red beans');

  C('blends', 'italian-herbs', '🌿', 'Italian herb mix', 'ఇటాలియన్ హెర్బ్స్',
    'Dried oregano, basil, thyme and rosemary: for pizza, pasta sauce, garlic bread and roasted vegetables.',
    ['about 40 g', '6 months airtight', '5 min'],
    [[2, 'tbsp', 'oregano', 'dried'], [2, 'tbsp', 'basil', 'dried'], [1, 'tbsp', 'thyme', 'dried'], [1, 'tbsp', 'rosemary', 'dried, crushed'], [1, 'tsp', 'chili flakes', 'optional'], [1, 'tsp', 'garlic powder', 'optional']],
    [['Crush and mix', 'Crush the rosemary needles with your fingers or a [[pound|mortar]] so they are not spiky. Mix everything.']],
    ['Dried herbs go in early (they need heat and liquid); fresh herbs go in at the end.'],
    'pizza|pasta|garlic bread|focaccia|bruschetta');

  C('blends', 'five-spice', '⭐', 'Chinese five-spice', 'ఫైవ్ స్పైస్',
    'Star anise, Sichuan pepper, cinnamon, cloves and fennel: sweet, warm and numbing. For stir-fries, roast tofu and fried rice.',
    ['about 40 g', '3 months airtight', '10 min'],
    [[6, '', 'star anise'], [2, 'tsp', 'Sichuan pepper'], [2, 'piece', 'cinnamon', '5 cm'], [1, 'tsp', 'cloves'], [2, 'tbsp', 'fennel seeds']],
    [['Toast and grind', '[[toast|Dry-toast]] everything 2 minutes on low until fragrant. Cool, grind very fine and sift.']],
    ['It is strong: start with ¼ tsp per dish.'],
    'char siu|five spice|tofu|stir');

  /* ---------------- Tadkas ---------------- */
  C('tadka', 'popu', '🌰', 'South Indian popu (talimpu)', 'పోపు / తాలింపు',
    'Mustard, urad dal, chana dal, dried chili, curry leaves and hing in hot oil. The finishing touch on chutneys, sambar, upma, curd rice and every Andhra curry.',
    ['for 4 servings', 'make fresh', '2 min'],
    [[1, 'tbsp', 'neutral oil', 'or ghee'], [0.5, 'tsp', 'mustard seeds'], [0.5, 'tsp', 'urad dal'], [0.5, 'tsp', 'chana dal'], [0.25, 'tsp', 'cumin seeds'], [2, '', 'dried red chilies', 'broken in half'], [1, 'sprig', 'curry leaves'], [0.25, 'tsp', 'asafoetida']],
    [['Get the oil hot', 'Heat oil in a small tadka pan on medium-high. Test with one mustard seed: it should sizzle immediately.'],
      ['Mustard first, and wait', 'Add mustard seeds and wait until they **pop and crackle fully** (10 to 15 seconds). Unpopped mustard tastes bitter and raw. Partly cover the pan: they jump.'],
      ['Then the dals', 'Add urad and chana dal and cumin. Stir 20 to 30 seconds until the dals turn **golden**, not brown. They add crunch and a nutty taste.'],
      ['Chilies, curry leaves, hing', 'Add dried chilies (5 seconds), then curry leaves (they spit, so stand back) and asafoetida. Switch off after 5 seconds. Hing burns fastest, so it always goes last.'],
      ['Pour while sizzling', 'Pour immediately over the dish and cover for a minute to trap the aroma.']],
    ['The order is everything: seeds that take longest go in first, leaves and powders last.', 'For coconut chutney, add 1 tsp extra urad dal for more crunch.'],
    'upma|chutney|sambar|curd rice|pongal|poha|lemon rice|pulihora|kosambari|sundal');

  C('tadka', 'dal-tadka', '🧄', 'North Indian dal tadka', 'దాల్ తడ్కా',
    'Ghee, cumin, garlic and red chili poured over cooked dal at the table. The sizzle and smoke are part of the show.',
    ['for 4 servings of dal', 'make fresh', '3 min'],
    [[2, 'tbsp', 'ghee'], [1, 'tsp', 'cumin seeds'], [5, 'cloves', 'garlic', 'thinly sliced'], [2, '', 'dried red chilies'], [0.25, 'tsp', 'asafoetida'], [1, 'tsp', 'Kashmiri chili powder'], [1, 'tbsp', 'coriander leaves', 'chopped']],
    [['Heat the ghee', 'Heat ghee in a small pan on medium until it shimmers.'],
      ['Cumin and garlic', 'Add cumin; when it darkens (10 seconds) add the garlic. Stir until **golden brown** at the edges, about 40 seconds. Golden garlic tastes sweet; pale garlic tastes harsh; dark brown is bitter.'],
      ['Chilies and hing', 'Add dried chilies and asafoetida for 5 seconds.'],
      ['Chili powder off the heat', 'Take the pan off the heat and add the chili powder: it turns the ghee bright red in 2 seconds without burning. Pour over the dal at once and top with coriander.']],
    ['Dhaba double tadka: one tadka cooked into the dal (onion, tomato, ginger) and a second poured over at the end.', 'For a smoky dal, finish with [[dhungar]]: a hot coal in a steel bowl with a drop of ghee, covered for 2 minutes.'],
    'dal|daal|tadka|fry');

  C('tadka', 'garlic-popu', '🧄', 'Andhra garlic popu', 'వెల్లుల్లి పోపు',
    'Crushed garlic with skins, red chilies and curry leaves, fried in more oil than usual. Makes plain pappu, charu and pulusu taste like home.',
    ['for 4 servings', 'make fresh', '3 min'],
    [[2, 'tbsp', 'neutral oil', 'or ghee'], [0.5, 'tsp', 'mustard seeds'], [0.5, 'tsp', 'cumin seeds'], [8, 'cloves', 'garlic', 'crushed with skin on'], [3, '', 'dried red chilies'], [1, 'sprig', 'curry leaves'], [0.25, 'tsp', 'asafoetida']],
    [['Mustard and cumin', 'Heat oil; crackle the mustard fully, then cumin.'],
      ['Fry the garlic slowly', 'Add the [[smash|crushed]] garlic and fry on medium for 1 minute until the edges are golden. The skin keeps the garlic from burning and adds a rustic taste.'],
      ['Finish', 'Add red chilies, curry leaves and asafoetida, 10 seconds, and pour over the dal.']],
    ['Crush garlic with the flat of a knife or in a [[pound|mortar]]: crushed garlic gives more juice and flavour than chopped.'],
    'pappu|charu|rasam|pulusu|dal');

  C('tadka', 'panch-phoron', '🌼', 'Panch phoron (Bengali five-seed)', 'పంచ్ ఫోరన్',
    'Equal parts cumin, fennel, nigella, mustard and fenugreek, fried whole. The tempering of Bengali dal, chorchori and tomato chutney.',
    ['about 50 g of the mix', '6 months airtight', '2 min'],
    [[2, 'tsp', 'cumin seeds'], [2, 'tsp', 'fennel seeds'], [2, 'tsp', 'nigella seeds'], [2, 'tsp', 'mustard seeds'], [1, 'tsp', 'fenugreek seeds'], '# To temper (4 servings)', [1, 'tbsp', 'mustard oil', 'or neutral oil'], [2, '', 'dried red chilies'], [1, '', 'bay leaf']],
    [['Mix the seeds', 'Mix the five seeds (fenugreek at half quantity: it is the most bitter). Store whole.'],
      ['Smoke the mustard oil', 'If using mustard oil, heat it until it just smokes, then let it cool 30 seconds. This takes away its raw, sharp pungency.'],
      ['Temper', 'Add bay leaf and dried chilies, then 1 tsp panch phoron. Fry until the seeds pop and the fennel smells sweet, 15 seconds. Add vegetables or pour over dal.']],
    ['Never grind panch phoron: it is always used whole.'],
    'bengali|dal|chorchori|shukto|aloo|labra|chutney');

  C('tadka', 'kadhi-tadka', '🥛', 'Kadhi & raita tadka', 'కఢీ తడ్కా',
    'Ghee tempering with cumin, mustard, fenugreek seeds, cloves and Kashmiri chili, for kadhi, raita, buttermilk and curd rice.',
    ['for 4 servings', 'make fresh', '2 min'],
    [[1, 'tbsp', 'ghee'], [0.5, 'tsp', 'mustard seeds'], [0.5, 'tsp', 'cumin seeds'], [0.25, 'tsp', 'fenugreek seeds'], [3, '', 'cloves'], [1, 'piece', 'cinnamon', '2 cm'], [2, '', 'dried red chilies'], [1, 'sprig', 'curry leaves'], [0.25, 'tsp', 'asafoetida'], [0.5, 'tsp', 'Kashmiri chili powder']],
    [['Temper', 'Heat ghee; crackle mustard, then cumin and fenugreek (until fenugreek is golden, never dark), cloves and cinnamon for 10 seconds.'],
      ['Leaves and powders', 'Add chilies, curry leaves and asafoetida. Off the heat, add chili powder. Pour over kadhi or chilled raita.']],
    ['For yogurt dishes, let the tadka cool 30 seconds first so it does not curdle the yogurt.'],
    'kadhi|raita|curd rice|majjiga|buttermilk|dahi');

  C('tadka', 'chili-oil', '🌶️', 'Chili oil (chili crisp)', 'చిల్లీ ఆయిల్',
    'Hot oil poured over chili flakes, sesame, garlic and Sichuan pepper. Spoon it on noodles, dumplings, eggs, rice and even dosa.',
    ['about 250 ml', '2 months in a clean jar', '15 min'],
    [[200, 'ml', 'neutral oil'], [4, 'cloves', 'garlic', 'thinly sliced'], [2, '', 'shallots', 'thinly sliced'], [1, '', 'star anise'], [1, 'piece', 'cinnamon', '3 cm'], [1, 'tsp', 'Sichuan pepper'], [4, 'tbsp', 'chili flakes'], [1, 'tbsp', 'sesame seeds'], [1, 'tsp', 'sugar'], [1, 'tsp', 'salt'], [1, 'tsp', 'soy sauce']],
    [['Fry the aromatics', 'Heat oil with star anise, cinnamon and Sichuan pepper on medium-low. Add shallots and garlic; fry gently 6 to 8 minutes until golden and crisp. Lift them out with a slotted spoon. They keep crisping after you take them out, so stop at golden.'],
      ['Prepare the bowl', 'In a heatproof bowl mix chili flakes, sesame, sugar and salt.'],
      ['Pour hot oil in stages', 'Heat the oil to about {{150C}} (a chili flake dropped in sizzles but does not blacken). Pour a third over the chili; it foams. Wait 10 seconds and pour the rest. Two stages give both colour and toasty flavour.'],
      ['Combine', 'Stir in soy sauce, then the crispy garlic and shallots. Cool and jar. Always use a dry spoon.']],
    ['Too-hot oil burns the chili black and bitter. When unsure, go lower.'],
    'noodle|dumpling|momo|wonton|dan dan|hakka|chili');

  /* ---------------- Chutneys ---------------- */
  C('chutneys', 'green-chutney', '🌿', 'Green chutney (coriander-mint)', 'పుదీనా-కొత్తిమీర చట్నీ',
    'Bright, spicy and fresh: for sandwiches, chaat, pakoras, tikka and samosas. An ice cube in the blender keeps it green.',
    ['about 200 ml', '4 days in the fridge, 2 months frozen in cubes', '10 min'],
    [[40, 'g', 'coriander leaves', 'with tender stems (1 packed cup)'], [20, 'g', 'mint leaves', '½ packed cup'], [3, '', 'green chilies'], [1, 'piece', 'ginger', '2 cm'], [1, 'tbsp', 'roasted chana', 'or a few peanuts, for body'], [1.5, 'tbsp', 'lemon juice'], [0.5, 'tsp', 'cumin seeds', 'roasted'], [0.5, 'tsp', 'black salt'], [0.25, 'tsp', 'salt'], [0.5, 'tsp', 'sugar'], [2, '', 'ice cubes']],
    [['Pick and wash', 'Use only mint leaves (mint stems are bitter); coriander stems are fine and full of flavour. Wash and drain well.'],
      ['Blend cold', 'Blend everything with the ice cubes and only as much cold water as needed to move the blades. Heat from the motor turns the herbs dark; ice keeps them bright.'],
      ['Season sharply', 'Taste: it should be sour, salty and hot, stronger than you would eat by the spoon, because it is a condiment.']],
    ['For sandwiches, make it thicker (less water, more chana). For pani puri, thin it with chilled water and add more black salt and lemon.', 'Mix 2 tbsp with 4 tbsp thick yogurt for a creamy tikka dip.'],
    'sandwich|chaat|samosa|pakora|tikka|kachori|dhokla|bhel|pani puri|vada pav|frankie');

  C('chutneys', 'tamarind-chutney', '🟫', 'Sweet tamarind-date chutney (saunth)', 'చింతపండు-ఖర్జూర చట్నీ',
    'The sweet-sour brown chutney for chaat, samosas and dahi vada.',
    ['about 300 ml', '1 month in the fridge', '25 min'],
    [[100, 'g', 'dates', 'seedless'], [30, 'g', 'tamarind', 'seedless'], [80, 'g', 'jaggery'], [400, 'ml', 'water'], [1, 'tsp', 'cumin seeds', 'roasted and ground'], [0.5, 'tsp', 'dry ginger powder'], [1, 'tsp', 'Kashmiri chili powder'], [0.5, 'tsp', 'black salt'], [0.25, 'tsp', 'salt'], [0.5, 'tsp', 'fennel seeds', 'ground, optional']],
    [['Soften', 'Simmer dates and tamarind in the water 10 minutes until very soft.'],
      ['Blend and strain', 'Blend, then push through a sieve to remove fibres. Use a spoon to scrape the underside of the sieve.'],
      ['Cook with jaggery', 'Return to the pan with jaggery and spices. [[simmer|Simmer]] 6 to 8 minutes until it coats a spoon. It thickens a lot as it cools, so stop while it is still pourable.']],
    ['The ratio to remember: roughly 1 part tamarind, 3 parts dates, 3 parts jaggery, by weight.'],
    'chaat|samosa|dahi|papdi|bhel|kachori|aloo tikki|pani puri|sev puri');

  C('chutneys', 'coconut-chutney', '🥥', 'Coconut chutney', 'కొబ్బరి చట్నీ',
    'The white chutney served with idli, dosa, vada and upma. Fresh coconut and roasted chana dal, finished with a popu.',
    ['4 servings', '1 day in the fridge', '10 min'],
    [[90, 'g', 'grated coconut', 'fresh or thawed frozen (1 cup)'], [2, 'tbsp', 'roasted chana', 'putnalu / pottukadalai'], [2, '', 'green chilies'], [1, 'piece', 'ginger', '1 cm'], [1, 'small piece', 'tamarind', 'pea-sized, or 1 tsp lemon juice'], [0.75, 'tsp', 'salt'], [120, 'ml', 'water'], '# Popu', [2, 'tsp', 'neutral oil'], [0.5, 'tsp', 'mustard seeds'], [1, 'tsp', 'urad dal'], [1, '', 'dried red chili'], [1, 'sprig', 'curry leaves']],
    [['Grind', 'Grind coconut, roasted chana, chilies, ginger, tamarind and salt with water to a smooth but slightly textured chutney. Roasted chana thickens it and stops it separating.'],
      ['Temper', 'Make a [[tadka|popu]]: mustard until it pops, urad dal until golden, then chili and curry leaves. Pour over the chutney and stir.']],
    ['Red coconut chutney: swap green chilies for 2 dried red chilies and add 1 small garlic clove.', 'Hotel-style: add a handful of coriander leaves while grinding for green coconut chutney.'],
    'idli|dosa|vada|upma|uttapam|pongal|appam|bonda');

  C('chutneys', 'peanut-chutney', '🥜', 'Peanut chutney (palli chutney)', 'పల్లీ చట్నీ',
    'The Andhra breakfast favourite: roasted peanuts, chilies, garlic and tamarind. Thick, nutty and spicy.',
    ['4 servings', '3 days in the fridge', '15 min'],
    [[150, 'g', 'peanuts', 'roasted, skins rubbed off (1 cup)'], [4, '', 'green chilies', 'or 3 dried red chilies'], [2, 'cloves', 'garlic'], [1, 'small piece', 'tamarind', 'grape-sized'], [0.5, 'tsp', 'cumin seeds'], [0.75, 'tsp', 'salt'], [150, 'ml', 'water'], '# Popu', [2, 'tsp', 'neutral oil'], [0.5, 'tsp', 'mustard seeds'], [0.5, 'tsp', 'urad dal'], [1, 'sprig', 'curry leaves']],
    [['Roast the peanuts', 'If raw, [[toast|dry-roast]] on medium-low for 6 to 7 minutes until spotted brown and the skins crack. Cool and rub off the skins.'],
      ['Grind', 'Grind with chilies, garlic, tamarind, cumin and salt; add water gradually to a thick, spoonable chutney.'],
      ['Temper', 'Finish with a mustard-urad-curry leaf [[tadka|popu]].']],
    ['Peanut chutney thickens in the fridge; loosen with a little warm water.'],
    'idli|dosa|upma|pesarattu|uttapam|punugulu|bonda|vada');

  C('chutneys', 'tomato-pachadi', '🍅', 'Andhra tomato pachadi', 'టమాటా పచ్చడి',
    'Tomatoes cooked with chilies and tamarind, then ground coarse with a garlic popu. Eat with rice and ghee, dosa or chapati.',
    ['4 servings', '5 days in the fridge', '25 min'],
    [[2, 'tbsp', 'neutral oil'], [0.25, 'tsp', 'fenugreek seeds'], [1, 'tsp', 'coriander seeds'], [0.5, 'tsp', 'cumin seeds'], [6, '', 'dried red chilies', 'or 6 green chilies'], [400, 'g', 'tomatoes', 'chopped (4 medium)'], [1, 'small piece', 'tamarind', 'grape-sized'], [0.25, 'tsp', 'turmeric'], [1, 'tsp', 'salt'], [3, 'cloves', 'garlic'], [1, 'tbsp', 'coriander leaves'], '# Popu', [1, 'tbsp', 'neutral oil'], [0.5, 'tsp', 'mustard seeds'], [0.5, 'tsp', 'urad dal'], [1, 'sprig', 'curry leaves'], [0.25, 'tsp', 'asafoetida']],
    [['Roast the spices', 'In 1 tsp oil fry fenugreek, coriander and cumin on low until fenugreek is golden (not dark). Add chilies for 30 seconds. Tip out.'],
      ['Cook the tomatoes down', 'In the rest of the oil cook tomatoes with tamarind, turmeric and salt on medium for 10 to 12 minutes until completely soft and the water has mostly cooked off. Thick tomato mush = a pachadi that keeps longer.'],
      ['Grind coarse', 'Grind the roasted spices with garlic first, then add the cooled tomatoes and coriander and pulse to a coarse paste. Andhra pachadi is never a smooth puree.'],
      ['Temper', 'Pour a mustard-urad-curry leaf-hing [[tadka|popu]] over the top.']],
    ['Same method works for vankaya (brinjal), dosakaya (yellow cucumber), beerakaya (ridge gourd) and capsicum pachadi.'],
    'dosa|idli|pesarattu|rice');

  C('chutneys', 'allam-pachadi', '🫚', 'Allam pachadi (ginger chutney)', 'అల్లం పచ్చడి',
    'Sweet, sour and fiery: ginger, tamarind and jaggery. The essential chutney for pesarattu and Andhra breakfasts.',
    ['about 200 g', '2 weeks in the fridge', '20 min'],
    [[60, 'g', 'ginger', 'peeled and chopped'], [25, 'g', 'tamarind', 'soaked in 60 ml warm water'], [50, 'g', 'jaggery', 'grated'], [8, '', 'dried red chilies'], [1, 'tbsp', 'urad dal'], [1, 'tbsp', 'chana dal'], [1, 'tsp', 'cumin seeds'], [0.25, 'tsp', 'fenugreek seeds'], [1, 'tsp', 'salt'], [2, 'tbsp', 'neutral oil']],
    [['Fry the dals and chilies', 'In 1 tbsp oil fry urad and chana dal until golden, add cumin and fenugreek for 20 seconds, then chilies until crisp. Tip out.'],
      ['Fry the ginger', 'In the remaining oil fry ginger 3 to 4 minutes until its raw bite softens and edges turn light golden.'],
      ['Grind', 'Grind the dals and chilies to a powder, then add ginger, tamarind with its water, jaggery and salt. Grind to a thick paste.']],
    ['Thick and sticky is right: it is meant to be eaten in small amounts.'],
    'pesarattu|dosa|idli|upma|attu|vada');

  C('chutneys', 'gongura-pachadi', '🍃', 'Gongura pachadi (sorrel chutney)', 'గోంగూర పచ్చడి',
    'The pride of Andhra: sour sorrel leaves fried down with red chilies and garlic. Eat with hot rice and a little raw onion.',
    ['about 250 g', '2 weeks in the fridge', '25 min'],
    [[200, 'g', 'gongura leaves', 'picked, washed and dried well (4 cups)'], [3, 'tbsp', 'sesame oil', 'or groundnut oil'], [12, '', 'dried red chilies'], [1, 'tsp', 'coriander seeds'], [0.5, 'tsp', 'fenugreek seeds'], [1, 'tsp', 'cumin seeds'], [8, 'cloves', 'garlic'], [1, 'tsp', 'salt'], '# Popu', [1, 'tbsp', 'neutral oil'], [0.5, 'tsp', 'mustard seeds'], [0.5, 'tsp', 'chana dal'], [4, 'cloves', 'garlic', 'crushed'], [2, '', 'dried red chilies']],
    [['Dry the leaves', 'Wash leaves and spread on a towel until completely dry. Wet leaves splutter and make the chutney spoil faster.'],
      ['Roast the spices', 'In 1 tsp oil roast chilies, coriander, fenugreek and cumin on low until fragrant. Tip out.'],
      ['Wilt the leaves', 'In the rest of the oil cook the gongura on medium, stirring, 8 to 10 minutes until it collapses into a dark, thick mush and the water evaporates.'],
      ['Grind and temper', 'Grind the spices with garlic and salt, then add the gongura and pulse coarse. Pour over a garlic-chana [[tadka|popu]].']],
    ['Gongura is very sour: no tamarind is needed.', 'Store in a glass jar with a thin layer of oil on top.'],
    'gongura|rice');

  /* ---------------- Pickles ---------------- */
  C('pickles', 'pickle-rules', '📏', 'The golden rules of pickling', 'ఊరగాయ నియమాలు',
    'Most pickles spoil for one of five reasons. Follow these and your pickles will keep for a year.',
    ['rules for every pickle', '', ''],
    [],
    [['Water is the enemy', 'Every vegetable, knife, board, jar and spoon must be **completely dry**. Wash mangoes or lemons a day ahead and let them air-dry, then wipe each piece. One drop of water can grow mould.'],
      ['Clean, dry jars', 'Use glass or ceramic. Wash, then dry in the sun or a low oven ({{100C}} for 15 minutes) and cool before filling.'],
      ['Enough salt', 'Long-keeping oil pickles need about **10 to 15% salt by weight of the vegetable**. Less salt makes a fresher pickle that must be kept in the fridge.'],
      ['Oil on top', 'Pour enough oil to cover the surface by about 1 cm. Oil seals out air. If it sinks below the pieces after a week, top it up with warmed and cooled oil.'],
      ['Dry spoon, closed jar', 'Always use a dry spoon. Take out a week’s worth into a small jar so the big jar is opened rarely.'],
      ['Rest before eating', 'Most oil pickles need 3 days to 2 weeks for the salt to draw out juice and soften the pieces. Stir every day for the first 3 days.']],
    ['Quick pickles (vinegar, fridge) break the salt rule: they rely on cold and acid instead, and keep 2 to 4 weeks.', 'If you see white fuzzy mould, throw the whole jar away: it reaches deeper than you can see.'],
    'pickle|achar|avakaya|ooragaya');

  C('pickles', 'avakaya', '🥭', 'Avakaya (Andhra mango pickle)', 'ఆవకాయ',
    'The king of Andhra pickles: raw mango pieces with their shell, mustard powder, red chili and salt in sesame oil. Made once a year in summer.',
    ['about 1.5 kg', '1 year, kept dry', '1 hour + 3 days resting'],
    [[1, 'kg', 'raw mango', 'firm, sour pickle mangoes'], [100, 'g', 'mustard powder', 'freshly ground'], [100, 'g', 'red chili powder', 'Guntur, bright and hot'], [100, 'g', 'salt', 'crystal salt, powdered'], [1, 'tbsp', 'fenugreek seeds', 'lightly roasted and ground'], [1, 'tsp', 'turmeric'], [20, 'cloves', 'garlic', 'optional'], [1, 'tbsp', 'whole chickpeas', 'optional (senagalu)'], [350, 'ml', 'sesame oil', 'or groundnut oil']],
    [['Wash and dry the mangoes', 'Wash mangoes and dry them completely with a cloth, then air-dry 2 hours. Remember the golden rule: no water anywhere.'],
      ['Cut with the shell', 'With a heavy, sharp knife cut each mango into 8 pieces **through the hard inner shell**, keeping a piece of shell on each. Remove the soft seed kernel and wipe the thin inner skin off each piece with a dry cloth.'],
      ['Mix the powders', 'In a large dry bowl mix mustard powder, chili powder, salt, fenugreek and turmeric. Equal amounts of mustard, chili and salt is the classic formula.'],
      ['Coat the pieces', 'Add about 200 ml oil to the powder and mix, then add the mango pieces (and garlic and chickpeas) and toss with a dry hand or spoon until every piece is coated.'],
      ['Jar and rest', 'Pack into a dry jar, pour the remaining oil on top, close and keep in a cool place. On day 3, open and stir from the bottom: the mango will have released juice and the masala will look wet and glossy. Ready from day 3; best after 1 week.']],
    ['Use freshly ground mustard: old mustard powder makes a bitter avakaya.', 'Variations: bellam avakaya (with jaggery), menthi avakaya (with more fenugreek, no mustard), allam avakaya (with ginger).'],
    'rice|pappu|curd rice');

  C('pickles', 'lemon-pickle', '🍋', 'Lemon pickle (nimmakaya ooragaya)', 'నిమ్మకాయ ఊరగాయ',
    'Lemons cured in salt until soft, then spiced with chili, fenugreek and a mustard tempering. Helps digestion and goes with curd rice.',
    ['about 500 g', '1 year', '30 min + 1 week curing'],
    [[12, '', 'lemons', 'thin-skinned, about 500 g'], [70, 'g', 'salt'], [1, 'tsp', 'turmeric'], [40, 'g', 'red chili powder'], [1, 'tsp', 'fenugreek seeds', 'roasted and ground'], [0.5, 'tsp', 'asafoetida'], [120, 'ml', 'sesame oil'], [1, 'tsp', 'mustard seeds'], [2, '', 'dried red chilies']],
    [['Dry and cut', 'Wash and dry lemons completely. Cut each into 8 pieces and remove the seeds (they make it bitter).'],
      ['Salt-cure', 'Toss with salt and turmeric, pack into a dry glass jar and close. Shake once a day for **5 to 7 days** (sunlight helps) until the skins turn soft and translucent and plenty of juice collects.'],
      ['Spice it', 'Mix chili powder, fenugreek and asafoetida into the lemons.'],
      ['Temper and seal', 'Heat oil, crackle the mustard seeds and chilies, cool the oil completely, then pour over. Stir and close. Ready in 2 days.']],
    ['Quick version: pressure-cook the salted lemons for 1 whistle to soften them in a day instead of a week.'],
    'curd rice|rice|khichdi');

  C('pickles', 'tomato-pickle', '🍅', 'Tomato pickle (Andhra)', 'టమాటా ఊరగాయ',
    'Tomatoes and tamarind cooked down to a thick, spicy, glossy pickle. Lasts a few months and is ready the same day.',
    ['about 500 g', '2 months in the fridge', '1 hour'],
    [[1, 'kg', 'tomatoes', 'ripe, chopped'], [40, 'g', 'tamarind', 'soaked in 100 ml water'], [40, 'g', 'red chili powder'], [35, 'g', 'salt'], [1, 'tsp', 'turmeric'], [1, 'tsp', 'fenugreek seeds', 'roasted and ground'], [1, 'tsp', 'mustard seeds', 'roasted and ground'], [150, 'ml', 'sesame oil'], [1, 'tsp', 'mustard seeds', 'whole, for tempering'], [10, 'cloves', 'garlic', 'crushed'], [0.25, 'tsp', 'asafoetida'], [1, 'sprig', 'curry leaves']],
    [['Cook tomatoes down', 'Cook tomatoes with salt, turmeric and tamarind on medium, stirring, for 30 to 35 minutes until all the water is gone and it is a thick paste that leaves the pan. No remaining water is the key to a long-lasting pickle.'],
      ['Cool and spice', 'Cool, then mix in chili powder, ground fenugreek and ground mustard.'],
      ['Temper', 'Heat oil, crackle whole mustard, add garlic until golden, then curry leaves and asafoetida. Cool slightly and stir into the paste.'],
      ['Jar', 'Pack into a dry jar with oil covering the top.']],
    [],
    'rice|dosa|chapati');

  C('pickles', 'quick-carrot-pickle', '🥕', 'Instant carrot, chili & ginger pickle', 'క్యారెట్ ఊరగాయ (తక్షణ)',
    'A North Indian winter pickle you can eat in an hour: crunchy carrots, green chilies and ginger with mustard and lemon.',
    ['about 400 g', '2 weeks in the fridge', '15 min'],
    [[250, 'g', 'carrots', 'in thin sticks'], [6, '', 'green chilies', 'slit'], [1, 'piece', 'ginger', '4 cm, julienned'], [1.5, 'tbsp', 'mustard seeds', 'coarsely crushed (rai kuria)'], [1, 'tsp', 'fennel seeds', 'crushed'], [1, 'tsp', 'salt'], [0.5, 'tsp', 'turmeric'], [1, 'tsp', 'red chili powder'], [2, 'tbsp', 'lemon juice'], [3, 'tbsp', 'mustard oil', 'smoked and cooled']],
    [['Dry the vegetables', 'Peel and cut the carrots into [[julienne|thin sticks]]. Pat everything dry.'],
      ['Toss', 'Toss with crushed mustard, fennel, salt, turmeric and chili.'],
      ['Oil and lemon', 'Heat mustard oil until it just smokes, cool it fully, then pour over with the lemon juice. Mix and leave 1 hour.']],
    ['Add cauliflower florets and turnip slices for a Punjabi mixed winter pickle.'],
    'paratha|dal|rice|thali');

  C('pickles', 'pickled-onions', '🧅', 'Quick pickled red onions', 'పికిల్డ్ ఉల్లిపాయలు',
    'Bright pink, tangy onions in 30 minutes. Lift tacos, burgers, salads, biryani and kebabs.',
    ['1 jar', '3 weeks in the fridge', '10 min + 30 min'],
    [[2, '', 'red onions', 'thinly sliced'], [120, 'ml', 'vinegar', 'white or apple cider'], [120, 'ml', 'water', 'hot'], [1, 'tbsp', 'sugar'], [1.5, 'tsp', 'salt'], [0.5, 'tsp', 'black peppercorns'], [1, '', 'bay leaf']],
    [['Slice thin', 'Slice the onions into thin rings. Pack into a clean jar.'],
      ['Make the brine', 'Stir sugar and salt into the hot water until dissolved, then add vinegar, peppercorns and bay.'],
      ['Pour and wait', 'Pour over the onions, pressing them under. Ready in 30 minutes; pinker after a few hours.']],
    ['Indian sirka pyaz: use small whole shallots, a slice of beetroot for colour, and malt or cane vinegar.'],
    'taco|burger|kebab|biryani|salad|burrito|falafel|shawarma');

  C('pickles', 'fridge-cucumber-pickle', '🥒', 'Fridge cucumber pickles', 'దోసకాయ పికిల్',
    'Crisp, sweet-sour cucumber pickles with dill and mustard seeds. For burgers, sandwiches and snacking.',
    ['1 large jar', '1 month in the fridge', '15 min + overnight'],
    [[500, 'g', 'cucumbers', 'small, firm'], [250, 'ml', 'vinegar'], [250, 'ml', 'water'], [2, 'tbsp', 'sugar'], [1, 'tbsp', 'salt'], [1, 'tsp', 'mustard seeds'], [3, 'cloves', 'garlic', 'smashed'], [2, 'tbsp', 'dill', 'fresh, or 1 tsp dill seeds']],
    [['Cut', 'Cut cucumbers into spears or 5 mm coins. Trim off the blossom end: it holds an enzyme that softens pickles.'],
      ['Brine', 'Bring vinegar, water, sugar and salt to a boil. Cool for 5 minutes.'],
      ['Pack and chill', 'Pack cucumbers, garlic, dill and mustard seeds into a jar, pour the brine over, cool and refrigerate overnight.']],
    [],
    'burger|sandwich|hot dog|bao');
})();
