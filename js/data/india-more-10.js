/* India batch 10: everyday home cooking (sabzis, dals, chutneys, pickles, breakfasts).
   Original recipes written for Dish Dictionary. */
'use strict';
(function () {
  const X = (area, styles, d) => DD.add(Object.assign({ country: 'India', flag: '🇮🇳', region: 'South Asia', area, styles }, d));
  const H = ['home-style'], SI = ['south-indian', 'home-style'], DH = ['dhaba'];
  const TADKA = [[2, 'tbsp', 'oil'], [1, 'tsp', 'cumin seeds'], [1, 'pinch', 'asafoetida (hing)']];
  const MASALA = [[0.5, 'tsp', 'ground turmeric'], [1, 'tsp', 'ground coriander'], [1, 'tsp', 'chili powder']];

  /* ---------------- Sabzis ---------------- */
  X('Punjab', H, { id: 'tinda-masala', name: 'Tinda Masala', local: 'टिंडा मसाला', emoji: '🟢', course: 'main', level: 1, prep: 15, cook: 25, serves: 4,
    taste: { savory: 4, spicy: 2 }, diet: ['vegan', 'gluten-free'], methods: ['simmer'], tags: ['healthy', 'summer', 'budget'],
    desc: 'Round Indian gourds (apple gourd) cooked soft in an onion-tomato masala.',
    story: 'A light summer vegetable in Punjabi and Delhi homes, often given to children and the unwell.',
    equip: ['Pressure cooker or kadai'],
    ing: [[500, 'g', 'tinda (apple gourd)', 'peeled, quartered'], ...TADKA, [1, '', 'onion'], [1, 'tsp', 'ginger-garlic paste'], [2, '', 'tomatoes'], ...MASALA, [0.5, 'tsp', 'garam masala'], [100, 'ml', 'water'], [0.75, 'tsp', 'salt'], [2, 'tbsp', 'cilantro']],
    steps: [['Masala', '[[tadka|Temper]] cumin and hing; fry onion, ginger-garlic, tomato and spices until soft.', 10], ['Cook', 'Add tinda, water and salt; cover and cook until tender, 12 minutes (or 2 whistles).', 12], ['Finish', 'Add garam masala and cilantro.']],
    tips: ['Young tinda need no peeling.'], mistakes: ['Overcooking: mush.'], vars: ['Bharwa tinda (stuffed).'], serve: 'Phulka.' });

  X('Punjab', DH, { id: 'bharwan-karela', name: 'Bharwan Karela', local: 'भरवां करेला', emoji: '🥒', course: 'main', level: 2, prep: 30, cook: 30, rest: 30, serves: 4,
    taste: { bitter: 3, spicy: 3, sour: 3, savory: 4 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['healthy'],
    desc: 'Bitter gourds salted to tame the bitterness, stuffed with a tangy onion-fennel-amchur masala and pan-roasted until crisp.',
    story: 'Bitter gourd is prized in Indian homes for health; the stuffing turns it into a treat.',
    equip: ['Heavy pan with lid'],
    ing: [[6, '', 'small bitter gourds (karela)', 'scraped, slit, deseeded'], [1, 'tsp', 'salt', 'to rub'], [3, 'tbsp', 'mustard oil or oil'], [2, '', 'onions', 'finely chopped'], [1, 'tsp', 'fennel seeds', 'crushed'], [1, 'tsp', 'ground coriander'], [1, 'tsp', 'chili powder'], [1, 'tsp', 'dried mango powder (amchur)'], [0.5, 'tsp', 'ground turmeric'], [1, 'tsp', 'jaggery'], [0.5, 'tsp', 'salt']],
    steps: [['Salt', 'Rub karela with salt; rest 30 minutes; rinse and squeeze.', 30], ['Stuffing', 'Fry onions with the spices, amchur and jaggery until golden.', 8], ['Cook', 'Stuff, tie with thread, and cook covered on low, turning, until tender and crisp, 20 minutes.', 20]],
    tips: ['Jaggery and amchur balance the bitterness.'], mistakes: ['Skipping the salting: very bitter.'], vars: ['Andhra kakarakaya with peanuts.'], serve: 'Dal and roti.' });

  X('Uttar Pradesh', H, { id: 'turai-sabzi', name: 'Turai ki Sabzi', local: 'तुरई की सब्ज़ी', emoji: '🟢', course: 'main', level: 1, prep: 10, cook: 15, serves: 3,
    taste: { savory: 3, sweet: 2 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['healthy', 'quick', 'summer'],
    desc: 'Soft ridge gourd cooked simply with cumin, tomato and green chili; light and juicy.',
    story: 'An everyday summer sabzi across North India.',
    equip: ['Kadai'],
    ing: [[500, 'g', 'ridge gourd (turai)', 'peeled, cubed'], ...TADKA, [1, '', 'onion'], [1, '', 'tomato'], [1, '', 'green chili'], [0.5, 'tsp', 'ground turmeric'], [1, 'tsp', 'ground coriander'], [0.5, 'tsp', 'salt']],
    steps: [['Base', '[[tadka|Temper]] cumin and hing; soften onion, tomato and chili.', 6], ['Cook', 'Add turai, spices and salt; cover and cook in its own juices 8 minutes.', 8]],
    tips: ['No water needed.'], mistakes: ['Bitter gourd? Taste a piece raw first.'], vars: ['With chana dal.'], serve: 'Roti.' });

  X('Uttar Pradesh', H, { id: 'arbi-fry', name: 'Arbi Fry', local: 'अरबी फ्राई', emoji: '🟤', course: 'side', level: 1, prep: 15, cook: 25, serves: 4,
    taste: { savory: 4, sour: 2, spicy: 3 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['comfort'],
    desc: 'Boiled taro roots flattened and pan-fried crisp with ajwain, chili and amchur.',
    story: 'A North Indian dry sabzi; crisp outside and creamy inside.',
    equip: ['Pan'],
    ing: [[500, 'g', 'taro root (arbi)', 'boiled, peeled, halved'], [3, 'tbsp', 'oil'], [0.5, 'tsp', 'ajwain'], [1, 'tsp', 'chili powder'], [1, 'tsp', 'ground coriander'], [1, 'tsp', 'dried mango powder (amchur)'], [0.5, 'tsp', 'ground turmeric'], [0.75, 'tsp', 'salt']],
    steps: [['Boil', 'Boil arbi until just tender; cool and peel.', 15], ['Fry', 'Press flat; fry with ajwain and spices until crisp, turning.', 12]],
    tips: ['Oil your hands when peeling arbi.'], mistakes: ['Overboiled: falls apart.'], vars: ['Arbi in dahi gravy.'], serve: 'Dal-rice.' });

  X('Uttar Pradesh', H, { id: 'khatta-meetha-kaddu', name: 'Khatta Meetha Kaddu', local: 'खट्टा मीठा कद्दू', emoji: '🎃', course: 'main', level: 1, prep: 10, cook: 20, serves: 4,
    taste: { sweet: 4, sour: 3, spicy: 2 }, diet: ['vegan', 'gluten-free'], methods: ['simmer'], tags: ['festive', 'budget'],
    desc: 'Sweet-and-sour mashed pumpkin with fenugreek, fennel, jaggery and amchur; the partner of puri at festivals.',
    story: 'Served with puri and kala chana for Navratri and in temple langars.',
    equip: ['Kadai'],
    ing: [[600, 'g', 'pumpkin', 'cubed'], [2, 'tbsp', 'mustard oil or oil'], [0.5, 'tsp', 'fenugreek seeds'], [1, 'tsp', 'fennel seeds'], [1, 'tbsp', 'ginger'], [2, '', 'green chilies'], [0.5, 'tsp', 'ground turmeric'], [1, 'tsp', 'chili powder'], [2, 'tbsp', 'jaggery'], [1, 'tsp', 'dried mango powder (amchur)'], [0.75, 'tsp', 'salt']],
    steps: [['Temper', '[[tadka|Temper]] fenugreek and fennel; add ginger and chilies.', 2], ['Cook', 'Add pumpkin, spices and salt; cover and cook until soft, 15 minutes; mash lightly.', 15], ['Finish', 'Stir in jaggery and amchur.']],
    tips: ['Leave some chunks.'], mistakes: ['Burnt fenugreek: bitter.'], vars: ['Bengali kumro chhokka.'], serve: 'Puri.' });

  X('Punjab', H, { id: 'aloo-baingan', name: 'Aloo Baingan', local: 'आलू बैंगन', emoji: '🍆', course: 'main', level: 1, prep: 15, cook: 25, serves: 4,
    taste: { savory: 4, spicy: 3 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['weeknight', 'budget'],
    desc: 'Potatoes and eggplant cooked together in a dry onion-tomato masala.',
    story: 'One of the most common North Indian home sabzis.',
    equip: ['Kadai'],
    ing: [[2, '', 'potatoes', 'cubed'], [2, '', 'small eggplants', 'cubed'], ...TADKA, [1, '', 'onion'], [2, '', 'tomatoes'], [1, 'tsp', 'ginger'], ...MASALA, [0.5, 'tsp', 'garam masala'], [0.75, 'tsp', 'salt']],
    steps: [['Masala', 'Temper; cook onion, ginger, tomato and spices until oily.', 10], ['Cook', 'Add potato, eggplant and salt; cover and cook on low, stirring, 15 minutes.', 15]],
    tips: ['Cut eggplant just before cooking.'], mistakes: ['High heat: sticks.'], vars: ['Add peas.'], serve: 'Roti.' });

  X('Punjab', H, { id: 'aloo-shimla-mirch', name: 'Aloo Shimla Mirch', local: 'आलू शिमला मिर्च', emoji: '🫑', course: 'main', level: 1, prep: 10, cook: 20, serves: 3,
    taste: { savory: 4, spicy: 2 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['quick', 'weeknight', 'kids'],
    desc: 'Dry stir-fry of potatoes and green capsicum with cumin, turmeric and amchur; a lunchbox favourite.',
    story: 'Shimla mirch is the Hindi name for bell pepper, once grown around Shimla.',
    equip: ['Kadai'],
    ing: [[3, '', 'potatoes', 'cubed'], [2, '', 'green bell peppers', 'cubed'], ...TADKA, [0.5, 'tsp', 'ground turmeric'], [1, 'tsp', 'ground coriander'], [0.5, 'tsp', 'chili powder'], [0.5, 'tsp', 'dried mango powder (amchur)'], [0.75, 'tsp', 'salt']],
    steps: [['Potatoes', 'Temper; add potatoes, turmeric and salt; cover and cook until tender, 12 minutes.', 12], ['Peppers', 'Add peppers and the rest of the spices; toss 4 minutes.', 4]],
    tips: ['Keep the peppers crunchy.'], mistakes: ['Peppers in too early: soggy.'], vars: ['Paneer shimla mirch.'], serve: 'Roti and dal.' });

  X('Punjab', H, { id: 'gajar-matar', name: 'Gajar Matar', local: 'गाजर मटर', emoji: '🥕', course: 'main', level: 1, prep: 10, cook: 20, serves: 3,
    taste: { sweet: 3, savory: 3 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['winter', 'quick', 'kids'],
    desc: 'Winter carrots and fresh peas cooked dry with cumin, ginger and a little garam masala.',
    story: 'A Punjabi winter sabzi when red carrots and peas flood the markets.',
    equip: ['Kadai'],
    ing: [[300, 'g', 'carrots', 'diced'], [200, 'g', 'green peas'], ...TADKA, [1, 'tbsp', 'ginger'], [1, '', 'green chili'], [0.5, 'tsp', 'ground turmeric'], [1, 'tsp', 'ground coriander'], [0.5, 'tsp', 'garam masala'], [0.5, 'tsp', 'salt']],
    steps: [['Temper', 'Temper cumin and hing; add ginger and chili.', 1], ['Cook', 'Add carrots, peas, spices and salt; cover and cook until tender, 12 minutes.', 12]],
    tips: ['Use red Delhi carrots if you can.'], mistakes: ['Too much water.'], vars: ['Gajar matar aloo.'], serve: 'Roti.' });

  X('Uttar Pradesh', H, { id: 'patta-gobhi', name: 'Patta Gobhi Matar', local: 'पत्ता गोभी मटर', emoji: '🥬', course: 'main', level: 1, prep: 10, cook: 15, serves: 4,
    taste: { savory: 3, spicy: 2 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['quick', 'budget', 'healthy'],
    desc: 'Shredded cabbage stir-fried with green peas, cumin, turmeric and green chili.',
    story: 'A quick weekday sabzi in North Indian homes.',
    equip: ['Kadai'],
    ing: [[500, 'g', 'cabbage', 'shredded'], [100, 'g', 'green peas'], ...TADKA, [1, '', 'green chili'], [1, 'tsp', 'ginger'], [0.5, 'tsp', 'ground turmeric'], [0.5, 'tsp', 'garam masala'], [0.75, 'tsp', 'salt']],
    steps: [['Temper', 'Temper; add chili and ginger.', 1], ['Cook', 'Add cabbage, peas, turmeric and salt; cook uncovered on medium-high 10 minutes.', 10], ['Finish', 'Add garam masala.']],
    tips: ['Cook uncovered so it stays crisp.'], mistakes: ['Covered: soggy, smelly cabbage.'], vars: ['South Indian cabbage poriyal.'], serve: 'Roti.' });

  X('Tamil Nadu', SI, { id: 'beans-poriyal', name: 'Beans Poriyal', local: 'பீன்ஸ் பொரியல்', emoji: '🫛', course: 'side', level: 1, prep: 15, cook: 10, serves: 4,
    taste: { savory: 4, sweet: 1 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['quick', 'healthy'],
    desc: 'Finely chopped green beans stir-fried with mustard, urad dal, curry leaves and fresh coconut.',
    story: 'A standard side on the South Indian meals plate.',
    equip: ['Kadai'],
    ing: [[400, 'g', 'green beans', 'finely chopped'], [1, 'tbsp', 'coconut oil'], [1, 'tsp', 'mustard seeds'], [1, 'tsp', 'urad dal'], [1, 'sprig', 'curry leaves'], [2, '', 'dried red chilies'], [0.25, 'tsp', 'ground turmeric'], [0.5, 'tsp', 'salt'], [4, 'tbsp', 'grated coconut']],
    steps: [['Temper', '[[tadka|Temper]] mustard, urad dal, chilies and curry leaves.', 2], ['Cook', 'Add beans, turmeric, salt and a splash of water; cover and cook 6 minutes.', 6], ['Coconut', 'Toss in coconut.']],
    tips: ['Chop beans very fine.'], mistakes: ['Overcooking: dull colour.'], vars: ['Carrot or cabbage poriyal.'], serve: 'Sambar rice.' });

  X('Punjab', DH, { id: 'dahi-aloo', name: 'Dahi Aloo', local: 'दही आलू', emoji: '🥔', course: 'main', level: 1, prep: 10, cook: 20, serves: 4,
    taste: { sour: 3, savory: 4, spicy: 2 }, diet: ['vegetarian', 'gluten-free'], methods: ['simmer'], tags: ['quick', 'comfort'],
    desc: 'Boiled potatoes in a light, tangy spiced yogurt gravy, made without onion or garlic for fasting days.',
    story: 'A vrat (fasting) favourite during Navratri in North India.',
    equip: ['Kadai', 'Whisk'],
    ing: [[4, '', 'potatoes', 'boiled, cubed'], [2, 'tbsp', 'ghee'], [1, 'tsp', 'cumin seeds'], [1, 'tbsp', 'ginger'], [2, '', 'green chilies'], [250, 'g', 'yogurt', 'whisked with 1 tsp besan'], [300, 'ml', 'water'], [0.5, 'tsp', 'ground turmeric'], [1, 'tsp', 'ground coriander'], [0.75, 'tsp', 'salt'], [2, 'tbsp', 'cilantro']],
    steps: [['Temper', 'Temper cumin; add ginger and chilies.', 1], ['Gravy', 'Off the heat stir in yogurt and spices; return and bring slowly to a boil, stirring.', 5], ['Simmer', 'Add potatoes, water and salt; simmer 8 minutes.', 8]],
    tips: ['Stir continuously until it boils.'], mistakes: ['High heat: yogurt splits.'], vars: ['With rock salt for fasting.'], serve: 'Puri or kuttu roti.' });

  X('Punjab', DH, { id: 'mushroom-matar', name: 'Mushroom Matar', local: 'मशरूम मटर', emoji: '🍄', course: 'main', level: 1, prep: 15, cook: 25, serves: 4,
    taste: { savory: 4, umami: 4, spicy: 3 }, diet: ['vegan', 'gluten-free'], methods: ['simmer'], tags: ['weeknight'],
    desc: 'Button mushrooms and green peas in a dhaba-style onion-tomato gravy.',
    story: 'A dhaba and wedding menu standard.',
    equip: ['Kadai'],
    ing: [[300, 'g', 'button mushrooms', 'quartered'], [150, 'g', 'green peas'], [3, 'tbsp', 'oil'], [1, 'tsp', 'cumin seeds'], [2, '', 'onions'], [1, 'tbsp', 'ginger-garlic paste'], [3, '', 'tomatoes', 'pureed'], ...MASALA, [1, 'tsp', 'garam masala'], [1, 'tbsp', 'kasuri methi'], [200, 'ml', 'water'], [0.75, 'tsp', 'salt']],
    steps: [['Masala', 'Fry cumin and onions until golden; add ginger-garlic, tomato and spices; [[bhuna|bhuno]] until oily.', 12], ['Cook', 'Add mushrooms, peas, water and salt; simmer 10 minutes.', 10], ['Finish', 'Add garam masala and kasuri methi.']],
    tips: ['Sear mushrooms first for more flavour.'], mistakes: ['Watery mushrooms: cook down.'], vars: ['Mushroom do pyaza.'], serve: 'Naan.' });

  X('Uttar Pradesh', H, { id: 'kathal-sabzi', name: 'Kathal ki Sabzi', local: 'कटहल की सब्ज़ी', emoji: '🟫', course: 'main', level: 2, prep: 25, cook: 35, serves: 4,
    taste: { savory: 4, spicy: 3, aromatic: 4 }, diet: ['vegan', 'gluten-free'], methods: ['saute', 'simmer'], tags: ['comfort'],
    desc: 'Young jackfruit pieces fried golden, then cooked in a spicy onion-tomato masala; the vegetarian’s “meat”.',
    story: 'Cooked in UP and Bihar summers when young jackfruit is in season.',
    equip: ['Kadai'],
    ing: [[600, 'g', 'young green jackfruit', 'cubed'], [4, 'tbsp', 'mustard oil or oil'], [2, '', 'onions', 'sliced'], [1, 'tbsp', 'ginger-garlic paste'], [2, '', 'tomatoes'], [2, '', 'bay leaves'], [1, 'tsp', 'ground turmeric'], [1.5, 'tsp', 'chili powder'], [1, 'tsp', 'ground coriander'], [1, 'tsp', 'garam masala'], [150, 'ml', 'water'], [1, 'tsp', 'salt']],
    steps: [['Fry', 'Fry jackfruit in oil until golden; set aside.', 10], ['Masala', 'Fry onions, ginger-garlic, tomato and spices until dark and oily.', 12], ['Cook', 'Add jackfruit, water and salt; cover and cook until soft, 12 minutes.', 12]],
    tips: ['Oil the knife and hands to cut jackfruit.'], mistakes: ['Not frying first: soggy.'], vars: ['Kathal biryani.'], serve: 'Roti or paratha.' });

  X('Gujarat', H, { id: 'suran-fry', name: 'Suran Fry', local: 'સૂરણ', emoji: '🟫', course: 'side', level: 1, prep: 15, cook: 20, serves: 4,
    taste: { savory: 4, spicy: 3, sour: 2 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['festive'],
    desc: 'Elephant foot yam slices parboiled with tamarind, coated in spices and shallow-fried crisp.',
    story: 'Eaten during fasts in Gujarat and Maharashtra; a crisp “fish fry” style in coastal homes.',
    equip: ['Pan'],
    ing: [[500, 'g', 'elephant foot yam (suran)', 'peeled, sliced'], [1, 'tsp', 'tamarind paste'], [1, 'tsp', 'chili powder'], [0.5, 'tsp', 'ground turmeric'], [1, 'tsp', 'ground coriander'], [0.75, 'tsp', 'salt'], [3, 'tbsp', 'rice flour'], [4, 'tbsp', 'oil']],
    steps: [['Parboil', 'Boil slices with tamarind 8 minutes; drain.', 8], ['Coat', 'Coat with spices, salt and rice flour.'], ['Fry', '[[shallow-fry|Fry]] until crisp on both sides.', 10]],
    tips: ['Tamarind stops the itchiness.'], mistakes: ['Raw yam: scratchy throat.'], vars: ['Suran curry.'], serve: 'Dal-rice.' });

  X('Kerala', SI, { id: 'vazhakkai-fry', name: 'Raw Banana Fry', local: 'வாழைக்காய் வறுவல்', emoji: '🍌', course: 'side', level: 1, prep: 15, cook: 15, serves: 4,
    taste: { savory: 4, spicy: 3 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['quick'],
    desc: 'Raw (green) banana slices coated in spices and pan-fried in coconut oil with curry leaves until crisp.',
    story: 'A South Indian meals favourite in Tamil Nadu and Kerala.',
    equip: ['Pan'],
    ing: [[3, '', 'raw bananas', 'peeled, sliced'], [1, 'tsp', 'chili powder'], [0.5, 'tsp', 'ground turmeric'], [0.5, 'tsp', 'sambar powder'], [0.5, 'tsp', 'salt'], [2, 'tbsp', 'rice flour'], [3, 'tbsp', 'coconut oil'], [1, 'sprig', 'curry leaves']],
    steps: [['Coat', 'Toss slices with spices, salt and rice flour.'], ['Fry', 'Fry with curry leaves in coconut oil until crisp.', 12]],
    tips: ['Keep slices in water to stop browning.'], mistakes: ['Thick slices stay soft.'], vars: ['Vazhakkai podimas.'], serve: 'Rasam rice.' });

  X('Andhra Pradesh', SI, { id: 'meal-maker-curry', name: 'Soya Chunks Curry', local: 'మీల్ మేకర్ కర్రీ', emoji: '🟤', course: 'main', level: 1, prep: 15, cook: 25, serves: 4,
    taste: { spicy: 4, savory: 4, aromatic: 3 }, diet: ['vegan', 'gluten-free', 'high-protein'], methods: ['simmer'], tags: ['budget', 'weeknight'],
    desc: 'Protein-rich soya chunks (meal maker) simmered in a spicy onion-tomato-coconut masala.',
    story: 'Sold as “Meal Maker” or “Nutrela”; a cheap protein in Indian hostels and homes.',
    equip: ['Kadai'],
    ing: [[100, 'g', 'soya chunks', 'boiled, squeezed'], [3, 'tbsp', 'oil'], [1, 'tsp', 'fennel seeds'], [1, 'sprig', 'curry leaves'], [2, '', 'onions'], [1, 'tbsp', 'ginger-garlic paste'], [2, '', 'tomatoes'], ...MASALA, [1, 'tsp', 'garam masala'], [3, 'tbsp', 'grated coconut', 'ground'], [300, 'ml', 'water'], [0.75, 'tsp', 'salt']],
    steps: [['Soak', 'Boil chunks 5 minutes; rinse and squeeze dry.', 6], ['Masala', 'Fry fennel, curry leaves, onions, ginger-garlic, tomato and spices until oily.', 12], ['Simmer', 'Add chunks, coconut, water and salt; simmer 8 minutes.', 8]],
    tips: ['Squeeze twice to remove the soy taste.'], mistakes: ['Not squeezing: rubbery.'], vars: ['Soya biryani.'], serve: 'Rice or chapati.' });

  X('Rajasthan', H, { id: 'gawar-sabzi', name: 'Gawar ki Sabzi', local: 'ग्वार की सब्ज़ी', emoji: '🫛', course: 'main', level: 1, prep: 15, cook: 20, serves: 4,
    taste: { savory: 4, spicy: 3, sour: 2 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['healthy', 'budget'],
    desc: 'Cluster beans cooked dry with ajwain, garlic, chili and amchur, Marwari style.',
    story: 'Gawar grows well in the Rajasthan desert; also eaten dried as ker sangri.',
    equip: ['Kadai'],
    ing: [[400, 'g', 'cluster beans (gavar)', 'chopped'], [2, 'tbsp', 'oil'], [0.5, 'tsp', 'ajwain'], [1, 'pinch', 'asafoetida (hing)'], [4, 'clove', 'garlic'], ...MASALA, [1, 'tsp', 'dried mango powder (amchur)'], [0.5, 'tsp', 'salt'], [80, 'ml', 'water']],
    steps: [['Blanch', 'Cook beans in water 5 minutes; drain.', 5], ['Fry', 'Temper ajwain, hing and garlic; add beans, spices and salt; cook until dry, 10 minutes.', 10], ['Finish', 'Add amchur.']],
    tips: ['String older beans.'], mistakes: ['Undercooked gawar is tough.'], vars: ['Gawar dhokli (Gujarat).'], serve: 'Bajra roti.' });

  /* ---------------- Dals ---------------- */
  X('Punjab', DH, { id: 'dhuli-urad-dal', name: 'Dhuli Urad Dal', local: 'धुली उड़द दाल', emoji: '⚪', course: 'main', level: 1, prep: 5, cook: 30, rest: 60, serves: 4,
    taste: { savory: 4, rich: 3, aromatic: 3 }, diet: ['vegetarian', 'gluten-free', 'high-protein'], methods: ['simmer'], tags: ['comfort'],
    desc: 'Dry, separate grains of white urad dal cooked with ginger and finished with a ghee, garlic and chili tadka.',
    story: 'Punjabi “sukhi” (dry) urad dal, eaten with roti and onion.',
    equip: ['Pot'],
    ing: [[200, 'g', 'urad dal (white, split)', 'soaked 1 hour'], [400, 'ml', 'water'], [0.5, 'tsp', 'ground turmeric'], [1, 'tbsp', 'ginger', 'julienned'], [0.75, 'tsp', 'salt'], [2, 'tbsp', 'ghee'], [1, 'tsp', 'cumin seeds'], [4, 'clove', 'garlic'], [1, 'tsp', 'chili powder'], [1, '', 'lemon']],
    steps: [['Cook', 'Simmer dal with turmeric, ginger and salt, uncovered, until tender but whole, 18 minutes.', 18], ['Tadka', '[[tadka|Temper]] cumin, garlic and chili in ghee; pour over; add lemon.', 2]],
    tips: ['Just enough water to cook the grains separate.'], mistakes: ['Stirring hard: mushy.'], vars: ['Maa di dal (whole black urad).'], serve: 'Roti and onion.' });

  X('Uttar Pradesh', H, { id: 'lauki-chana-dal', name: 'Lauki Chana Dal', local: 'लौकी चना दाल', emoji: '🟡', course: 'main', level: 1, prep: 10, cook: 30, rest: 60, serves: 4,
    taste: { savory: 4, aromatic: 3 }, diet: ['vegan', 'gluten-free'], methods: ['simmer'], tags: ['healthy', 'one-pot'],
    desc: 'Chana dal and bottle gourd cooked together with tomato and a cumin-garlic tadka.',
    story: 'A light everyday dal that sneaks in a vegetable.',
    equip: ['Pressure cooker'],
    ing: [[150, 'g', 'chana dal', 'soaked 1 hour'], [300, 'g', 'bottle gourd (lauki)', 'cubed'], [1, '', 'tomato'], [0.5, 'tsp', 'ground turmeric'], [800, 'ml', 'water'], [1, 'tsp', 'salt'], ...TADKA, [3, 'clove', 'garlic'], [1, 'tsp', 'chili powder'], [2, 'tbsp', 'cilantro']],
    steps: [['Cook', 'Pressure-cook dal, lauki, tomato, turmeric, water and salt for 4 whistles.', 20], ['Tadka', 'Temper cumin, hing, garlic and chili; pour in; add cilantro.', 2]],
    tips: ['Lightly mash for body.'], mistakes: ['Unsoaked chana dal: hard.'], vars: ['Lauki moong dal.'], serve: 'Rice or roti.' });

  X('Pan-India', H, { id: 'moong-dal-fry', name: 'Yellow Moong Dal Fry', local: 'मूंग दाल फ्राई', emoji: '🟡', course: 'main', level: 1, prep: 5, cook: 25, serves: 4,
    taste: { savory: 4, aromatic: 3 }, diet: ['vegan', 'gluten-free', 'high-protein'], methods: ['simmer'], tags: ['healthy', 'quick', 'budget'],
    desc: 'The lightest dal: yellow moong cooked soft, then fried in an onion-tomato-garlic masala.',
    story: 'The first dal Indian babies eat, and the first one sick people ask for.',
    equip: ['Pot'],
    ing: [[200, 'g', 'yellow moong dal'], [800, 'ml', 'water'], [0.5, 'tsp', 'ground turmeric'], [1, 'tsp', 'salt'], [2, 'tbsp', 'ghee or oil'], [1, 'tsp', 'cumin seeds'], [1, '', 'onion'], [3, 'clove', 'garlic'], [1, '', 'tomato'], [1, 'tsp', 'chili powder'], [0.5, 'tsp', 'garam masala'], [2, 'tbsp', 'cilantro']],
    steps: [['Cook', 'Simmer dal with turmeric and salt until soft, 15 minutes.', 15], ['Fry', 'Fry cumin, onion, garlic, tomato and spices; pour in the dal and simmer 3 minutes.', 8]],
    tips: ['Skim the foam.'], mistakes: ['Too thick: add water.'], vars: ['Gujarati moong dal.'], serve: 'Jeera rice.' });

  /* ---------------- Chutneys & pickles ---------------- */
  X('Punjab', H, { id: 'pudina-chutney', name: 'Pudina Dahi Chutney', local: 'पुदीना चटनी', emoji: '🌿', course: 'sauce', level: 1, prep: 10, cook: 0, serves: 6,
    taste: { herby: 5, sour: 2, spicy: 3 }, diet: ['vegetarian', 'gluten-free'], methods: ['no-cook'], tags: ['quick', 'party'],
    desc: 'Cooling mint and coriander chutney blended with yogurt, green chili and roasted cumin; served with tikkas and kebabs.',
    story: 'The green dip on every tandoori platter.',
    equip: ['Blender'],
    ing: [[1, 'bunch', 'mint leaves'], [1, 'handful', 'cilantro'], [2, '', 'green chilies'], [1, 'tbsp', 'ginger'], [150, 'g', 'thick yogurt'], [0.5, 'tsp', 'roasted cumin powder'], [0.5, 'tsp', 'black salt'], [1, 'tbsp', 'lemon juice']],
    steps: [['Blend', 'Blend herbs, chilies, ginger and lemon to a paste with a little water.'], ['Mix', 'Stir into yogurt with cumin and black salt.']],
    tips: ['An ice cube in the blender keeps it green.'], mistakes: ['Blending yogurt: it thins.'], vars: ['Vegan with lemon only.'], serve: 'With tikkas.' });

  X('Rajasthan', DH, { id: 'lehsun-chutney', name: 'Lehsun ki Chutney', local: 'लहसुन की चटनी', emoji: '🧄', course: 'sauce', level: 1, prep: 10, cook: 5, serves: 8,
    taste: { spicy: 5, savory: 4, aromatic: 4 }, diet: ['vegan', 'gluten-free'], methods: ['no-cook', 'saute'], tags: ['make-ahead'],
    desc: 'Fiery Rajasthani red chili and garlic chutney, pounded and fried briefly in mustard oil.',
    story: 'Eaten with bajra roti and dal baati in Rajasthan.',
    equip: ['Mortar or blender', 'Pan'],
    ing: [[20, 'clove', 'garlic'], [2, 'tbsp', 'kashmiri chili powder'], [1, 'tsp', 'chili powder'], [1, 'tsp', 'cumin seeds'], [0.75, 'tsp', 'salt'], [1, 'tbsp', 'lemon juice'], [3, 'tbsp', 'mustard oil']],
    steps: [['Pound', '[[pound|Pound]] garlic, chili, cumin, salt and lemon to a paste.'], ['Fry', 'Fry in mustard oil 3 minutes until fragrant.', 3]],
    tips: ['Keeps a week in the fridge.'], mistakes: ['Burnt chili: bitter.'], vars: ['Raw version without frying.'], serve: 'Bajra roti.' });

  X('Tamil Nadu', SI, { id: 'vengaya-chutney', name: 'Onion Chutney', local: 'வெங்காய சட்னி', emoji: '🧅', course: 'sauce', level: 1, prep: 10, cook: 10, serves: 4,
    taste: { spicy: 4, sweet: 2, sour: 2 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['quick'],
    desc: 'Red onion and dried chili chutney with tamarind, sautéed and ground; the red partner of coconut chutney for idli and dosa.',
    story: 'Tamil tiffin rooms serve it alongside white coconut chutney.',
    equip: ['Pan', 'Blender'],
    ing: [[1, 'tbsp', 'sesame oil'], [3, '', 'onions', 'sliced'], [5, '', 'dried red chilies'], [1, 'tsp', 'tamarind paste'], [0.5, 'tsp', 'salt'], [1, 'tsp', 'mustard seeds'], [1, 'sprig', 'curry leaves']],
    steps: [['Sauté', 'Sauté onions and chilies until soft; cool.', 6], ['Grind', 'Grind with tamarind and salt.'], ['Temper', '[[tadka|Temper]] mustard and curry leaves; pour over.', 1]],
    tips: ['Small red onions are best.'], mistakes: ['Burnt onions: bitter.'], vars: ['Tomato-onion chutney.'], serve: 'Idli and dosa.' });

  X('Andhra Pradesh', SI, { id: 'beerakaya-pachadi', name: 'Ridge Gourd Chutney', local: 'బీరకాయ పచ్చడి', emoji: '🟢', course: 'sauce', level: 1, prep: 10, cook: 10, serves: 6,
    taste: { spicy: 3, sour: 3, savory: 4 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['healthy'],
    desc: 'Andhra chutney of sautéed ridge gourd ground with roasted chilies, tamarind and garlic, mixed into hot rice with ghee.',
    story: 'Telugu homes eat “pachadi annam”, the first course of chutney mixed with rice.',
    equip: ['Pan', 'Mortar or blender'],
    ing: [[1, 'tbsp', 'oil'], [1, 'tsp', 'urad dal'], [1, 'tsp', 'cumin seeds'], [6, '', 'green chilies'], [300, 'g', 'ridge gourd', 'peeled, chopped'], [1, 'tsp', 'tamarind paste'], [3, 'clove', 'garlic'], [0.75, 'tsp', 'salt'], [2, 'tbsp', 'cilantro']],
    steps: [['Roast', 'Fry urad dal, cumin and chilies; remove.', 3], ['Cook', 'Sauté ridge gourd until soft and dry.', 6], ['Grind', 'Coarsely grind everything with tamarind, garlic, salt and cilantro.']],
    tips: ['Coarse texture is traditional.'], mistakes: ['Watery gourd: cook it down.'], vars: ['Peel chutney (beerakaya tokku pachadi).'], serve: 'Hot rice and ghee.' });

  X('Punjab', H, { id: 'nimbu-achar', name: 'Nimbu ka Achar', local: 'नींबू का अचार', emoji: '🍋', course: 'sauce', level: 1, prep: 20, cook: 0, rest: 20160, serves: 30,
    taste: { sour: 5, spicy: 3, sweet: 2 }, diet: ['vegan', 'gluten-free'], methods: ['no-cook'], tags: ['make-ahead'],
    desc: 'Oil-free lemon pickle: lemon pieces matured in salt, chili and spices in the sun until soft and tangy.',
    story: 'Indian grandmothers keep jars of nimbu achar for years; it was given for upset stomachs.',
    equip: ['Glass jar'],
    ing: [[12, '', 'lemons', 'thin-skinned, quartered'], [4, 'tbsp', 'salt'], [1, 'tsp', 'ground turmeric'], [2, 'tbsp', 'chili powder'], [1, 'tsp', 'ajwain'], [1, 'tsp', 'black salt'], [4, 'tbsp', 'sugar or jaggery', 'optional']],
    steps: [['Mix', 'Toss lemons with salt, turmeric, chili, ajwain and black salt in a dry jar.'], ['Mature', 'Keep in the sun, shaking daily, for 2–3 weeks until the skins turn soft.', 20160]],
    tips: ['Everything must be completely dry.'], mistakes: ['Water: the pickle spoils.'], vars: ['Sweet nimbu achar with sugar.'], serve: 'A small piece with dal-rice.' });

  X('Punjab', H, { id: 'aam-ka-achar', name: 'Aam ka Achar', local: 'आम का अचार', emoji: '🥭', course: 'sauce', level: 2, prep: 30, cook: 5, rest: 10080, serves: 40,
    taste: { sour: 5, spicy: 4, aromatic: 4 }, diet: ['vegan', 'gluten-free'], methods: ['no-cook'], tags: ['make-ahead'],
    desc: 'Punjabi raw mango pickle with fennel, fenugreek, nigella and mustard seeds in mustard oil.',
    story: 'Made every summer when raw mangoes arrive; families pass down their spice blends.',
    equip: ['Glass jar'],
    ing: [[1, 'kg', 'raw mangoes', 'cut with skin, seed removed'], [4, 'tbsp', 'salt'], [1, 'tsp', 'ground turmeric'], [2, 'tbsp', 'fennel seeds', 'coarsely crushed'], [1, 'tbsp', 'fenugreek seeds', 'crushed'], [1, 'tbsp', 'nigella seeds'], [1, 'tbsp', 'yellow mustard seeds', 'crushed'], [2, 'tbsp', 'chili powder'], [250, 'ml', 'mustard oil', 'heated until smoking, cooled']],
    steps: [['Dry', 'Toss mango with salt and turmeric; dry in the sun or shade 1 day.'], ['Spice', 'Mix with the spices and half the oil; pack into a jar and cover with the rest of the oil.'], ['Mature', 'Rest 1 week, shaking daily.', 10080]],
    tips: ['Smoke the mustard oil first to mellow it.'], mistakes: ['Pieces not covered by oil: mould.'], vars: ['Andhra avakaya.'], serve: 'With parathas.' });

  X('Punjab', H, { id: 'gajar-mooli-achar', name: 'Gajar Mooli Achar', local: 'गाजर मूली का अचार', emoji: '🥕', course: 'sauce', level: 1, prep: 20, cook: 0, rest: 4320, serves: 20,
    taste: { sour: 4, spicy: 4 }, diet: ['vegan', 'gluten-free'], methods: ['no-cook'], tags: ['winter', 'make-ahead'],
    desc: 'Instant winter pickle of carrot, radish and green chili sticks with mustard seeds, ready in a few days.',
    story: 'A Punjabi winter pickle made when carrots and radishes are fresh and cheap.',
    equip: ['Glass jar'],
    ing: [[300, 'g', 'carrots', 'sticks'], [200, 'g', 'white radish (mooli)', 'sticks'], [8, '', 'green chilies', 'slit'], [2, 'tbsp', 'yellow mustard seeds', 'crushed'], [1, 'tsp', 'ground turmeric'], [1, 'tsp', 'chili powder'], [1.5, 'tbsp', 'salt'], [100, 'ml', 'mustard oil'], [2, 'tbsp', 'vinegar']],
    steps: [['Dry', 'Dry the vegetables in the sun or on a cloth 3 hours.'], ['Mix', 'Toss with spices, salt, oil and vinegar; pack into a jar.'], ['Mature', 'Rest 3 days, shaking daily.', 4320]],
    tips: ['Dry vegetables keep longer.'], mistakes: ['Wet vegetables: spoils.'], vars: ['Gobhi gajar shalgam pickle.'], serve: 'With paratha.' });

  X('Rajasthan', H, { id: 'hari-mirch-achar', name: 'Hari Mirch ka Achar', local: 'हरी मिर्च का अचार', emoji: '🌶️', course: 'sauce', level: 1, prep: 15, cook: 0, rest: 2880, serves: 20,
    taste: { spicy: 5, sour: 4 }, diet: ['vegan', 'gluten-free'], methods: ['no-cook'], tags: ['make-ahead'],
    desc: 'Instant green chili pickle with mustard, fennel and lemon juice, ready in two days.',
    story: 'A Marwari pickle eaten with almost every meal.',
    equip: ['Glass jar'],
    ing: [[250, 'g', 'green chilies', 'slit'], [2, 'tbsp', 'yellow mustard seeds', 'crushed'], [1, 'tbsp', 'fennel seeds', 'crushed'], [0.5, 'tsp', 'ground turmeric'], [1, 'tbsp', 'salt'], [3, 'tbsp', 'lemon juice'], [4, 'tbsp', 'mustard oil']],
    steps: [['Mix', 'Toss chilies with spices, salt, lemon and oil.'], ['Mature', 'Rest in a jar 2 days, shaking.', 2880]],
    tips: ['Use thick, less-hot chilies.'], mistakes: ['Wet chilies: spoils.'], vars: ['Stuffed red chili pickle.'], serve: 'With dal-rice.' });

  /* ---------------- Breakfasts ---------------- */
  X('Karnataka', SI, { id: 'semiya-upma', name: 'Semiya Upma', local: 'ಶಾವಿಗೆ ಉಪ್ಪಿಟ್ಟು', emoji: '🍝', course: 'breakfast', level: 1, prep: 10, cook: 15, serves: 3,
    taste: { savory: 4, sour: 2 }, diet: ['vegan'], methods: ['simmer'], tags: ['quick', 'brunch'],
    desc: 'Roasted vermicelli cooked with onion, vegetables, mustard and curry leaves until soft and separate.',
    story: 'A quick South Indian breakfast (shavige uppittu in Karnataka).',
    equip: ['Kadai'],
    ing: [[150, 'g', 'roasted vermicelli'], [2, 'tbsp', 'oil'], [1, 'tsp', 'mustard seeds'], [1, 'tsp', 'urad dal'], [1, 'sprig', 'curry leaves'], [1, '', 'onion'], [2, '', 'green chilies'], [1, '', 'carrot', 'diced'], [50, 'g', 'green peas'], [350, 'ml', 'hot water'], [0.75, 'tsp', 'salt'], [1, '', 'lemon']],
    steps: [['Temper', '[[tadka|Temper]] mustard, urad dal and curry leaves; fry onion, chilies and vegetables.', 5], ['Cook', 'Add water and salt; boil; add vermicelli and cook covered on low until absorbed.', 8], ['Finish', 'Fluff and add lemon.']],
    tips: ['Don’t stir much: it clumps.'], mistakes: ['Too much water: mushy.'], vars: ['Lemon semiya.'], serve: 'Coconut chutney.' });

  X('Pan-India', H, { id: 'bread-upma', name: 'Bread Upma', local: 'ब्रेड उपमा', emoji: '🍞', course: 'breakfast', level: 1, prep: 10, cook: 10, serves: 2,
    taste: { savory: 4, sour: 2, spicy: 2 }, diet: ['vegetarian'], methods: ['saute'], tags: ['quick', 'budget'],
    desc: 'Day-old bread cubes tossed with onion, tomato, curry leaves and spices; a five-minute breakfast.',
    story: 'How Indian homes use up the end of the loaf.',
    equip: ['Kadai'],
    ing: [[6, 'slice', 'bread', 'cubed'], [2, 'tbsp', 'oil'], [1, 'tsp', 'mustard seeds'], [1, 'sprig', 'curry leaves'], [1, '', 'onion'], [1, '', 'tomato'], [1, '', 'green chili'], [0.25, 'tsp', 'ground turmeric'], [0.5, 'tsp', 'chili powder'], [0.5, 'tsp', 'salt'], [1, 'tbsp', 'lemon juice'], [2, 'tbsp', 'cilantro']],
    steps: [['Masala', 'Temper mustard and curry leaves; cook onion, chili and tomato with spices.', 5], ['Toss', 'Add bread, salt and a sprinkle of water; toss 2 minutes; add lemon and cilantro.', 2]],
    tips: ['Stale bread holds its shape.'], mistakes: ['Too much water: mushy.'], vars: ['Bread poha.'], serve: 'With chai.' });

  X('Punjab', DH, { id: 'egg-bhurji', name: 'Anda Bhurji', local: 'अंडा भुर्जी', emoji: '🍳', course: 'breakfast', level: 1, prep: 10, cook: 10, serves: 2,
    taste: { savory: 4, spicy: 3 }, diet: ['vegetarian', 'gluten-free', 'high-protein'], methods: ['saute'], tags: ['quick', 'street-food'],
    desc: 'Indian spiced scrambled eggs with onion, tomato, green chili and coriander, cooked on a tawa.',
    story: 'Sold late at night from Mumbai and Delhi street carts with buttered pav.',
    equip: ['Pan'],
    ing: [[4, '', 'eggs'], [1, 'tbsp', 'butter or oil'], [1, '', 'onion'], [1, '', 'tomato'], [1, '', 'green chili'], [0.25, 'tsp', 'ground turmeric'], [0.5, 'tsp', 'chili powder'], [0.25, 'tsp', 'garam masala'], [0.5, 'tsp', 'salt'], [2, 'tbsp', 'cilantro']],
    steps: [['Masala', 'Cook onion, chili, tomato and spices in butter until soft.', 5], ['Eggs', 'Add beaten eggs and salt; scramble on medium until just set.', 3], ['Finish', 'Add cilantro.']],
    tips: ['Take off the heat while still soft.'], mistakes: ['Overcooking: dry.'], vars: ['Paneer bhurji.'], serve: 'Buttered pav.' });

  X('Tamil Nadu', SI, { id: 'puri-masala', name: 'Poori Masala', local: 'பூரி மசாலா', emoji: '🫓', course: 'breakfast', level: 2, prep: 20, cook: 25, serves: 4,
    taste: { savory: 4, spicy: 2, aromatic: 3 }, diet: ['vegan'], methods: ['deep-fry', 'simmer'], tags: ['brunch', 'comfort'],
    desc: 'Puffed puris with the South Indian yellow potato masala of onion, ginger, curry leaves and green chili.',
    story: 'The Sunday breakfast in Tamil Nadu and Karnataka hotels.',
    equip: ['Kadai', 'Pan'],
    ing: [[250, 'g', 'whole wheat flour (atta)'], [1, 'tbsp', 'semolina (rava)'], [130, 'ml', 'water'], [0.5, 'tsp', 'salt'], [700, 'ml', 'oil', 'for frying'], '#Masala', [1, 'tbsp', 'oil'], [1, 'tsp', 'mustard seeds'], [1, 'tsp', 'chana dal'], [1, 'sprig', 'curry leaves'], [2, '', 'onions', 'sliced'], [1, 'tbsp', 'ginger'], [2, '', 'green chilies'], [0.5, 'tsp', 'ground turmeric'], [3, '', 'potatoes', 'boiled, crumbled'], [300, 'ml', 'water'], [1, 'tbsp', 'besan (gram flour)', 'in water'], [0.75, 'tsp', 'salt']],
    steps: [['Masala', 'Temper mustard, chana dal and curry leaves; soften onions, ginger and chilies; add turmeric, potatoes, water, salt and besan slurry; simmer 5 minutes.', 15], ['Puri', 'Knead a stiff dough; roll small rounds and [[deep-fry]] until puffed.', 15]],
    tips: ['Stiff dough puffs and stays crisp.'], mistakes: ['Soft dough: oily puris.'], vars: ['North Indian aloo puri.'], serve: 'Hot.' });

  X('Delhi', H, { id: 'oats-chilla', name: 'Oats Chilla', local: 'ओट्स चीला', emoji: '🥞', course: 'breakfast', level: 1, prep: 10, cook: 15, serves: 2,
    taste: { savory: 4, herby: 3 }, diet: ['vegetarian'], methods: ['saute'], tags: ['healthy', 'quick'],
    desc: 'Savoury pancakes of ground oats, besan and yogurt with onion, tomato and coriander.',
    story: 'A modern, healthy twist on besan chilla popular in Indian homes.',
    equip: ['Tawa', 'Blender'],
    ing: [[80, 'g', 'rolled oats', 'ground'], [40, 'g', 'besan (gram flour)'], [3, 'tbsp', 'yogurt'], [150, 'ml', 'water'], [1, '', 'onion', 'finely chopped'], [1, '', 'tomato', 'finely chopped'], [1, '', 'green chili'], [2, 'tbsp', 'cilantro'], [0.5, 'tsp', 'salt'], [0.25, 'tsp', 'ajwain'], [1, 'tbsp', 'oil']],
    steps: [['Batter', 'Mix everything to a thick pouring batter; rest 5 minutes.', 5], ['Cook', 'Spread on a hot oiled tawa; cook both sides until golden.', 10]],
    tips: ['Let oats soak a few minutes.'], mistakes: ['Thick batter: raw middle.'], vars: ['Paneer-stuffed oats chilla.'], serve: 'Green chutney.' });
})();
