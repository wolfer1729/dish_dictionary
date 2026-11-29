/* World batch 12: soups from around the world (all vegetarian). Original recipes written for Dish Dictionary. */
'use strict';
(function () {
  const C = (country, flag, region, extra) => Object.assign({ country, flag, region }, extra || {});
  const X = (base, d) => DD.add(Object.assign({}, base, d));
  const CONT = { styles: ['continental'] };
  const FR = C('France', '🇫🇷', 'Europe', CONT), US = C('United States', '🇺🇸', 'North America', CONT), UK = C('United Kingdom', '🇬🇧', 'Europe', CONT);
  const MX = C('Mexico', '🇲🇽', 'Latin America'), CN = C('China', '🇨🇳', 'East Asia'), JP = C('Japan', '🇯🇵', 'East Asia');
  const IN = (area, styles) => C('India', '🇮🇳', 'South Asia', { area, styles });
  const STOCK = (ml) => [ml, 'ml', 'vegetable stock'];

  /* ======================= EUROPE ======================= */
  X(FR, { id: 'potato-leek-soup', name: 'Potato Leek Soup', local: 'Potage Parmentier', emoji: '🥣', course: 'soup', level: 1, prep: 15, cook: 30, serves: 4,
    taste: { savory: 4, rich: 3 }, diet: ['vegetarian', 'gluten-free'], methods: ['simmer'], tags: ['comfort', 'budget', 'winter'],
    desc: 'Silky French soup of leeks and potatoes softened in butter, blended smooth and finished with cream and chives.',
    story: 'Named after Antoine Parmentier, who championed potatoes in 18th-century France.',
    equip: ['Pot', 'Blender'],
    ing: [[40, 'g', 'butter'], [3, '', 'leeks', 'white and pale green, sliced'], [500, 'g', 'floury potatoes', 'diced'], STOCK(1000), [1, 'tsp', 'salt'], [0.25, 'tsp', 'white pepper'], [100, 'ml', 'cream'], [2, 'tbsp', 'chives']],
    steps: [['Sweat', '[[sweat|Sweat]] leeks in butter until soft, 10 minutes.', 10], ['Simmer', 'Add potatoes, stock and salt; [[simmer]] until tender, 20 minutes.', 20], ['Blend', 'Blend smooth; stir in cream and pepper; top with chives.']],
    tips: ['Wash leeks well: grit hides between layers.'], mistakes: ['Browning the leeks: grey soup.'], vars: ['Chilled as vichyssoise.'], serve: 'Crusty bread.' });

  X(C('United States', '🇺🇸', 'North America', CONT), { id: 'vichyssoise', name: 'Vichyssoise', local: 'Vichyssoise', emoji: '🥶', course: 'soup', level: 2, prep: 15, cook: 30, rest: 240, serves: 4,
    taste: { rich: 4, savory: 3 }, diet: ['vegetarian', 'gluten-free'], methods: ['simmer'], tags: ['summer', 'impress', 'make-ahead'],
    desc: 'Chilled, velvety potato and leek soup enriched with cream; elegant for summer dinners.',
    story: 'Created around 1917 by French chef Louis Diat at New York’s Ritz-Carlton, inspired by his mother’s soup in Vichy.',
    equip: ['Pot', 'Blender', 'Sieve'],
    ing: [[30, 'g', 'butter'], [3, '', 'leeks', 'white parts only'], [1, '', 'onion'], [400, 'g', 'potatoes'], STOCK(900), [1, 'tsp', 'salt'], [200, 'ml', 'cream'], [100, 'ml', 'milk'], [2, 'tbsp', 'chives']],
    steps: [['Cook', 'Sweat leeks and onion in butter; add potatoes, stock and salt; simmer 25 minutes.', 30], ['Blend and strain', 'Blend very smooth and pass through a sieve; stir in cream and milk.'], ['Chill', 'Chill 4 hours; adjust salt (cold dulls it); top with chives.', 240]],
    tips: ['Season again after chilling.'], mistakes: ['Green leek tops: grey colour.'], vars: ['With watercress.'], serve: 'Very cold.' });

  X(UK, { id: 'carrot-ginger-soup', name: 'Carrot & Ginger Soup', local: 'Carrot and ginger soup', emoji: '🥕', course: 'soup', level: 1, prep: 10, cook: 25, serves: 4,
    taste: { sweet: 3, spicy: 2, aromatic: 3 }, diet: ['vegan', 'gluten-free'], methods: ['simmer'], tags: ['healthy', 'budget', 'weeknight'],
    desc: 'Bright orange soup of carrots, onion and fresh ginger blended with a splash of coconut milk.',
    story: 'A café and lunchbox favourite across Britain.',
    equip: ['Pot', 'Blender'],
    ing: [[2, 'tbsp', 'olive oil'], [1, '', 'onion'], [30, 'g', 'ginger', 'grated'], [2, 'clove', 'garlic'], [700, 'g', 'carrots', 'sliced'], STOCK(1000), [100, 'ml', 'coconut milk'], [1, 'tsp', 'salt'], [1, '', 'orange', 'zest']],
    steps: [['Base', 'Soften onion, ginger and garlic in oil.', 6], ['Simmer', 'Add carrots, stock and salt; simmer until soft, 20 minutes.', 20], ['Blend', 'Blend with coconut milk and zest.']],
    tips: ['Lots of ginger for warmth.'], mistakes: ['Under-cooked carrots: grainy.'], vars: ['Carrot and coriander soup.'], serve: 'Swirl of yogurt.' });

  X(US, { id: 'broccoli-cheddar-soup', name: 'Broccoli Cheddar Soup', local: 'Broccoli cheddar soup', emoji: '🥦', course: 'soup', level: 1, prep: 15, cook: 25, serves: 4,
    taste: { rich: 5, savory: 4 }, diet: ['vegetarian'], methods: ['simmer'], tags: ['comfort', 'winter', 'kids'],
    desc: 'Thick, creamy American soup of broccoli and carrot in a sharp cheddar sauce, often served in a bread bowl.',
    story: 'Made famous by US bakery-café chains in sourdough bread bowls.',
    equip: ['Pot'],
    ing: [[40, 'g', 'butter'], [1, '', 'onion'], [40, 'g', 'flour'], STOCK(600), [400, 'ml', 'milk'], [400, 'g', 'broccoli', 'small florets'], [1, '', 'carrot', 'grated'], [200, 'g', 'sharp cheddar', 'grated'], [0.5, 'tsp', 'mustard powder'], [0.25, 'tsp', 'nutmeg'], [0.75, 'tsp', 'salt']],
    steps: [['Roux', 'Soften onion in butter; stir in flour to a [[roux]]; whisk in stock and milk.', 6], ['Simmer', 'Add broccoli and carrot; simmer until tender, 15 minutes.', 15], ['Cheese', 'Off the heat stir in cheese, mustard, nutmeg and salt; blend part for thickness.']],
    tips: ['Add cheese off the heat.'], mistakes: ['Boiling cheese: grainy.'], vars: ['In a bread bowl.'], serve: 'Sourdough.' });

  X(C('Spain', '🇪🇸', 'Europe'), { id: 'red-pepper-soup', name: 'Roasted Red Pepper & Tomato Soup', local: 'Crema de pimientos asados', emoji: '🫑', course: 'soup', level: 1, prep: 10, cook: 40, serves: 4,
    taste: { smoky: 4, sweet: 3, savory: 3 }, diet: ['vegan', 'gluten-free'], methods: ['roast', 'simmer'], tags: ['healthy', 'make-ahead'],
    desc: 'Sweet, smoky soup of oven-roasted red peppers, tomatoes and garlic with smoked paprika.',
    story: 'Spanish home cooks roast peppers in summer for soups, salads and escalivada.',
    equip: ['Roasting tray', 'Blender'],
    ing: [[4, '', 'red bell peppers'], [500, 'g', 'tomatoes', 'halved'], [1, '', 'onion', 'quartered'], [4, 'clove', 'garlic'], [3, 'tbsp', 'olive oil'], [1, 'tsp', 'smoked paprika'], STOCK(600), [1, 'tsp', 'salt'], [1, 'tsp', 'sherry vinegar']],
    steps: [['Roast', '[[roast|Roast]] everything with oil at {{220C}} 35 minutes until charred.', 35], ['Blend', 'Blend with stock, paprika, salt and vinegar; heat through.', 5]],
    tips: ['Charring makes the flavour.'], mistakes: ['Pale vegetables: flat soup.'], vars: ['With chickpeas.'], serve: 'Grilled cheese.' });

  X(UK, { id: 'cauliflower-soup', name: 'Roasted Cauliflower Soup', local: 'Cauliflower soup', emoji: '🥦', course: 'soup', level: 1, prep: 10, cook: 35, serves: 4,
    taste: { savory: 4, rich: 3, aromatic: 2 }, diet: ['vegetarian', 'gluten-free'], methods: ['roast', 'simmer'], tags: ['healthy', 'winter'],
    desc: 'Nutty roasted cauliflower blended with stock, a little cream and nutmeg, topped with crispy roasted florets.',
    story: 'A winter soup in British homes when cauliflowers are cheap.',
    equip: ['Roasting tray', 'Blender'],
    ing: [[1, 'head', 'cauliflower', 'florets'], [3, 'tbsp', 'olive oil'], [1, '', 'onion'], [2, 'clove', 'garlic'], STOCK(900), [100, 'ml', 'cream'], [0.25, 'tsp', 'nutmeg'], [1, 'tsp', 'salt'], [2, 'tbsp', 'parsley']],
    steps: [['Roast', '[[roast|Roast]] florets with oil at {{220C}} 25 minutes; keep a few for topping.', 25], ['Simmer', 'Soften onion and garlic; add cauliflower and stock; simmer 10 minutes.', 12], ['Blend', 'Blend with cream, nutmeg and salt.']],
    tips: ['Roasting avoids the cabbage smell.'], mistakes: ['Boiled cauliflower: bland.'], vars: ['Curried cauliflower soup.'], serve: 'Topped with crispy florets.' });

  X(C('Netherlands', '🇳🇱', 'Europe'), { id: 'split-pea-soup', name: 'Split Pea Soup', local: 'Erwtensoep', emoji: '🟢', course: 'soup', level: 1, prep: 15, cook: 75, serves: 6,
    taste: { savory: 4, smoky: 2 }, diet: ['vegan', 'gluten-free', 'high-protein'], methods: ['simmer'], tags: ['winter', 'budget', 'one-pot'],
    desc: 'Thick Dutch winter soup of green split peas with leek, celeriac, carrot and potato; so thick a spoon stands up.',
    story: 'Erwtensoep (snert) is eaten after skating in Dutch winters; usually with smoked sausage, here with smoked paprika.',
    equip: ['Large pot'],
    ing: [[400, 'g', 'green split peas', 'rinsed'], [2, 'l', 'water'], [1, '', 'leek'], [200, 'g', 'celeriac or 2 celery stalks'], [2, '', 'carrots'], [1, '', 'potato'], [1, '', 'onion'], [1, 'tsp', 'smoked paprika'], [2, '', 'bay leaves'], [1.5, 'tsp', 'salt'], [0.5, 'tsp', 'black pepper']],
    steps: [['Simmer peas', '[[simmer|Simmer]] peas in water with bay 45 minutes, skimming.', 45], ['Vegetables', 'Add diced vegetables, paprika, salt and pepper; simmer 30 minutes until very thick.', 30]],
    tips: ['Even better the next day.'], mistakes: ['Not stirring: catches.'], vars: ['With smoked sausage (not vegetarian).'], serve: 'Rye bread.' });

  X(C('Greece', '🇬🇷', 'Europe'), { id: 'avgolemono', name: 'Avgolemono Soup', local: 'Αυγολέμονο', emoji: '🍋', course: 'soup', level: 2, prep: 10, cook: 25, serves: 4,
    taste: { sour: 4, rich: 3, savory: 3 }, diet: ['vegetarian', 'gluten-free'], methods: ['simmer'], tags: ['comfort', 'quick'],
    desc: 'Greek egg-lemon soup: rice cooked in stock, then thickened with eggs and lemon juice into a silky, tangy cream.',
    story: 'Avgolemono means egg-lemon; the same sauce dresses stuffed vine leaves.',
    equip: ['Pot', 'Whisk'],
    ing: [STOCK(1200), [100, 'g', 'medium-grain rice or orzo'], [3, '', 'eggs'], [2, '', 'lemons', 'juice'], [0.75, 'tsp', 'salt'], [1, 'tbsp', 'dill']],
    steps: [['Rice', 'Simmer rice in stock until tender, 15 minutes.', 15], ['Temper', '[[whisk|Whisk]] eggs and lemon; slowly whisk in two ladles of hot stock.', 2], ['Thicken', 'Off the heat stir the egg mix into the pot; warm gently without boiling until silky.', 3]],
    tips: ['Temper slowly.'], mistakes: ['Boiling: scrambled eggs.'], vars: ['With chicken (not vegetarian).'], serve: 'Dill and pepper.' });

  X(C('Italy', '🇮🇹', 'Europe', CONT), { id: 'stracciatella', name: 'Stracciatella alla Romana', local: 'Stracciatella', emoji: '🥣', course: 'soup', level: 1, prep: 5, cook: 10, serves: 4,
    taste: { savory: 4, rich: 3 }, diet: ['vegetarian', 'gluten-free'], methods: ['simmer'], tags: ['quick', 'comfort', 'five'],
    desc: 'Roman Easter soup: eggs beaten with parmesan and nutmeg drizzled into simmering stock to form soft “little rags”.',
    story: '“Stracciatella” means little shreds, from the strands of egg; usually made with chicken broth.',
    equip: ['Pot', 'Whisk'],
    ing: [STOCK(1200), [4, '', 'eggs'], [50, 'g', 'parmesan', 'grated'], [0.25, 'tsp', 'nutmeg'], [2, 'tbsp', 'parsley']],
    steps: [['Simmer', 'Bring stock to a gentle simmer.', 5], ['Eggs', 'Whisk eggs with parmesan, nutmeg and parsley; pour in slowly while stirring with a fork.', 2], ['Serve', 'Cook 1 minute until shreds form.', 1]],
    tips: ['Gentle simmer gives soft shreds.'], mistakes: ['Hard boil: rubbery egg.'], vars: ['With spinach.'], serve: 'Toasted bread.' });

  X(C('Poland', '🇵🇱', 'Europe'), { id: 'mushroom-barley-soup', name: 'Krupnik (Mushroom Barley Soup)', local: 'Krupnik', emoji: '🍄', course: 'soup', level: 1, prep: 15, cook: 50, serves: 6,
    taste: { umami: 5, savory: 4, herby: 2 }, diet: ['vegan'], methods: ['simmer'], tags: ['winter', 'comfort', 'one-pot'],
    desc: 'Hearty Polish soup of pearl barley, dried porcini, potatoes and root vegetables with dill.',
    story: 'Krupnik comes from “krupa” (groats); a peasant soup of Poland and Lithuania.',
    equip: ['Large pot'],
    ing: [[20, 'g', 'dried porcini', 'soaked in 300 ml hot water'], [2, 'tbsp', 'oil'], [1, '', 'onion'], [2, '', 'carrots'], [1, '', 'parsnip'], [150, 'g', 'mushrooms', 'sliced'], [120, 'g', 'pearl barley'], [2, '', 'potatoes'], STOCK(1500), [2, '', 'bay leaves'], [3, '', 'allspice berries'], [1.25, 'tsp', 'salt'], [2, 'tbsp', 'dill']],
    steps: [['Base', 'Soften onion, carrots, parsnip and fresh mushrooms.', 8], ['Simmer', 'Add barley, chopped porcini and their strained liquid, stock and spices; simmer 30 minutes.', 30], ['Potatoes', 'Add potatoes and salt; simmer 15 minutes; finish with dill.', 15]],
    tips: ['Strain the porcini water for grit.'], mistakes: ['Too much barley: it thickens a lot overnight.'], vars: ['With sour cream (vegetarian).'], serve: 'Rye bread.' });

  X(C('Russia', '🇷🇺', 'Europe'), { id: 'shchi', name: 'Shchi (Cabbage Soup)', local: 'Щи', emoji: '🥬', course: 'soup', level: 1, prep: 15, cook: 40, serves: 6,
    taste: { sour: 3, savory: 4, herby: 3 }, diet: ['vegetarian', 'gluten-free'], methods: ['simmer'], tags: ['winter', 'budget', 'comfort'],
    desc: 'Russian cabbage soup with potatoes, carrots, tomato and a little sauerkraut for tang, served with sour cream and dill.',
    story: '“Shchi da kasha, pishcha nasha”: cabbage soup and porridge are our food, says a Russian proverb.',
    equip: ['Large pot'],
    ing: [[2, 'tbsp', 'sunflower oil'], [1, '', 'onion'], [2, '', 'carrots'], [2, 'tbsp', 'tomato paste'], [500, 'g', 'cabbage', 'shredded'], [150, 'g', 'sauerkraut'], [3, '', 'potatoes'], STOCK(1500), [2, '', 'bay leaves'], [1.25, 'tsp', 'salt'], [3, 'clove', 'garlic', 'crushed'], [2, 'tbsp', 'dill'], [100, 'g', 'sour cream']],
    steps: [['Base', 'Soften onion and carrot; add tomato paste.', 8], ['Simmer', 'Add cabbage, sauerkraut, potatoes, stock, bay and salt; [[simmer]] 30 minutes.', 30], ['Finish', 'Add garlic and dill; serve with sour cream.']],
    tips: ['Tastes better the next day.'], mistakes: ['Too much sauerkraut: very sour.'], vars: ['Green shchi with sorrel.'], serve: 'Black bread.' });

  X(C('Hungary', '🇭🇺', 'Europe'), { id: 'hungarian-mushroom-soup', name: 'Hungarian Mushroom Soup', local: 'Gombaleves', emoji: '🍄', course: 'soup', level: 1, prep: 15, cook: 30, serves: 4,
    taste: { umami: 5, rich: 4, smoky: 2, herby: 3 }, diet: ['vegetarian'], methods: ['simmer'], tags: ['comfort', 'winter'],
    desc: 'Creamy mushroom soup with sweet paprika, dill and sour cream.',
    story: 'Hungarian cooks thicken soups with a sour cream and flour mixture called habarás.',
    equip: ['Pot'],
    ing: [[40, 'g', 'butter'], [1, '', 'onion'], [500, 'g', 'mushrooms', 'sliced'], [2, 'tsp', 'sweet paprika'], [1, 'tbsp', 'dill'], [1, 'tbsp', 'soy sauce'], STOCK(800), [200, 'g', 'sour cream'], [2, 'tbsp', 'flour'], [1, 'tbsp', 'lemon juice'], [0.75, 'tsp', 'salt']],
    steps: [['Mushrooms', 'Cook onion and mushrooms in butter until golden; add paprika and dill.', 10], ['Simmer', 'Add stock and soy; simmer 15 minutes.', 15], ['Thicken', 'Whisk sour cream with flour and a ladle of soup; stir in and simmer 3 minutes; add lemon and salt.', 4]],
    tips: ['Temper the sour cream.'], mistakes: ['Boiling sour cream straight in: splits.'], vars: ['With smoked paprika.'], serve: 'Bread.' });

  X(C('Spain', '🇪🇸', 'Europe'), { id: 'sopa-de-ajo', name: 'Sopa de Ajo', local: 'Sopa castellana', emoji: '🧄', course: 'soup', level: 1, prep: 10, cook: 20, serves: 4,
    taste: { savory: 4, smoky: 3, aromatic: 4 }, diet: ['vegetarian'], methods: ['simmer'], tags: ['winter', 'budget', 'comfort'],
    desc: 'Castilian garlic soup of stale bread fried with garlic and smoked paprika, simmered in stock and finished with poached eggs.',
    story: 'A shepherds’ soup from Castile, eaten on cold nights and after festivals.',
    equip: ['Pot'],
    ing: [[5, 'tbsp', 'olive oil'], [8, 'clove', 'garlic', 'sliced'], [150, 'g', 'stale bread', 'thin slices'], [2, 'tsp', 'smoked paprika'], STOCK(1200), [0.75, 'tsp', 'salt'], [4, '', 'eggs']],
    steps: [['Fry', 'Fry garlic in oil until golden; add bread and toast it; stir in paprika off the heat.', 6], ['Simmer', 'Add stock and salt; simmer 10 minutes.', 10], ['Eggs', 'Crack in eggs and [[poach]] 3 minutes.', 4]],
    tips: ['Paprika off the heat: it burns fast.'], mistakes: ['Burnt garlic: bitter.'], vars: ['Usually with jamón (not vegetarian).'], serve: 'In clay bowls.' });

  X(C('Lebanon', '🇱🇧', 'Middle East'), { id: 'adas-bi-hamod', name: 'Adas bi Hamod', local: 'عدس بحامض', emoji: '🍋', course: 'soup', level: 1, prep: 15, cook: 35, serves: 4,
    taste: { sour: 4, savory: 4, herby: 3 }, diet: ['vegan', 'gluten-free', 'high-protein'], methods: ['simmer'], tags: ['healthy', 'one-pot'],
    desc: 'Lebanese lentil soup with potatoes and Swiss chard, finished with lots of lemon, garlic and coriander.',
    story: '“Lentils with sourness”: a Lenten soup in Lebanese Christian homes.',
    equip: ['Pot'],
    ing: [[200, 'g', 'brown lentils'], [1.2, 'l', 'water'], [3, 'tbsp', 'olive oil'], [1, '', 'onion'], [2, '', 'potatoes', 'cubed'], [300, 'g', 'swiss chard or spinach', 'chopped'], [5, 'clove', 'garlic', 'crushed'], [1, 'handful', 'cilantro'], [2, '', 'lemons', 'juice'], [1, 'tsp', 'ground cumin'], [1.25, 'tsp', 'salt']],
    steps: [['Lentils', 'Simmer lentils in water 15 minutes.', 15], ['Vegetables', 'Fry onion; add to the pot with potatoes, cumin and salt; simmer 12 minutes; add chard.', 15], ['Finish', 'Fry garlic and cilantro in oil; stir in with lemon juice.', 2]],
    tips: ['Be generous with lemon.'], mistakes: ['Lemon added early: dull.'], vars: ['With noodles.'], serve: 'Pita.' });

  X(C('Turkey', '🇹🇷', 'Middle East'), { id: 'yayla-corbasi', name: 'Yayla Çorbası', local: 'Yayla çorbası', emoji: '🥣', course: 'soup', level: 1, prep: 5, cook: 25, serves: 4,
    taste: { sour: 3, herby: 4, rich: 3 }, diet: ['vegetarian', 'gluten-free'], methods: ['simmer'], tags: ['comfort', 'quick'],
    desc: 'Turkish yogurt and rice soup with a sizzling dried-mint butter on top.',
    story: '“Highland soup”, from the summer pastures where shepherds had plenty of yogurt.',
    equip: ['Pot', 'Whisk'],
    ing: [[80, 'g', 'short-grain rice'], [1, 'l', 'vegetable stock'], [400, 'g', 'yogurt'], [1, '', 'egg yolk'], [1, 'tbsp', 'rice flour'], [0.75, 'tsp', 'salt'], [30, 'g', 'butter'], [1, 'tbsp', 'dried mint'], [0.5, 'tsp', 'chili flakes']],
    steps: [['Rice', 'Simmer rice in stock until soft, 15 minutes.', 15], ['Temper', 'Whisk yogurt, yolk and rice flour; whisk in hot stock little by little; return to the pot and heat gently, stirring, until it just simmers.', 6], ['Mint butter', 'Sizzle mint and chili in butter; drizzle on top.', 1]],
    tips: ['Stir in one direction until it simmers.'], mistakes: ['Not tempering: curdles.'], vars: ['With chickpeas.'], serve: 'Bread.' });

  /* ======================= AMERICAS ======================= */
  X(C('Cuba', '🇨🇺', 'Caribbean'), { id: 'black-bean-soup', name: 'Cuban Black Bean Soup', local: 'Sopa de frijoles negros', emoji: '🫘', course: 'soup', level: 1, prep: 15, cook: 40, serves: 4,
    taste: { savory: 4, smoky: 2, sour: 2 }, diet: ['vegan', 'gluten-free', 'high-protein'], methods: ['simmer'], tags: ['budget', 'one-pot'],
    desc: 'Black beans simmered with sofrito of onion, pepper, garlic, cumin and oregano, half-blended and finished with lime.',
    story: 'A staple of Cuban kitchens and of Cuban-American Miami cafés.',
    equip: ['Pot', 'Hand blender'],
    ing: [[3, 'tbsp', 'olive oil'], [1, '', 'onion'], [1, '', 'green bell pepper'], [4, 'clove', 'garlic'], [1.5, 'tsp', 'ground cumin'], [1, 'tsp', 'dried oregano'], [2, '', 'bay leaves'], [2, 'can', 'black beans', 'with liquid'], STOCK(600), [1, 'tbsp', 'red wine vinegar'], [1, 'tsp', 'salt'], [1, '', 'lime'], [2, 'tbsp', 'cilantro']],
    steps: [['Sofrito', 'Cook onion, pepper and garlic in oil until soft; add spices.', 8], ['Simmer', 'Add beans, stock, bay, vinegar and salt; simmer 25 minutes.', 25], ['Blend', 'Blend half; finish with lime and cilantro.']],
    tips: ['Vinegar brightens beans.'], mistakes: ['Over-blending: like paste.'], vars: ['Top with rice and onions.'], serve: 'Sour cream and onion.' });

  X(MX, { id: 'sopa-de-tortilla', name: 'Sopa de Tortilla', local: 'Sopa azteca', emoji: '🌶️', course: 'soup', level: 2, prep: 15, cook: 30, serves: 4,
    taste: { smoky: 4, spicy: 3, rich: 3, sour: 2 }, diet: ['vegetarian', 'gluten-free'], methods: ['simmer', 'deep-fry'], tags: ['comfort'],
    desc: 'Mexico City’s tomato-chili broth poured over crisp tortilla strips, topped with avocado, cheese, crema and pasilla chile.',
    story: 'Also called sopa azteca; usually made with chicken broth.',
    equip: ['Pot', 'Blender', 'Kadai'],
    ing: [[8, '', 'corn tortillas', 'strips'], [400, 'ml', 'oil', 'for frying'], [2, '', 'dried pasilla or ancho chiles'], [4, '', 'tomatoes'], [0.5, '', 'onion'], [2, 'clove', 'garlic'], [1, 'l', 'vegetable stock'], [1, 'sprig', 'epazote or oregano'], [1, 'tsp', 'salt'], [1, '', 'avocado'], [100, 'g', 'queso fresco or feta'], [4, 'tbsp', 'crema or sour cream'], [1, '', 'lime']],
    steps: [['Strips', '[[deep-fry|Fry]] tortilla strips and a chile until crisp.', 6], ['Broth', 'Blend tomatoes, onion, garlic and soaked chile; fry the puree 5 minutes; add stock, epazote and salt; simmer 15 minutes.', 22], ['Serve', 'Strips in bowls, hot broth over, topped with avocado, cheese, crema and crumbled chile.']],
    tips: ['Add strips at the table to keep them crisp.'], mistakes: ['Soggy strips.'], vars: ['Baked strips.'], serve: 'Lime wedges.' });

  X(MX, { id: 'sopa-de-fideo', name: 'Sopa de Fideo', local: 'Sopa de fideo', emoji: '🍜', course: 'soup', level: 1, prep: 10, cook: 20, serves: 4,
    taste: { savory: 4, sour: 2 }, diet: ['vegan'], methods: ['simmer'], tags: ['quick', 'kids', 'comfort'],
    desc: 'Mexican comfort soup of toasted thin noodles simmered in a tomato-garlic broth.',
    story: 'The soup Mexican grandmothers make when anyone is sick or sad.',
    equip: ['Pot', 'Blender'],
    ing: [[2, 'tbsp', 'oil'], [150, 'g', 'fideo or broken vermicelli'], [3, '', 'tomatoes'], [0.5, '', 'onion'], [2, 'clove', 'garlic'], [1, 'l', 'vegetable stock'], [1, 'tsp', 'salt'], [2, 'tbsp', 'cilantro'], [1, '', 'lime']],
    steps: [['Toast', 'Toast the noodles in oil until golden.', 4], ['Broth', 'Blend tomato, onion and garlic; add to the noodles and fry 3 minutes; add stock and salt.', 5], ['Simmer', 'Simmer until the noodles are soft, 8 minutes; add cilantro.', 8]],
    tips: ['Toast noodles golden, not brown.'], mistakes: ['Too long: noodles swell.'], vars: ['Fideo seco (dry, thick).'], serve: 'Lime and avocado.' });

  X(C('Peru', '🇵🇪', 'Latin America'), { id: 'chupe-de-quinoa', name: 'Chupe de Quinoa', local: 'Chupe de quinua', emoji: '🥣', course: 'soup', level: 1, prep: 15, cook: 30, serves: 4,
    taste: { savory: 4, rich: 3, spicy: 2 }, diet: ['vegetarian', 'gluten-free', 'high-protein'], methods: ['simmer'], tags: ['healthy', 'winter'],
    desc: 'Andean creamy quinoa chowder with potatoes, corn, ají amarillo, milk and fresh cheese.',
    story: 'From the Peruvian highlands, where quinoa has been grown for 5,000 years.',
    equip: ['Pot'],
    ing: [[2, 'tbsp', 'oil'], [1, '', 'onion'], [2, 'clove', 'garlic'], [1, 'tbsp', 'ají amarillo paste'], [120, 'g', 'quinoa', 'rinsed'], [2, '', 'potatoes'], [150, 'g', 'sweet corn kernels'], STOCK(1000), [250, 'ml', 'milk'], [100, 'g', 'queso fresco or feta'], [1, 'tsp', 'dried oregano'], [0.75, 'tsp', 'salt'], [2, '', 'eggs', 'optional, poached']],
    steps: [['Base', 'Fry onion, garlic and ají paste.', 5], ['Simmer', 'Add quinoa, potatoes, corn, stock and salt; simmer 20 minutes.', 20], ['Finish', 'Add milk, cheese and oregano; heat gently.', 3]],
    tips: ['Rinse quinoa well: it can be bitter.'], mistakes: ['Boiling milk hard: splits.'], vars: ['With fava beans.'], serve: 'Hot.' });

  X(C('Colombia', '🇨🇴', 'Latin America'), { id: 'changua', name: 'Changua', local: 'Changua', emoji: '🥛', course: 'breakfast', level: 1, prep: 5, cook: 10, serves: 2,
    taste: { savory: 3, herby: 3, rich: 2 }, diet: ['vegetarian', 'high-protein'], methods: ['simmer'], tags: ['quick', 'brunch'],
    desc: 'Bogotá breakfast soup of milk and water with poached eggs, scallions and cilantro, poured over stale bread (calado).',
    story: 'An Andean breakfast and hangover cure in Bogotá.',
    equip: ['Pot'],
    ing: [[300, 'ml', 'milk'], [300, 'ml', 'water'], [0.5, 'tsp', 'salt'], [3, '', 'scallions', 'sliced'], [4, '', 'eggs'], [2, 'tbsp', 'cilantro'], [2, 'slice', 'stale bread', 'or calado']],
    steps: [['Heat', 'Simmer milk, water, salt and scallion whites.', 4], ['Eggs', 'Crack in eggs and [[poach]] 3 minutes.', 3], ['Serve', 'Bread in bowls, soup and eggs over, cilantro and scallion greens on top.']],
    tips: ['Don’t boil hard: the milk catches.'], mistakes: ['Overcooked eggs.'], vars: ['With cheese.'], serve: 'With hot chocolate.' });

  /* ======================= ASIA ======================= */
  X(CN, { id: 'egg-drop-soup', name: 'Egg Drop Soup', local: '蛋花汤', emoji: '🥚', course: 'soup', level: 1, prep: 5, cook: 10, serves: 4,
    taste: { savory: 4, umami: 3 }, diet: ['vegetarian', 'gluten-free'], methods: ['simmer'], tags: ['quick', 'comfort', 'five'],
    desc: 'Silky Chinese soup of seasoned stock thickened lightly, with ribbons of egg, white pepper and scallions.',
    story: 'One of the simplest Chinese home soups; restaurants add tomato or corn.',
    equip: ['Pot'],
    ing: [STOCK(1000), [2, 'tbsp', 'cornstarch', 'in 3 tbsp water'], [3, '', 'eggs', 'beaten'], [0.25, 'tsp', 'white pepper'], [3, '', 'scallions']],
    steps: [['Thicken', 'Bring stock to a simmer; stir in the slurry until glossy.', 4], ['Egg', 'Stir the soup in a circle and pour the egg in a thin stream.', 1], ['Finish', 'Add pepper and scallions; salt to taste.']],
    tips: ['Thicken first so the egg floats in ribbons.'], mistakes: ['Pouring too fast: clumps.'], vars: ['Tomato egg drop soup.'], serve: 'Sesame oil drops.' });

  X(CN, { id: 'veg-wonton-soup', name: 'Vegetable Wonton Soup', local: '素馄饨', emoji: '🥟', course: 'soup', level: 2, prep: 35, cook: 15, serves: 4,
    taste: { umami: 4, savory: 4 }, diet: ['vegan'], methods: ['simmer'], tags: ['comfort'],
    desc: 'Silky wontons filled with tofu, shiitake, bok choy and ginger in a clear, gingery broth.',
    story: 'Wonton means “swallowing clouds”, after the floating dumplings.',
    equip: ['Pot'],
    ing: [[150, 'g', 'firm tofu', 'crumbled'], [6, '', 'dried shiitake', 'soaked, minced'], [150, 'g', 'bok choy', 'blanched, minced'], [1, 'tbsp', 'ginger'], [1, 'tbsp', 'soy sauce'], [1, 'tsp', 'sesame oil'], [24, '', 'wonton wrappers'], [1.2, 'l', 'vegetable stock'], [2, '', 'scallions'], [0.25, 'tsp', 'white pepper']],
    steps: [['Filling', 'Mix tofu, mushrooms, bok choy, ginger, soy and sesame oil.'], ['Wrap', 'Fill wrappers and pinch into wonton shapes.'], ['Cook', 'Boil wontons in water 3 minutes; serve in hot stock with scallions and pepper.', 6]],
    tips: ['Boil separately so the broth stays clear.'], mistakes: ['Overfilling: they burst.'], vars: ['Chili oil wontons.'], serve: 'Hot.' });

  X(JP, { id: 'corn-potage', name: 'Corn Potage', local: 'コーンポタージュ', emoji: '🌽', course: 'soup', level: 1, prep: 10, cook: 20, serves: 4,
    taste: { sweet: 4, rich: 4 }, diet: ['vegetarian', 'gluten-free'], methods: ['simmer'], tags: ['kids', 'winter'],
    desc: 'Japanese creamy sweet corn soup, sieved velvety smooth; sold hot from vending machines in winter.',
    story: 'A yōshoku (Western-style) favourite in Japan, served in family restaurants and school lunches.',
    equip: ['Pot', 'Blender', 'Sieve'],
    ing: [[20, 'g', 'butter'], [1, '', 'onion'], [400, 'g', 'sweet corn kernels'], [400, 'ml', 'vegetable stock'], [300, 'ml', 'milk'], [50, 'ml', 'cream'], [0.5, 'tsp', 'salt'], [1, 'tbsp', 'parsley']],
    steps: [['Cook', 'Soften onion in butter; add corn and stock; simmer 10 minutes.', 12], ['Blend', 'Blend and press through a sieve.'], ['Finish', 'Warm with milk, cream and salt.', 3]],
    tips: ['Sieve for the classic silky texture.'], mistakes: ['Boiling milk: skin.'], vars: ['Chilled in summer.'], serve: 'With croutons.' });

  X(JP, { id: 'kenchinjiru', name: 'Kenchinjiru', local: 'けんちん汁', emoji: '🥕', course: 'soup', level: 1, prep: 20, cook: 25, serves: 4,
    taste: { umami: 4, savory: 4 }, diet: ['vegan'], methods: ['simmer'], tags: ['healthy', 'winter'],
    desc: 'Japanese temple soup of root vegetables and crumbled tofu sautéed in sesame oil, then simmered in kombu dashi with soy.',
    story: 'From the Kenchō-ji Zen temple in Kamakura; Buddhist shōjin cooking with no meat or fish.',
    equip: ['Pot'],
    ing: [[1, 'tbsp', 'sesame oil'], [150, 'g', 'daikon'], [1, '', 'carrot'], [1, '', 'burdock or parsnip'], [4, '', 'shiitake'], [150, 'g', 'konjac or extra tofu'], [200, 'g', 'firm tofu', 'crumbled'], [1, 'l', 'kombu dashi'], [2, 'tbsp', 'soy sauce'], [1, 'tbsp', 'mirin'], [0.25, 'tsp', 'salt'], [2, '', 'scallions']],
    steps: [['Sauté', 'Sauté vegetables and tofu in sesame oil 4 minutes.', 4], ['Simmer', 'Add dashi and simmer until tender, 15 minutes.', 15], ['Season', 'Add soy, mirin and salt; top with scallions.']],
    tips: ['Sesame oil gives the flavour.'], mistakes: ['Boiling hard: cloudy.'], vars: ['With taro.'], serve: 'Rice.' });

  X(C('South Korea', '🇰🇷', 'East Asia'), { id: 'doenjang-jjigae', name: 'Doenjang Jjigae', local: '된장찌개', emoji: '🍲', course: 'soup', level: 1, prep: 15, cook: 20, serves: 3,
    taste: { umami: 5, savory: 4, spicy: 2 }, diet: ['vegan', 'high-protein'], methods: ['simmer'], tags: ['comfort', 'weeknight'],
    desc: 'Korea’s everyday fermented soybean paste stew with tofu, zucchini, potato, mushrooms and chili.',
    story: 'Made almost daily in Korean homes, bubbling in a stone pot (ttukbaegi).',
    equip: ['Small pot or ttukbaegi'],
    ing: [[600, 'ml', 'kombu-shiitake stock'], [3, 'tbsp', 'doenjang (korean soybean paste)'], [1, 'tsp', 'gochugaru'], [2, 'clove', 'garlic'], [1, '', 'potato', 'cubed'], [1, '', 'zucchini', 'cubed'], [100, 'g', 'mushrooms'], [300, 'g', 'firm tofu', 'cubed'], [1, '', 'green chili'], [2, '', 'scallions']],
    steps: [['Base', 'Dissolve doenjang in stock; add garlic, gochugaru and potato; simmer 8 minutes.', 8], ['Vegetables', 'Add zucchini, mushrooms and tofu; simmer 8 minutes.', 8], ['Finish', 'Add chili and scallions.']],
    tips: ['Doenjang is salty: no extra salt.'], mistakes: ['Boiling doenjang too long: bitter.'], vars: ['With clams (not vegetarian).'], serve: 'Rice and kimchi.' });

  X(C('Vietnam', '🇻🇳', 'Southeast Asia'), { id: 'canh-chua-chay', name: 'Canh Chua Chay', local: 'Canh chua chay', emoji: '🍍', course: 'soup', level: 1, prep: 15, cook: 15, serves: 4,
    taste: { sour: 4, sweet: 3, herby: 4, umami: 3 }, diet: ['vegan', 'gluten-free'], methods: ['simmer'], tags: ['healthy', 'summer'],
    desc: 'Vietnamese sweet-sour tamarind soup with pineapple, tomato, okra, bean sprouts, tofu and herbs.',
    story: 'From the Mekong Delta; the vegetarian (chay) version is made by Buddhists on full-moon days.',
    equip: ['Pot'],
    ing: [[1.2, 'l', 'vegetable stock'], [2, 'tbsp', 'tamarind paste'], [1, 'tbsp', 'sugar'], [200, 'g', 'pineapple', 'chunks'], [2, '', 'tomatoes', 'wedges'], [6, '', 'okra'], [150, 'g', 'fried tofu'], [100, 'g', 'bean sprouts'], [1.5, 'tbsp', 'tamari (gluten-free soy sauce)'], [1, 'handful', 'rice paddy herb or cilantro'], [1, '', 'red chili']],
    steps: [['Broth', 'Simmer stock with tamarind, sugar and tamari.', 5], ['Vegetables', 'Add pineapple, tomato, okra and tofu; simmer 6 minutes.', 6], ['Finish', 'Add sprouts, herbs and chili.']],
    tips: ['Balance sour and sweet to taste.'], mistakes: ['Overcooked sprouts.'], vars: ['With fish (not vegetarian).'], serve: 'Rice.' });

  /* ======================= INDIA ======================= */
  X(IN('Delhi', ['restaurant']), { id: 'tamatar-shorba', name: 'Tamatar Shorba', local: 'टमाटर शोरबा', emoji: '🍅', course: 'soup', level: 1, prep: 10, cook: 25, serves: 4,
    taste: { sour: 3, spicy: 2, aromatic: 4 }, diet: ['vegan', 'gluten-free'], methods: ['simmer'], tags: ['winter', 'healthy'],
    desc: 'Spiced Indian tomato broth with cumin, ginger, cinnamon and black pepper, strained thin and sipped hot.',
    story: '“Shorba” comes from the Persian for soup; served as a starter at North Indian weddings.',
    equip: ['Pot', 'Blender', 'Sieve'],
    ing: [[1, 'tbsp', 'ghee or oil'], [1, 'tsp', 'cumin seeds'], [1, 'piece', 'cinnamon stick'], [4, '', 'whole cloves'], [1, 'tbsp', 'ginger'], [3, 'clove', 'garlic'], [700, 'g', 'tomatoes', 'chopped'], [600, 'ml', 'water'], [1, 'tsp', 'sugar'], [0.75, 'tsp', 'salt'], [0.5, 'tsp', 'black pepper'], [2, 'tbsp', 'cilantro']],
    steps: [['Temper', '[[tadka|Temper]] cumin and whole spices; add ginger and garlic.', 2], ['Simmer', 'Add tomatoes, water, sugar and salt; [[simmer]] 15 minutes.', 15], ['Strain', 'Blend, strain and reheat; add pepper and cilantro.', 3]],
    tips: ['Ripe tomatoes for sweetness.'], mistakes: ['Not straining: it’s a soup, not a shorba.'], vars: ['With a splash of cream.'], serve: 'In small glasses.' });

  X(IN('Punjab', ['home-style']), { id: 'palak-soup', name: 'Palak Soup', local: 'पालक सूप', emoji: '🥬', course: 'soup', level: 1, prep: 10, cook: 15, serves: 4,
    taste: { herby: 4, savory: 3 }, diet: ['vegetarian', 'gluten-free'], methods: ['simmer'], tags: ['healthy', 'quick', 'winter'],
    desc: 'Bright green spinach soup with onion, garlic, cumin and black pepper, finished with a little cream.',
    story: 'A winter soup in North Indian homes and hostel messes.',
    equip: ['Pot', 'Blender'],
    ing: [[1, 'tbsp', 'butter'], [1, 'tsp', 'cumin seeds'], [1, '', 'onion'], [3, 'clove', 'garlic'], [400, 'g', 'spinach'], [600, 'ml', 'vegetable stock'], [0.75, 'tsp', 'salt'], [0.5, 'tsp', 'black pepper'], [3, 'tbsp', 'cream']],
    steps: [['Cook', 'Fry cumin, onion and garlic in butter; add spinach until wilted.', 5], ['Simmer', 'Add stock and salt; simmer 3 minutes.', 3], ['Blend', 'Blend smooth; finish with pepper and a swirl of cream.']],
    tips: ['Short cooking keeps the colour.'], mistakes: ['Overcooking: dull green.'], vars: ['Vegan with coconut milk.'], serve: 'Croutons.' });

  X(IN('Rajasthan', ['home-style']), { id: 'dal-shorba', name: 'Dal Shorba', local: 'दाल शोरबा', emoji: '🟡', course: 'soup', level: 1, prep: 5, cook: 25, serves: 4,
    taste: { savory: 4, sour: 2, aromatic: 3 }, diet: ['vegan', 'gluten-free'], methods: ['simmer'], tags: ['healthy', 'budget'],
    desc: 'Thin, lemony lentil soup of moong and masoor dal with cumin, ginger and black pepper.',
    story: 'A light starter or recovery soup in Indian homes.',
    equip: ['Pressure cooker or pot', 'Blender'],
    ing: [[100, 'g', 'moong dal'], [50, 'g', 'red lentils (masoor dal)'], [1, '', 'tomato'], [1, 'tbsp', 'ginger'], [0.5, 'tsp', 'ground turmeric'], [1, 'l', 'water'], [0.75, 'tsp', 'salt'], [1, 'tbsp', 'ghee or oil'], [1, 'tsp', 'cumin seeds'], [0.5, 'tsp', 'black pepper'], [1, '', 'lemon', 'juice'], [2, 'tbsp', 'cilantro']],
    steps: [['Cook', 'Cook dals with tomato, ginger, turmeric and water until soft.', 20], ['Blend', 'Blend smooth, thinning with water; add salt.'], ['Temper', '[[tadka|Temper]] cumin and pepper; add with lemon and cilantro.', 2]],
    tips: ['Keep it thin and pourable.'], mistakes: ['Lemon while boiling: bitter.'], vars: ['Spinach dal shorba.'], serve: 'Hot.' });

  /* ======================= AFRICA ======================= */
  X(C('Nigeria', '🇳🇬', 'Africa'), { id: 'egusi-soup', name: 'Egusi Soup (Vegetarian)', local: 'Ọbẹ̀ ẹ̀gúsí', emoji: '🥬', course: 'soup', level: 2, prep: 20, cook: 35, serves: 4,
    taste: { rich: 5, savory: 4, spicy: 3 }, diet: ['vegan', 'gluten-free', 'high-protein'], methods: ['simmer'], tags: ['comfort', 'festive'],
    desc: 'West African thick soup of ground melon seeds cooked into curds with peppers, palm oil and bitterleaf or spinach.',
    story: 'One of Nigeria’s most loved soups, eaten with pounded yam; usually with meat and fish, here with mushrooms.',
    equip: ['Pot', 'Blender'],
    ing: [[200, 'g', 'ground egusi (melon seeds) or pumpkin seeds'], [4, 'tbsp', 'red palm oil or oil'], [1, '', 'onion'], [2, '', 'red bell peppers'], [1, '', 'scotch bonnet'], [2, '', 'tomatoes'], [200, 'g', 'mushrooms'], [500, 'ml', 'vegetable stock'], [1, 'tbsp', 'iru (fermented locust beans) or miso'], [300, 'g', 'spinach or bitterleaf'], [0.75, 'tsp', 'salt']],
    steps: [['Base', 'Blend peppers, tomatoes and half the onion; fry the other half in palm oil, add the puree and cook 10 minutes.', 12], ['Egusi', 'Mix egusi with a little water to a paste; drop in spoonfuls and cook without stirring 5 minutes so curds form.', 6], ['Simmer', 'Add stock, iru, mushrooms and salt; simmer 12 minutes; add greens for 3 minutes.', 15]],
    tips: ['Let the egusi set before stirring.'], mistakes: ['Stirring at once: grainy, no curds.'], vars: ['With stockfish (not vegetarian).'], serve: 'Pounded yam or rice.' });
})();
