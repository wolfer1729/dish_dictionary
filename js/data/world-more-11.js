/* World batch 11: pizzas, burgers and sandwiches from around the world (all vegetarian, no beef).
   Original recipes written for Dish Dictionary. */
'use strict';
(function () {
  const C = (country, flag, region, extra) => Object.assign({ country, flag, region }, extra || {});
  const X = (base, d) => DD.add(Object.assign({}, base, d));
  const CONT = { styles: ['continental'] };
  const IT = C('Italy', '🇮🇹', 'Europe', CONT), US = C('United States', '🇺🇸', 'North America', CONT), UK = C('United Kingdom', '🇬🇧', 'Europe', CONT), FR = C('France', '🇫🇷', 'Europe', CONT);
  const IN = (area, styles) => C('India', '🇮🇳', 'South Asia', { area, styles }), JP = C('Japan', '🇯🇵', 'East Asia');
  const DOUGH = [250, 'g', 'pizza dough', 'homemade (see Margherita) or bought'];
  const BAKE = (min, temp) => ['Bake', `Bake on a very hot tray or stone at {{${temp || 250}C}} until the crust is blistered, ${min} minutes.`, min];

  /* ======================= PIZZAS ======================= */
  X(IT, { id: 'pizza-marinara', name: 'Pizza Marinara', local: 'Pizza marinara', emoji: '🍕', course: 'main', level: 2, prep: 15, cook: 10, serves: 2,
    taste: { savory: 4, herby: 4, sour: 2 }, diet: ['vegan'], methods: ['bake'], tags: ['weeknight', 'five'],
    desc: 'The oldest Neapolitan pizza: tomato, garlic, oregano and olive oil, with no cheese at all.',
    story: 'Named for the fishermen’s wives (marinare) who made it; older than the Margherita.',
    equip: ['Pizza stone or heavy tray'],
    ing: [DOUGH, [150, 'g', 'tomato passata', 'with a pinch of salt'], [3, 'clove', 'garlic', 'thinly sliced'], [1, 'tsp', 'dried oregano'], [2, 'tbsp', 'extra-virgin olive oil']],
    steps: [['Stretch', 'Stretch the dough by hand into a thin round with a puffy rim.'], ['Top', 'Spread tomato, scatter garlic and oregano, drizzle oil.'], BAKE(8)],
    tips: ['Don’t use a rolling pin: it flattens the rim.'], mistakes: ['Too much sauce: soggy middle.'], vars: ['Add capers and olives.'], serve: 'Hot, folded.' });

  X(IT, { id: 'quattro-formaggi', name: 'Pizza Quattro Formaggi', local: 'Pizza ai quattro formaggi', emoji: '🧀', course: 'main', level: 2, prep: 15, cook: 10, serves: 2,
    taste: { rich: 5, savory: 4 }, diet: ['vegetarian'], methods: ['bake'], tags: ['comfort'],
    desc: 'White pizza (no tomato) with mozzarella, gorgonzola, fontina and parmesan melting together.',
    story: 'A pizzeria classic across Italy; each cheese brings a different texture and saltiness.',
    equip: ['Pizza stone or heavy tray'],
    ing: [DOUGH, [100, 'g', 'mozzarella', 'torn'], [50, 'g', 'gorgonzola'], [50, 'g', 'fontina', 'diced'], [30, 'g', 'parmesan', 'grated'], [1, 'tbsp', 'olive oil'], [0.25, 'tsp', 'black pepper']],
    steps: [['Stretch', 'Stretch the dough thin.'], ['Top', 'Brush with oil and scatter the four cheeses.'], BAKE(9), ['Finish', 'Grind over black pepper.']],
    tips: ['A drizzle of honey on top is popular.'], mistakes: ['Too much cheese: greasy.'], vars: ['Add walnuts or pear.'], serve: 'Rocket salad.' });

  X(IT, { id: 'pizza-funghi', name: 'Pizza ai Funghi', local: 'Pizza ai funghi', emoji: '🍄', course: 'main', level: 2, prep: 15, cook: 12, serves: 2,
    taste: { umami: 4, savory: 4, herby: 3 }, diet: ['vegetarian'], methods: ['bake', 'saute'], tags: ['weeknight'],
    desc: 'Tomato and mozzarella pizza topped with garlicky sautéed mushrooms and parsley.',
    story: 'One of the most-ordered pizzas in Italy after the Margherita.',
    equip: ['Pizza stone or heavy tray', 'Pan'],
    ing: [DOUGH, [120, 'g', 'tomato passata'], [125, 'g', 'mozzarella'], [200, 'g', 'mushrooms', 'sliced'], [1, 'tbsp', 'olive oil'], [2, 'clove', 'garlic'], [1, 'tbsp', 'parsley'], [0.25, 'tsp', 'salt']],
    steps: [['Mushrooms', '[[saute|Sauté]] mushrooms with garlic and salt until browned and dry.', 6], ['Top', 'Stretch dough; add tomato, mozzarella and mushrooms.'], BAKE(9), ['Finish', 'Scatter parsley.']],
    tips: ['Cook the mushrooms first or they make the pizza wet.'], mistakes: ['Raw mushrooms: watery pizza.'], vars: ['Truffle oil finish.'], serve: 'Hot.' });

  X(IT, { id: 'pizza-ortolana', name: 'Pizza Ortolana', local: 'Pizza ortolana', emoji: '🥬', course: 'main', level: 2, prep: 20, cook: 15, serves: 2,
    taste: { savory: 4, smoky: 3, herby: 3 }, diet: ['vegetarian'], methods: ['bake', 'grill'], tags: ['healthy', 'summer'],
    desc: 'The “vegetable garden” pizza: grilled eggplant, zucchini and peppers on tomato and mozzarella.',
    story: '“Ortolano” means market gardener; the topping changes with the season.',
    equip: ['Pizza stone or heavy tray', 'Griddle'],
    ing: [DOUGH, [120, 'g', 'tomato passata'], [125, 'g', 'mozzarella'], [0.5, '', 'eggplant', 'thin slices'], [1, '', 'zucchini', 'thin slices'], [1, '', 'red bell pepper', 'strips'], [2, 'tbsp', 'olive oil'], [6, '', 'basil leaves'], [0.25, 'tsp', 'salt']],
    steps: [['Grill', '[[char|Grill]] the vegetables with oil and salt until marked.', 8], ['Top', 'Stretch dough; add tomato, mozzarella and vegetables.'], BAKE(9), ['Finish', 'Add basil.']],
    tips: ['Slice vegetables thin.'], mistakes: ['Thick vegetables stay raw.'], vars: ['Add olives and artichokes.'], serve: 'Hot.' });

  X(C('Italy', '🇮🇹', 'Europe', { area: 'Rome', styles: ['continental'] }), { id: 'pizza-patate', name: 'Pizza Patate e Rosmarino', local: 'Pizza al taglio patate', emoji: '🥔', course: 'snack', level: 2, prep: 20, cook: 25, rest: 120, serves: 6,
    taste: { savory: 4, herby: 4 }, diet: ['vegan'], methods: ['bake'], tags: ['street-food', 'party'],
    desc: 'Roman tray pizza (al taglio) topped with paper-thin potatoes, rosemary, olive oil and flaky salt.',
    story: 'Sold by weight in Roman bakeries, cut with scissors into rectangles.',
    equip: ['Large baking tray', 'Mandoline'],
    ing: [[500, 'g', 'pizza dough', 'high-hydration'], [3, '', 'waxy potatoes', 'paper-thin'], [5, 'tbsp', 'olive oil'], [2, 'sprig', 'rosemary'], [1, 'tsp', 'flaky sea salt'], [0.5, 'tsp', 'black pepper']],
    steps: [['Potatoes', 'Toss potato slices with oil, salt and rosemary.'], ['Tray', 'Press dough into an oiled tray, dimple it; [[proof]] 1 hour; lay potatoes overlapping.', 60], BAKE(25, 230)],
    tips: ['Slices must be transparent.'], mistakes: ['Thick slices stay raw.'], vars: ['Pizza bianca (just oil and salt).'], serve: 'Room temperature, in squares.' });

  X(C('Italy', '🇮🇹', 'Europe', { area: 'Naples', styles: ['continental'] }), { id: 'pizza-fritta', name: 'Pizza Fritta', local: 'Pizza fritta', emoji: '🥟', course: 'snack', level: 3, prep: 20, cook: 10, rest: 120, serves: 4,
    taste: { savory: 4, rich: 5 }, diet: ['vegetarian'], methods: ['deep-fry'], tags: ['street-food'],
    desc: 'Naples’ fried pizza: dough folded around ricotta, mozzarella and tomato, deep-fried until puffed and golden.',
    story: 'After the war, when wood ovens were scarce, Neapolitan women fried pizzas in the street.',
    equip: ['Kadai'],
    ing: [[400, 'g', 'pizza dough'], [200, 'g', 'ricotta'], [125, 'g', 'mozzarella', 'diced, drained'], [3, 'tbsp', 'tomato passata'], [0.25, 'tsp', 'black pepper'], [1, 'l', 'oil', 'for frying']],
    steps: [['Fill', 'Stretch 4 rounds; fill half with ricotta, mozzarella, tomato and pepper; fold and seal.'], ['Fry', '[[deep-fry|Fry]] one at a time, spooning oil over, until puffed and golden.', 8]],
    tips: ['Seal the edges well.'], mistakes: ['Wet mozzarella: bursts.'], vars: ['Montanara: fried disc topped with tomato and cheese.'], serve: 'Wrapped in paper.' });

  X(IT, { id: 'calzone', name: 'Calzone', local: 'Calzone', emoji: '🥟', course: 'main', level: 2, prep: 20, cook: 18, serves: 2,
    taste: { savory: 4, rich: 5 }, diet: ['vegetarian'], methods: ['bake'], tags: ['comfort'],
    desc: 'Folded baked pizza filled with ricotta, mozzarella, spinach and parmesan, with tomato sauce on the side.',
    story: '“Calzone” means trouser leg; a Neapolitan pizza you could eat walking.',
    equip: ['Baking tray'],
    ing: [[300, 'g', 'pizza dough'], [150, 'g', 'ricotta'], [100, 'g', 'mozzarella'], [100, 'g', 'spinach', 'wilted, squeezed'], [20, 'g', 'parmesan'], [0.25, 'tsp', 'nutmeg'], [1, 'tbsp', 'olive oil'], [150, 'g', 'tomato sauce', 'to serve']],
    steps: [['Fill', 'Stretch 2 rounds; fill half with the cheeses, spinach and nutmeg; fold and crimp.'], ['Bake', 'Brush with oil, cut a steam slit and bake at {{240C}} 15–18 minutes.', 18]],
    tips: ['Squeeze the spinach dry.'], mistakes: ['No steam slit: it bursts.'], vars: ['Panzerotti (small fried calzoni).'], serve: 'Tomato sauce for dipping.' });

  X(C('Italy', '🇮🇹', 'Europe', { area: 'Liguria', styles: ['continental'] }), { id: 'pesto-pizza', name: 'Pesto Pizza with Potatoes', local: 'Pizza al pesto', emoji: '🌿', course: 'main', level: 2, prep: 15, cook: 12, serves: 2,
    taste: { herby: 5, rich: 4, savory: 4 }, diet: ['vegetarian'], methods: ['bake'], tags: ['summer'],
    desc: 'White pizza spread with basil pesto, mozzarella, thin potatoes and cherry tomatoes.',
    story: 'Liguria pairs pesto with potatoes in pasta; this pizza borrows the combination.',
    equip: ['Pizza stone or heavy tray'],
    ing: [DOUGH, [4, 'tbsp', 'basil pesto'], [125, 'g', 'mozzarella'], [1, '', 'small potato', 'paper-thin'], [8, '', 'cherry tomatoes', 'halved'], [1, 'tbsp', 'pine nuts']],
    steps: [['Top', 'Stretch dough; spread pesto; add mozzarella, potato and tomatoes.'], BAKE(10), ['Finish', 'Scatter pine nuts.']],
    tips: ['Pesto burns: keep a thin layer.'], mistakes: ['Thick potato slices.'], vars: ['Add pesto after baking for brighter colour.'], serve: 'Hot.' });

  X(C('Italy', '🇮🇹', 'Europe', { area: 'Sicily', styles: ['continental'] }), { id: 'sfincione', name: 'Sfincione', local: 'Sfincione palermitano', emoji: '🍕', course: 'snack', level: 2, prep: 25, cook: 30, rest: 120, serves: 6,
    taste: { savory: 4, sweet: 2, herby: 3 }, diet: ['vegetarian'], methods: ['bake'], tags: ['street-food', 'festive'],
    desc: 'Palermo’s thick, spongy pizza with a sweet onion-tomato sauce, caciocavallo and toasted breadcrumbs.',
    story: 'Sold from three-wheeled vans in Palermo and eaten at Christmas; usually with anchovies, here without.',
    equip: ['Baking tray', 'Pan'],
    ing: [[500, 'g', 'pizza dough'], [3, 'tbsp', 'olive oil'], [2, '', 'onions', 'sliced'], [400, 'g', 'canned tomatoes'], [1, 'tsp', 'dried oregano'], [0.5, 'tsp', 'sugar'], [0.5, 'tsp', 'salt'], [100, 'g', 'caciocavallo or provolone', 'diced'], [40, 'g', 'breadcrumbs', 'toasted'], [20, 'g', 'pecorino', 'grated']],
    steps: [['Sauce', 'Cook onions in oil until soft; add tomatoes, oregano, sugar and salt; simmer thick.', 20], ['Tray', 'Press dough 2 cm thick into an oiled tray; rise 1 hour; push cheese into the dough.', 60], ['Top and bake', 'Spread sauce, sprinkle breadcrumbs and pecorino; bake at {{220C}} 25 minutes.', 25]],
    tips: ['Thick and soft, like focaccia.'], mistakes: ['Thin sauce: soggy.'], vars: ['With anchovies (not vegetarian).'], serve: 'Room temperature.' });

  X(US, { id: 'ny-cheese-pizza', name: 'New York Cheese Pizza', local: 'NY-style pizza', emoji: '🍕', course: 'main', level: 2, prep: 20, cook: 12, rest: 1440, serves: 4,
    taste: { savory: 4, rich: 4, herby: 2 }, diet: ['vegetarian'], methods: ['bake'], tags: ['comfort', 'party'],
    desc: 'Big, thin, foldable slices with a crisp-chewy crust, oregano tomato sauce and low-moisture mozzarella.',
    story: 'Born from Neapolitan immigrants in Manhattan in 1905 at Lombardi’s; sold by the slice.',
    equip: ['Pizza steel or stone'],
    ing: [[450, 'g', 'pizza dough', 'cold-fermented 1–3 days'], [200, 'g', 'tomato sauce', 'with oregano and garlic'], [250, 'g', 'low-moisture mozzarella', 'grated'], [20, 'g', 'parmesan'], [1, 'tsp', 'chili flakes'], [1, 'tsp', 'dried oregano']],
    steps: [['Stretch', 'Stretch into a large thin round (35 cm).'], ['Top', 'Spread sauce thin, cover with mozzarella and parmesan.'], BAKE(10, 260), ['Slice', 'Cut into 8 wide slices; sprinkle chili and oregano.']],
    tips: ['Cold-fermented dough tastes better.'], mistakes: ['Fresh mozzarella: watery.'], vars: ['White pie with ricotta and garlic.'], serve: 'Folded in half.' });

  X(US, { id: 'detroit-pizza', name: 'Detroit-Style Pizza', local: 'Detroit-style pizza', emoji: '🟥', course: 'main', level: 2, prep: 20, cook: 15, rest: 120, serves: 4,
    taste: { rich: 5, savory: 4, sour: 2 }, diet: ['vegetarian'], methods: ['bake'], tags: ['party', 'comfort'],
    desc: 'Rectangular pan pizza with a fluffy crumb and crunchy caramelized cheese edges, topped with stripes of tomato sauce.',
    story: 'Baked in blue-steel auto-parts trays at Buddy’s in Detroit in 1946.',
    equip: ['Deep rectangular pan'],
    ing: [[450, 'g', 'pizza dough', 'high-hydration'], [2, 'tbsp', 'butter', 'soft'], [300, 'g', 'brick or cheddar and mozzarella', 'cubed'], [200, 'g', 'tomato sauce', 'thick'], [1, 'tsp', 'dried oregano'], [1, 'tsp', 'garlic powder']],
    steps: [['Pan', 'Butter the pan; press the dough to the corners; [[proof]] 1.5 hours.', 90], ['Cheese', 'Cover to the very edges with cheese.'], ['Bake', 'Bake at {{260C}} 13–15 minutes; spoon two stripes of hot sauce on top.', 15]],
    tips: ['Cheese to the edges makes the crispy frico crust.'], mistakes: ['Not enough butter: sticks.'], vars: ['With pickled jalapeños.'], serve: 'In squares.' });

  X(US, { id: 'deep-dish-pizza', name: 'Chicago Deep-Dish Spinach Pizza', local: 'Chicago deep dish', emoji: '🥧', course: 'main', level: 3, prep: 30, cook: 40, rest: 90, serves: 6,
    taste: { rich: 5, savory: 4, herby: 2 }, diet: ['vegetarian'], methods: ['bake'], tags: ['comfort', 'impress'],
    desc: 'A tall buttery pie-crust pizza layered with mozzarella and spinach, topped with chunky tomato sauce.',
    story: 'Created at Pizzeria Uno in Chicago in 1943; the cheese goes under the sauce.',
    equip: ['Deep cake pan or cast-iron skillet'],
    ing: [[400, 'g', 'all-purpose flour'], [50, 'g', 'cornmeal'], [7, 'g', 'instant yeast'], [250, 'ml', 'warm water'], [60, 'g', 'butter', 'melted'], [1, 'tsp', 'salt'], [350, 'g', 'mozzarella', 'sliced'], [300, 'g', 'spinach', 'wilted, squeezed'], [400, 'g', 'crushed tomatoes', 'with oregano and garlic'], [40, 'g', 'parmesan']],
    steps: [['Dough', '[[knead|Knead]] flour, cornmeal, yeast, water, butter and salt; [[proof]] 1.5 hours.', 90], ['Layer', 'Press into a buttered deep pan up the sides; layer mozzarella, spinach, then tomato and parmesan.'], ['Bake', 'Bake at {{220C}} 35–40 minutes; rest 10.', 40]],
    tips: ['Squeeze spinach very dry.'], mistakes: ['Cutting at once: it runs.'], vars: ['Stuffed pizza with a top crust.'], serve: 'Knife and fork.' });

  X(IN('Delhi', ['restaurant']), { id: 'paneer-tikka-pizza', name: 'Paneer Tikka Pizza', local: 'पनीर टिक्का पिज़्ज़ा', emoji: '🍕', course: 'main', level: 2, prep: 25, cook: 12, rest: 20, serves: 2,
    taste: { spicy: 3, smoky: 3, savory: 4, rich: 4 }, diet: ['vegetarian', 'high-protein'], methods: ['bake'], tags: ['party', 'kids'],
    desc: 'Indian fusion pizza with tandoori-marinated paneer, onion, capsicum, mozzarella and a mint-chutney drizzle.',
    story: 'Indian pizza chains made paneer tikka one of the country’s best-selling toppings.',
    equip: ['Pizza stone or heavy tray'],
    ing: [DOUGH, [150, 'g', 'paneer', 'cubes'], [3, 'tbsp', 'thick yogurt'], [1, 'tsp', 'tandoori masala'], [0.5, 'tsp', 'kashmiri chili powder'], [0.25, 'tsp', 'salt'], [100, 'g', 'pizza sauce'], [125, 'g', 'mozzarella'], [1, '', 'onion', 'petals'], [1, '', 'green bell pepper', 'squares'], [2, 'tbsp', 'green chutney']],
    steps: [['Marinate', '[[marinate|Marinate]] paneer in yogurt and spices 20 minutes; sear in a hot pan.', 25], ['Top', 'Stretch dough; add sauce, cheese, paneer, onion and pepper.'], BAKE(10), ['Finish', 'Drizzle green chutney.']],
    tips: ['Sear the paneer for smoky flavour.'], mistakes: ['Wet marinade: soggy base.'], vars: ['Tandoori paneer pizza with makhani sauce.'], serve: 'Chili flakes and oregano.' });

  X(IN('Pan-India', ['restaurant']), { id: 'farmhouse-pizza', name: 'Farmhouse Veg Pizza', local: 'फार्महाउस पिज़्ज़ा', emoji: '🍕', course: 'main', level: 1, prep: 15, cook: 12, serves: 2,
    taste: { savory: 4, rich: 4, sweet: 2 }, diet: ['vegetarian'], methods: ['bake'], tags: ['kids', 'party', 'weeknight'],
    desc: 'India’s favourite veg pizza: onion, capsicum, tomato, mushroom and sweet corn on a spiced pizza sauce with lots of cheese.',
    story: 'Popularised by Indian pizza chains in the 2000s; sweet corn is a uniquely Indian topping.',
    equip: ['Pizza stone or heavy tray'],
    ing: [DOUGH, [100, 'g', 'pizza sauce', 'with chili flakes'], [150, 'g', 'mozzarella'], [1, '', 'onion'], [1, '', 'green bell pepper'], [1, '', 'tomato', 'seeded'], [80, 'g', 'mushrooms', 'sliced'], [60, 'g', 'sweet corn kernels'], [1, 'tsp', 'oregano and chili flakes']],
    steps: [['Top', 'Stretch dough; spread sauce, add cheese and vegetables.'], BAKE(10), ['Finish', 'Sprinkle oregano and chili flakes.']],
    tips: ['Pat corn and tomato dry.'], mistakes: ['Overloading: soggy middle.'], vars: ['Corn and cheese pizza for kids.'], serve: 'With garlic bread.' });

  X(C('France', '🇫🇷', 'Europe', { area: 'Alsace', styles: ['continental'] }), { id: 'flammkuchen', name: 'Flammkuchen (Onion & Cheese)', local: 'Tarte flambée', emoji: '🔥', course: 'main', level: 2, prep: 20, cook: 10, rest: 30, serves: 2,
    taste: { savory: 4, rich: 4, sweet: 2 }, diet: ['vegetarian'], methods: ['bake'], tags: ['party', 'quick'],
    desc: 'Alsatian paper-thin flatbread spread with crème fraîche, sliced onions and cheese, baked blistering hot.',
    story: 'Bakers tested their wood ovens with it; usually with lardons, here with mushrooms and gruyère.',
    equip: ['Baking tray'],
    ing: [[200, 'g', 'all-purpose flour'], [110, 'ml', 'water'], [1, 'tbsp', 'oil'], [0.5, 'tsp', 'salt'], [150, 'g', 'crème fraîche or sour cream'], [1, '', 'onion', 'paper-thin'], [100, 'g', 'mushrooms', 'thin'], [60, 'g', 'gruyère', 'grated'], [0.25, 'tsp', 'nutmeg'], [0.25, 'tsp', 'black pepper']],
    steps: [['Dough', 'Knead a yeast-free dough; rest 30 minutes; roll paper-thin.', 30], ['Top', 'Spread crème fraîche with nutmeg and pepper; scatter onion, mushrooms and cheese.'], BAKE(8, 260)],
    tips: ['The thinner, the better.'], mistakes: ['Thick base: bready.'], vars: ['Sweet version with apples and cinnamon.'], serve: 'Cut in rectangles to share.' });

  /* ======================= BURGERS ======================= */
  const BUN = [4, '', 'burger buns', 'toasted'];
  X(US, { id: 'black-bean-burger', name: 'Black Bean Burger', local: 'Black bean burger', emoji: '🍔', course: 'main', level: 2, prep: 20, cook: 15, rest: 30, serves: 4,
    taste: { savory: 4, smoky: 3, spicy: 2 }, diet: ['vegetarian', 'high-protein'], methods: ['saute'], tags: ['weeknight', 'kids'],
    desc: 'Smoky, crusty black bean patties with cumin and paprika, in toasted buns with cheese, lettuce, tomato and sauce.',
    story: 'The American diner’s veggie burger, made popular in the 1980s.',
    equip: ['Frying pan', 'Food processor'],
    ing: [[2, 'can', 'black beans', 'drained, patted dry'], [60, 'g', 'breadcrumbs'], [1, '', 'egg'], [1, '', 'onion', 'finely chopped, softened'], [2, 'clove', 'garlic'], [1, 'tsp', 'ground cumin'], [1, 'tsp', 'smoked paprika'], [0.75, 'tsp', 'salt'], [2, 'tbsp', 'oil'], BUN, [4, 'slice', 'cheddar'], [4, '', 'lettuce leaves'], [1, '', 'tomato', 'sliced'], [4, 'tbsp', 'burger sauce or mayonnaise']],
    steps: [['Dry beans', 'Bake the beans at {{180C}} 10 minutes to dry them.', 10], ['Patties', 'Pulse beans coarsely; mix with crumbs, egg, onion, garlic and spices; shape 4 patties; chill 30 minutes.', 30], ['Cook', 'Fry until crusty, 4 minutes per side; melt cheese on top.', 10], ['Build', 'Bun, sauce, lettuce, tomato, patty.']],
    tips: ['Drying the beans stops mushy patties.'], mistakes: ['Over-blending: paste.'], vars: ['Chipotle black bean burger.'], serve: 'Fries or salad.' });

  X(IN('Mumbai', ['chaat']), { id: 'aloo-tikki-burger', name: 'Aloo Tikki Burger', local: 'आलू टिक्की बर्गर', emoji: '🍔', course: 'main', level: 1, prep: 20, cook: 15, serves: 4,
    taste: { savory: 4, spicy: 3, sweet: 2 }, diet: ['vegetarian'], methods: ['saute'], tags: ['kids', 'street-food', 'weeknight'],
    desc: 'India’s favourite burger: a crisp spiced potato-and-pea patty with tomato, onion and a sweet-tangy mayo in a soft bun.',
    story: 'Made famous by fast-food chains in India from 1996, built for Indian vegetarian tastes.',
    equip: ['Frying pan'],
    ing: [[4, '', 'potatoes', 'boiled, mashed'], [80, 'g', 'green peas', 'boiled'], [1, 'tsp', 'garam masala'], [0.5, 'tsp', 'chaat masala'], [1, '', 'green chili'], [2, 'tbsp', 'cilantro'], [0.75, 'tsp', 'salt'], [60, 'g', 'breadcrumbs'], [3, 'tbsp', 'oil'], BUN, [4, 'tbsp', 'mayonnaise', 'mixed with ketchup'], [1, '', 'tomato'], [1, '', 'onion', 'rings']],
    steps: [['Patties', 'Mix potato, peas, spices, chili and cilantro; shape patties and coat in crumbs.'], ['Fry', '[[shallow-fry|Fry]] until golden.', 10], ['Build', 'Bun, sauce, tomato, onion and patty.']],
    tips: ['Chill patties before frying.'], mistakes: ['Wet potatoes: patties break.'], vars: ['Add a slice of cheese.'], serve: 'Fries.' });

  X(IN('Delhi', ['restaurant']), { id: 'paneer-burger', name: 'Crispy Paneer Burger', local: 'पनीर बर्गर', emoji: '🍔', course: 'main', level: 2, prep: 20, cook: 10, rest: 20, serves: 4,
    taste: { spicy: 3, savory: 4, rich: 4 }, diet: ['vegetarian', 'high-protein'], methods: ['deep-fry'], tags: ['kids', 'party'],
    desc: 'A thick slab of spiced paneer, crumbed and fried crisp, with tandoori mayo, lettuce and onion.',
    story: 'A newer Indian fast-food favourite for paneer lovers.',
    equip: ['Kadai'],
    ing: [[400, 'g', 'paneer', '4 thick slabs'], [1, 'tsp', 'kashmiri chili powder'], [0.5, 'tsp', 'garam masala'], [0.5, 'tsp', 'salt'], [40, 'g', 'flour'], [2, '', 'eggs or flour slurry'], [80, 'g', 'panko breadcrumbs'], [700, 'ml', 'oil', 'for frying'], BUN, [4, 'tbsp', 'mayonnaise', 'with tandoori masala'], [4, '', 'lettuce leaves'], [1, '', 'red onion', 'rings']],
    steps: [['Season', 'Rub paneer with spices and salt; rest 20 minutes.', 20], ['Crumb', '[[breading|Coat]] in flour, egg and panko.'], ['Fry', '[[deep-fry|Fry]] until golden, 3 minutes.', 6], ['Build', 'Bun, tandoori mayo, lettuce, paneer, onion.']],
    tips: ['Fry briefly so paneer stays soft.'], mistakes: ['Thin slab: dry.'], vars: ['Peri-peri paneer burger.'], serve: 'Fries.' });

  X(C('United Kingdom', '🇬🇧', 'Europe', CONT), { id: 'chickpea-burger', name: 'Spiced Chickpea Burger', local: 'Chickpea burger', emoji: '🍔', course: 'main', level: 1, prep: 20, cook: 12, rest: 30, serves: 4,
    taste: { savory: 4, spicy: 2, herby: 3 }, diet: ['vegan', 'high-protein'], methods: ['saute'], tags: ['healthy', 'weeknight'],
    desc: 'Chickpea patties with cumin, coriander, lemon and herbs, with hummus, cucumber and pickled onions.',
    story: 'A modern British pub and café staple.',
    equip: ['Food processor', 'Frying pan'],
    ing: [[2, 'can', 'chickpeas', 'drained, dried'], [60, 'g', 'oat flour or breadcrumbs'], [1, '', 'onion', 'grated, squeezed'], [2, 'clove', 'garlic'], [1, 'tsp', 'ground cumin'], [1, 'tsp', 'ground coriander'], [1, '', 'lemon', 'zest'], [2, 'tbsp', 'parsley'], [0.75, 'tsp', 'salt'], [3, 'tbsp', 'oil'], BUN, [6, 'tbsp', 'hummus'], [0.5, '', 'cucumber', 'sliced'], [3, 'tbsp', 'pickled red onions']],
    steps: [['Patties', 'Pulse everything except the toppings to a coarse mix; shape and chill 30 minutes.', 30], ['Fry', 'Fry until crisp, 4 minutes per side.', 8], ['Build', 'Bun, hummus, cucumber, patty, pickled onion.']],
    tips: ['Leave some chickpeas chunky.'], mistakes: ['Wet mix: falls apart.'], vars: ['Falafel burger.'], serve: 'Sweet potato fries.' });

  X(US, { id: 'portobello-burger', name: 'Portobello Mushroom Burger', local: 'Portobello burger', emoji: '🍄', course: 'main', level: 1, prep: 10, cook: 12, rest: 20, serves: 4,
    taste: { umami: 5, savory: 4, smoky: 3 }, diet: ['vegetarian'], methods: ['grill'], tags: ['quick', 'summer'],
    desc: 'Whole portobello caps marinated in balsamic and garlic, grilled juicy, with melted provolone and pesto mayo.',
    story: 'A grill-out favourite for vegetarians in the US.',
    equip: ['Grill or griddle'],
    ing: [[4, '', 'portobello mushrooms', 'stems removed'], [3, 'tbsp', 'olive oil'], [2, 'tbsp', 'balsamic vinegar'], [2, 'clove', 'garlic'], [0.5, 'tsp', 'salt'], [4, 'slice', 'provolone'], BUN, [4, 'tbsp', 'mayonnaise', 'with 1 tbsp pesto'], [1, 'handful', 'rocket'], [1, '', 'tomato']],
    steps: [['Marinate', '[[marinate|Marinate]] caps in oil, balsamic, garlic and salt 20 minutes.', 20], ['Grill', 'Grill gill-side up then down, 5 minutes per side; melt cheese on top.', 10], ['Build', 'Bun, pesto mayo, rocket, tomato, mushroom.']],
    tips: ['Press down to release water.'], mistakes: ['Undercooked: rubbery.'], vars: ['Stuffed portobello with goat cheese.'], serve: 'Grilled corn.' });

  X(C('Cyprus', '🇨🇾', 'Europe'), { id: 'halloumi-burger', name: 'Halloumi Burger', local: 'Halloumi burger', emoji: '🧀', course: 'main', level: 1, prep: 10, cook: 10, serves: 4,
    taste: { savory: 5, rich: 4, sour: 2 }, diet: ['vegetarian', 'high-protein'], methods: ['grill'], tags: ['quick', 'summer'],
    desc: 'Thick slices of griddled halloumi with roasted red peppers, rocket and a mint-yogurt sauce.',
    story: 'Cyprus’ squeaky grilling cheese became a British and Australian café burger.',
    equip: ['Griddle'],
    ing: [[500, 'g', 'halloumi', '8 thick slices'], [1, 'tbsp', 'olive oil'], BUN, [2, '', 'roasted red peppers', 'strips'], [1, 'handful', 'rocket'], [6, 'tbsp', 'yogurt', 'with mint and garlic'], [1, 'tbsp', 'honey or sweet chili sauce']],
    steps: [['Grill', '[[char|Griddle]] halloumi in oil until golden stripes form, 2 minutes per side.', 5], ['Build', 'Bun, yogurt, rocket, peppers, halloumi and a drizzle of honey.']],
    tips: ['Eat right away: halloumi toughens as it cools.'], mistakes: ['Thin slices: rubbery.'], vars: ['With grilled pineapple.'], serve: 'Salad.' });

  X(US, { id: 'quinoa-burger', name: 'Quinoa Veggie Burger', local: 'Quinoa burger', emoji: '🍔', course: 'main', level: 2, prep: 25, cook: 30, rest: 30, serves: 4,
    taste: { savory: 4, herby: 3 }, diet: ['vegetarian', 'high-protein'], methods: ['saute'], tags: ['healthy', 'meal-prep'],
    desc: 'Patties of quinoa, grated carrot, zucchini and feta held with egg and breadcrumbs, pan-fried golden.',
    story: 'A health-café favourite from California.',
    equip: ['Pot', 'Frying pan'],
    ing: [[150, 'g', 'quinoa', 'cooked and cooled'], [1, '', 'carrot', 'grated'], [1, '', 'zucchini', 'grated, squeezed'], [80, 'g', 'feta'], [2, '', 'eggs'], [60, 'g', 'breadcrumbs'], [1, 'tsp', 'ground cumin'], [0.5, 'tsp', 'salt'], [3, 'tbsp', 'oil'], BUN, [1, '', 'avocado', 'sliced'], [4, 'tbsp', 'tzatziki']],
    steps: [['Cook quinoa', 'Simmer quinoa 15 minutes; cool.', 15], ['Patties', 'Mix everything; shape and chill 30 minutes.', 30], ['Fry', 'Fry until golden, 4 minutes per side.', 8], ['Build', 'Bun, tzatziki, avocado, patty.']],
    tips: ['Cold quinoa binds better.'], mistakes: ['Wet zucchini: soft patties.'], vars: ['Vegan with flax egg.'], serve: 'Salad.' });

  X(C('Australia', '🇦🇺', 'Oceania'), { id: 'aussie-beetroot-burger', name: 'Aussie Burger “with the Lot” (Veg)', local: 'Burger with the lot', emoji: '🍔', course: 'main', level: 2, prep: 20, cook: 20, serves: 4,
    taste: { savory: 4, sweet: 3, rich: 4 }, diet: ['vegetarian', 'high-protein'], methods: ['saute'], tags: ['party', 'summer'],
    desc: 'The Australian takeaway burger stacked with a veggie patty, pickled beetroot, fried egg, grilled pineapple, cheese and salad.',
    story: 'A slice of pickled beetroot is what makes a burger Australian.',
    equip: ['Griddle'],
    ing: [[4, '', 'veggie burger patties', 'e.g. black bean burgers'], [4, 'slice', 'cheddar'], [4, '', 'eggs'], [4, 'slice', 'pineapple rings'], [4, 'slice', 'pickled beetroot'], [4, '', 'lettuce leaves'], [1, '', 'tomato'], [1, '', 'onion', 'fried'], BUN, [4, 'tbsp', 'tomato ketchup or barbecue sauce'], [2, 'tbsp', 'oil']],
    steps: [['Griddle', 'Cook patties, eggs, pineapple and onion on the griddle; melt cheese on the patties.', 15], ['Build', 'Bun, sauce, lettuce, tomato, beetroot, patty, egg, pineapple, onion.']],
    tips: ['Pat beetroot dry or the bun goes pink.'], mistakes: ['Runny yolk everywhere: cook it firmer.'], vars: ['Without egg for egg-free.'], serve: 'Wrapped in paper.' });

  X(US, { id: 'bbq-jackfruit-burger', name: 'BBQ Pulled Jackfruit Burger', local: 'Pulled jackfruit', emoji: '🍔', course: 'main', level: 2, prep: 15, cook: 35, serves: 4,
    taste: { smoky: 4, sweet: 4, sour: 3 }, diet: ['vegan'], methods: ['braise'], tags: ['party', 'summer'],
    desc: 'Young jackfruit shredded and braised in smoky barbecue sauce, piled on buns with crunchy coleslaw.',
    story: 'A modern plant-based take on Southern barbecue sandwiches.',
    equip: ['Pan'],
    ing: [[2, 'can', 'young green jackfruit', 'drained'], [1, 'tbsp', 'oil'], [1, '', 'onion', 'sliced'], [2, 'clove', 'garlic'], [1, 'tsp', 'smoked paprika'], [1, 'tsp', 'ground cumin'], [200, 'ml', 'barbecue sauce'], [150, 'ml', 'water'], BUN, [200, 'g', 'coleslaw', 'vegan']],
    steps: [['Shred', 'Cut out hard cores and pull the jackfruit apart.'], ['Braise', 'Fry onion, garlic and spices; add jackfruit, sauce and water; [[braise]] 25 minutes, shredding with forks.', 30], ['Build', 'Pile into buns with coleslaw.']],
    tips: ['Let it get sticky at the end.'], mistakes: ['Not shredding: chunky texture.'], vars: ['Jackfruit tacos.'], serve: 'Pickles and corn.' });

  X(JP, { id: 'rice-burger', name: 'Japanese Rice Burger', local: 'ライスバーガー', emoji: '🍙', course: 'main', level: 2, prep: 20, cook: 20, serves: 4,
    taste: { umami: 4, sweet: 3, savory: 4 }, diet: ['vegan'], methods: ['saute'], tags: ['impress'],
    desc: 'Pressed, griddled rice patties used as the “bun”, filled with soy-glazed kinpira burdock and carrot or teriyaki tofu.',
    story: 'Invented by Japan’s MOS Burger in 1987.',
    equip: ['Frying pan', 'Ring mould'],
    ing: [[600, 'g', 'cooked short-grain rice', 'warm'], [2, 'tbsp', 'potato starch'], [2, 'tbsp', 'soy sauce'], [1, 'tbsp', 'mirin'], [1, 'tbsp', 'oil'], [200, 'g', 'firm tofu', '4 slices'], [2, 'tbsp', 'teriyaki sauce'], [1, '', 'carrot', 'julienned'], [1, 'sprig', 'lettuce'], [1, 'tsp', 'sesame seeds']],
    steps: [['Buns', 'Mix rice with starch; press 8 flat rounds in a mould; griddle until crisp, brushing with soy-mirin.', 12], ['Filling', 'Fry tofu and glaze with teriyaki; stir-fry carrot.', 8], ['Build', 'Rice bun, lettuce, tofu, carrot, sesame, rice bun.']],
    tips: ['Wet hands to press the rice.'], mistakes: ['Loose rice: buns break.'], vars: ['Kinpira gobo filling.'], serve: 'Miso soup.' });

  X(UK, { id: 'lentil-walnut-burger', name: 'Lentil & Walnut Burger', local: 'Lentil burger', emoji: '🍔', course: 'main', level: 2, prep: 20, cook: 30, rest: 30, serves: 4,
    taste: { savory: 4, umami: 4, rich: 3 }, diet: ['vegan', 'high-protein'], methods: ['saute'], tags: ['meal-prep', 'healthy'],
    desc: 'Hearty “meaty” patties of brown lentils, toasted walnuts, mushrooms and oats, with caramelized onions.',
    story: 'A British vegetarian classic from the 1970s wholefood movement.',
    equip: ['Food processor', 'Frying pan'],
    ing: [[200, 'g', 'brown lentils', 'cooked'], [60, 'g', 'walnuts', 'toasted'], [150, 'g', 'mushrooms', 'cooked dry'], [50, 'g', 'rolled oats'], [1, 'tbsp', 'soy sauce'], [1, 'tsp', 'smoked paprika'], [0.5, 'tsp', 'salt'], [3, 'tbsp', 'oil'], [2, '', 'onions', 'caramelized'], BUN, [4, 'tbsp', 'vegan mayonnaise'], [1, '', 'tomato']],
    steps: [['Patties', 'Pulse lentils, walnuts, mushrooms, oats and seasonings coarsely; shape and chill.', 30], ['Fry', 'Fry until crusty, 4 minutes per side.', 8], ['Build', 'Bun, mayo, tomato, patty and onions.']],
    tips: ['Cook mushrooms until dry.'], mistakes: ['Over-processing: mushy.'], vars: ['Freeze uncooked patties.'], serve: 'Chips.' });

  /* ======================= SANDWICHES ======================= */
  X(US, { id: 'grilled-cheese', name: 'Grilled Cheese Sandwich', local: 'Grilled cheese', emoji: '🧀', course: 'snack', level: 1, prep: 5, cook: 8, serves: 2,
    taste: { rich: 5, savory: 4 }, diet: ['vegetarian'], methods: ['saute'], tags: ['quick', 'kids', 'comfort', 'five'],
    desc: 'Buttered bread pan-toasted golden around melted cheddar; the American partner to tomato soup.',
    story: 'Popular since the 1920s, when sliced bread and processed cheese arrived.',
    equip: ['Frying pan'],
    ing: [[4, 'slice', 'white or sourdough bread'], [30, 'g', 'butter', 'soft'], [120, 'g', 'cheddar', 'grated'], [1, 'tsp', 'mustard', 'optional']],
    steps: [['Build', 'Butter the outsides; fill with cheese (and mustard).'], ['Cook', 'Cook on medium-low, pressing, until golden and melted, 3–4 minutes per side.', 8]],
    tips: ['Low heat melts the cheese before the bread burns.'], mistakes: ['High heat: burnt outside, cold cheese.'], vars: ['Add kimchi or tomato.'], serve: 'Tomato soup.' });

  X(IT, { id: 'caprese-panini', name: 'Caprese Panini', local: 'Panino caprese', emoji: '🥪', course: 'snack', level: 1, prep: 10, cook: 6, serves: 2,
    taste: { herby: 4, rich: 3, savory: 3 }, diet: ['vegetarian'], methods: ['grill'], tags: ['quick', 'summer'],
    desc: 'Ciabatta pressed with mozzarella, tomato, basil and pesto until crisp and melting.',
    story: 'Italy’s caprese salad from Capri, turned into a café sandwich.',
    equip: ['Panini press or griddle'],
    ing: [[2, '', 'ciabatta rolls'], [125, 'g', 'mozzarella', 'sliced'], [1, '', 'tomato', 'sliced'], [6, '', 'basil leaves'], [2, 'tbsp', 'pesto'], [1, 'tbsp', 'olive oil'], [0.25, 'tsp', 'salt']],
    steps: [['Fill', 'Spread pesto; layer mozzarella, salted tomato and basil.'], ['Press', 'Brush with oil and press-grill until golden, 5 minutes.', 6]],
    tips: ['Salt the tomato and pat dry.'], mistakes: ['Wet tomato: soggy bread.'], vars: ['Grilled vegetable panini.'], serve: 'Hot.' });

  X(IN('Mumbai', ['chaat']), { id: 'veg-club-sandwich', name: 'Veg Club Sandwich', local: 'वेज क्लब सैंडविच', emoji: '🥪', course: 'snack', level: 1, prep: 15, cook: 5, serves: 2,
    taste: { savory: 4, rich: 3, sour: 2 }, diet: ['vegetarian'], methods: ['no-cook'], tags: ['quick', 'kids'],
    desc: 'A triple-decker toasted sandwich with mayo-coleslaw, cheese, tomato, cucumber and egg (optional), cut into quarters.',
    story: 'A club and hotel staple in India since the Raj, with a vegetarian twist.',
    equip: ['Toaster'],
    ing: [[6, 'slice', 'white bread', 'toasted'], [20, 'g', 'butter'], [3, 'tbsp', 'green chutney'], [100, 'g', 'coleslaw'], [2, 'slice', 'cheese'], [1, '', 'tomato'], [0.5, '', 'cucumber'], [2, '', 'eggs', 'fried or omitted'], [0.25, 'tsp', 'black pepper']],
    steps: [['Layer 1', 'Toast, butter, chutney, tomato, cucumber, cheese.'], ['Layer 2', 'Toast, coleslaw and egg; top with toast.'], ['Cut', 'Pin with toothpicks and cut into four triangles.']],
    tips: ['Toast thinly.'], mistakes: ['Too much coleslaw: it slides.'], vars: ['Paneer club sandwich.'], serve: 'Fries and ketchup.' });

  X(UK, { id: 'egg-mayo-sandwich', name: 'Egg Mayo Sandwich', local: 'Egg and cress sandwich', emoji: '🥚', course: 'snack', level: 1, prep: 15, cook: 10, serves: 2,
    taste: { rich: 4, savory: 3 }, diet: ['vegetarian', 'high-protein'], methods: ['simmer', 'no-cook'], tags: ['quick', 'meal-prep'],
    desc: 'Chopped hard-boiled eggs with mayonnaise, mustard and cress on soft bread; Britain’s best-selling sandwich filling.',
    story: 'A picnic and train-station classic; egg and cress is a teatime favourite.',
    equip: ['Pot'],
    ing: [[4, '', 'eggs'], [3, 'tbsp', 'mayonnaise'], [1, 'tsp', 'english mustard'], [0.25, 'tsp', 'salt'], [0.25, 'tsp', 'black pepper'], [1, 'handful', 'cress'], [4, 'slice', 'soft bread']],
    steps: [['Eggs', 'Boil eggs 9 minutes; cool in cold water and peel.', 10], ['Mix', 'Mash with mayo, mustard, salt and pepper.'], ['Assemble', 'Spread on bread with cress; cut into triangles.']],
    tips: ['Cool eggs fast to avoid grey yolks.'], mistakes: ['Overcooked eggs: green ring.'], vars: ['Japanese tamago sando.'], serve: 'With crisps.' });

  X(UK, { id: 'cucumber-sandwiches', name: 'Cucumber Tea Sandwiches', local: 'Cucumber sandwiches', emoji: '🥒', course: 'snack', level: 1, prep: 15, cook: 0, serves: 4,
    taste: { herby: 3, rich: 2 }, diet: ['vegetarian'], methods: ['no-cook'], tags: ['party', 'summer', 'quick'],
    desc: 'Crustless finger sandwiches of thin cucumber, butter or cream cheese and dill: the heart of English afternoon tea.',
    story: 'A Victorian upper-class teatime delicacy, mentioned in Oscar Wilde’s plays.',
    equip: ['Knife'],
    ing: [[1, '', 'cucumber', 'paper-thin'], [0.5, 'tsp', 'salt'], [8, 'slice', 'white bread'], [100, 'g', 'cream cheese', 'with dill'], [20, 'g', 'butter']],
    steps: [['Salt', 'Salt the cucumber 10 minutes; pat dry.', 10], ['Assemble', 'Butter the bread, spread cream cheese, layer cucumber, close.'], ['Cut', 'Remove crusts and cut into fingers.']],
    tips: ['Dry cucumber keeps bread crisp.'], mistakes: ['Soggy sandwiches: wet cucumber.'], vars: ['Watercress sandwiches.'], serve: 'With tea.' });

  X(C('United States', '🇺🇸', 'North America', { area: 'Philadelphia', styles: ['continental'] }), { id: 'mushroom-cheesesteak', name: 'Mushroom Cheesesteak', local: 'Philly-style cheesesteak', emoji: '🥖', course: 'main', level: 1, prep: 15, cook: 15, serves: 2,
    taste: { umami: 5, rich: 5, savory: 4 }, diet: ['vegetarian'], methods: ['saute'], tags: ['comfort'],
    desc: 'A Philadelphia-style hoagie roll stuffed with seared sliced mushrooms, onions and peppers under melted provolone.',
    story: 'Philadelphia’s famous cheesesteak is a meat sandwich; this all-mushroom version keeps the onions, peppers and melty cheese.',
    equip: ['Large pan'],
    ing: [[500, 'g', 'mushrooms', 'thinly sliced'], [2, 'tbsp', 'oil'], [1, '', 'onion', 'sliced'], [1, '', 'green bell pepper', 'sliced'], [1, 'tbsp', 'soy sauce'], [0.25, 'tsp', 'black pepper'], [4, 'slice', 'provolone'], [2, '', 'hoagie rolls', 'split']],
    steps: [['Sear', 'Sear mushrooms on high until browned and dry.', 8], ['Vegetables', 'Add onion, pepper, soy and pepper; cook 4 minutes.', 4], ['Melt', 'Lay cheese on top to melt; scoop into rolls.', 2]],
    tips: ['High heat browns, not steams.'], mistakes: ['Crowded pan: soggy mushrooms.'], vars: ['With cheese sauce (“wit whiz”).'], serve: 'Hot.' });

  X(C('United States', '🇺🇸', 'North America', { area: 'New Orleans', styles: ['continental'] }), { id: 'veg-muffuletta', name: 'Veggie Muffuletta', local: 'Muffuletta', emoji: '🫒', course: 'main', level: 2, prep: 25, cook: 0, rest: 120, serves: 6,
    taste: { sour: 4, savory: 5, herby: 3 }, diet: ['vegetarian'], methods: ['no-cook'], tags: ['party', 'make-ahead'],
    desc: 'A big round sesame loaf layered with olive salad, provolone, roasted peppers and artichokes, pressed for hours.',
    story: 'Created by Sicilian immigrants at Central Grocery in New Orleans in 1906; usually with cured meats.',
    equip: ['Bowl', 'Heavy weight'],
    ing: [[1, '', 'round sesame loaf', 'about 25 cm'], [150, 'g', 'green olives', 'chopped'], [100, 'g', 'black olives', 'chopped'], [80, 'g', 'giardiniera (pickled vegetables)', 'chopped'], [2, 'tbsp', 'capers'], [1, 'tsp', 'dried oregano'], [4, 'tbsp', 'olive oil'], [1, 'tbsp', 'red wine vinegar'], [200, 'g', 'provolone', 'sliced'], [150, 'g', 'roasted red peppers'], [150, 'g', 'marinated artichokes']],
    steps: [['Olive salad', 'Mix olives, giardiniera, capers, oregano, oil and vinegar.'], ['Layer', 'Hollow the loaf slightly; layer olive salad, cheese, peppers, artichokes and more olive salad.'], ['Press', 'Wrap and press under a weight 2 hours; cut in wedges.', 120]],
    tips: ['Press so the oil soaks in.'], mistakes: ['Soft bread falls apart: use a firm loaf.'], vars: ['Warm it in the oven.'], serve: 'Wedges with crisps.' });

  X(IN('Mumbai', ['chaat']), { id: 'chutney-sandwich', name: 'Mumbai Chutney Sandwich', local: 'चटनी सैंडविच', emoji: '🥪', course: 'snack', level: 1, prep: 10, cook: 0, serves: 2,
    taste: { herby: 4, spicy: 3, sour: 2 }, diet: ['vegetarian'], methods: ['no-cook'], tags: ['quick', 'street-food', 'kids'],
    desc: 'Soft white bread spread thick with butter and green coriander chutney, layered with cucumber, tomato and chaat masala.',
    story: 'The humble Mumbai station and school sandwich.',
    equip: ['Knife'],
    ing: [[4, 'slice', 'white bread'], [20, 'g', 'butter'], [4, 'tbsp', 'green chutney'], [0.5, '', 'cucumber', 'thin rounds'], [1, '', 'tomato', 'thin rounds'], [0.5, 'tsp', 'chaat masala']],
    steps: [['Spread', 'Butter all slices; spread chutney.'], ['Layer', 'Layer cucumber and tomato; sprinkle chaat masala; close and cut into triangles.']],
    tips: ['Butter stops the chutney soaking in.'], mistakes: ['Thin chutney: soggy.'], vars: ['Bombay grilled sandwich.'], serve: 'With chai.' });

  X(FR, { id: 'croque-champignon', name: 'Mushroom Croque', local: 'Croque aux champignons', emoji: '🥪', course: 'main', level: 2, prep: 15, cook: 20, serves: 2,
    taste: { rich: 5, savory: 4, umami: 4 }, diet: ['vegetarian'], methods: ['bake', 'saute'], tags: ['comfort', 'brunch'],
    desc: 'A Parisian café toastie: bread filled with garlicky mushrooms and gruyère, topped with béchamel and more cheese, then grilled.',
    story: 'The croque-monsieur appeared on Paris café menus in 1910; this version swaps ham for mushrooms.',
    equip: ['Pan', 'Grill'],
    ing: [[4, 'slice', 'pain de mie or sandwich bread'], [200, 'g', 'mushrooms', 'sliced'], [1, 'clove', 'garlic'], [20, 'g', 'butter'], [100, 'g', 'gruyère', 'grated'], [1, 'tsp', 'dijon mustard'], '#Béchamel', [15, 'g', 'butter'], [15, 'g', 'flour'], [150, 'ml', 'milk'], [0.25, 'tsp', 'nutmeg']],
    steps: [['Mushrooms', 'Sauté mushrooms and garlic in butter until dry.', 6], ['Béchamel', 'Make a thick béchamel with a [[roux]] and milk; add nutmeg.', 5], ['Build and grill', 'Spread mustard, fill with mushrooms and half the cheese; top with béchamel and cheese; grill until bubbling.', 8]],
    tips: ['Thick béchamel stays on top.'], mistakes: ['Wet mushrooms: soggy bread.'], vars: ['Croque-madame: with a fried egg.'], serve: 'Green salad.' });

  X(JP, { id: 'tamago-sando', name: 'Tamago Sando', local: '卵サンド', emoji: '🥚', course: 'snack', level: 1, prep: 15, cook: 10, serves: 2,
    taste: { rich: 5, sweet: 2, savory: 3 }, diet: ['vegetarian', 'high-protein'], methods: ['simmer', 'no-cook'], tags: ['quick', 'kids'],
    desc: 'Japanese convenience-store egg sandwich: creamy egg salad with Kewpie mayo on fluffy crustless milk bread.',
    story: 'Japan’s konbini 7-Eleven, Lawson and FamilyMart made it a cult favourite.',
    equip: ['Pot'],
    ing: [[4, '', 'eggs'], [3, 'tbsp', 'japanese mayonnaise'], [1, 'tsp', 'sugar'], [0.25, 'tsp', 'salt'], [0.25, 'tsp', 'white pepper'], [1, 'tbsp', 'milk'], [4, 'slice', 'milk bread (shokupan)'], [10, 'g', 'butter']],
    steps: [['Eggs', 'Boil eggs 10 minutes; peel; mash whites and yolks separately.', 10], ['Mix', 'Mix yolks with mayo, sugar, salt, pepper and milk until creamy; fold in whites.'], ['Assemble', 'Butter bread, fill thickly, press, cut off crusts and halve.']],
    tips: ['Creamy yolks, chunky whites.'], mistakes: ['Dry filling: add milk.'], vars: ['Thick Japanese omelette (dashimaki) sando.'], serve: 'Cold.' });
})();
