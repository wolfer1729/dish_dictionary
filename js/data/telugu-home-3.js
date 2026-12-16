/* Telugu home cooking 3: garelu (Telugu vadas).
   Each dish has detailed steps, Telugu text (te) and an oil-free method (nooil / te.nooil).
   Also makes the older vadas findable as garelu and gives them oil-free methods.
   Original recipes written for Dish Dictionary. */
'use strict';
(function () {
  const T = (area, d) => DD.add(Object.assign({ country: 'India', flag: '🇮🇳', region: 'South Asia', area, styles: ['south-indian', 'home-style'] }, d));
  const AP = 'Andhra Pradesh', TG = 'Telangana';
  const FRY = [1, 'l', 'oil', 'for frying'];

  // Urad dal garelu: grinding, shaping and frying are the same for every kind.
  const GRIND_EN = 'Drain the soaked urad dal in a sieve for 10 minutes. Grind it with only 3 to 4 tbsp ice-cold water, a spoon at a time, scraping down often, for 6 to 8 minutes until thick, smooth and fluffy. Test: a small blob dropped into water should float. If it sinks, beat it longer.';
  const GRIND_TE = 'నానిన మినప్పప్పును జల్లెడలో 10 నిమిషాలు నీళ్ళు ఒంపండి. 3-4 టేబుల్ స్పూన్ల చల్లని నీళ్ళు మాత్రమే చెంచా చెంచా వేస్తూ, తరచూ గీకుతూ 6-8 నిమిషాలు చిక్కగా, మెత్తగా, పొంగేలా రుబ్బండి. పరీక్ష: చిన్న ముద్ద నీళ్ళలో వేస్తే తేలాలి. మునిగితే ఇంకాసేపు గిలకొట్టండి.';
  const GRIND_TIP = ['Ice-cold water stops the grinder warming the batter, so it stays fluffy.', 'చల్లని నీళ్ళ వల్ల మిక్సీ వేడెక్కదు, పిండి పొంగుగా ఉంటుంది.'];
  const SHAPE_EN = 'Heat the oil in a kadai to about {{170C}}: a drop of batter should rise at once with steady bubbles. Wet your palm, put a lemon-sized ball of batter on it, flatten it a little and poke a hole in the centre with your wet thumb. Slide it gently off your fingers into the oil.';
  const SHAPE_TE = 'బాణలిలో నూనెను సుమారు {{170C}} వరకు వేడి చేయండి: పిండి చుక్క వేస్తే వెంటనే బుడగలతో పైకి రావాలి. అరచేతిని తడి చేసి, నిమ్మకాయంత పిండి ముద్ద పెట్టి కొంచెం వత్తి, తడి బొటనవేలితో మధ్యలో చిల్లు చేయండి. వేళ్ళ మీదుగా మెల్లగా నూనెలోకి జారవిడవండి.';
  const SHAPE_TIP = ['Shaping on a wet square of banana leaf or plastic sheet is easier: flatten it there and flip it into the oil.', 'తడి అరిటాకు లేదా ప్లాస్టిక్ కవర్ ముక్కపై వత్తి నూనెలోకి తిప్పి వేస్తే తేలికగా ఉంటుంది.'];
  const FRY_EN = '[[deep-fry|Fry]] 4 or 5 at a time on medium for 4 to 5 minutes, turning once, until deep golden and crisp. Lift out with a slotted spoon and drain on paper. Let the oil heat up again between batches.';
  const FRY_TE = 'ఒకసారి 4-5 వేసి మీడియం మంటపై 4-5 నిమిషాలు, ఒకసారి తిప్పుతూ ముదురు బంగారు రంగు వచ్చి కరకరలాడే వరకు [[deep-fry|వేయించండి]]. చిల్లుల గరిటెతో తీసి పేపర్‌పై వేయండి. ప్రతి వాయికి ముందు నూనె మళ్ళీ వేడెక్కనివ్వండి.';

  // Oil-free: paniyaram (appe) pan or air fryer.
  const APPE_EN = 'No frying: heat a non-stick paniyaram (appe) pan on medium with no oil. Fill each cup three-quarters with batter, cover and cook 4 minutes until golden underneath, then turn with a skewer and cook 3 minutes more, uncovered, until crisp. ';
  const APPE_TE = 'నూనెలో వేయించకండి: నాన్-స్టిక్ గుంట పొంగనాల పెనాన్ని నూనె లేకుండా మీడియం మంటపై వేడి చేయండి. ప్రతి గుంటను మూడొంతులు పిండితో నింపి, మూత పెట్టి 4 నిమిషాలు అడుగున బంగారు రంగు వచ్చే వరకు ఉంచి, పుల్లతో తిప్పి మూత లేకుండా మరో 3 నిమిషాలు కరకరలాడే వరకు కాల్చండి. ';
  const AIR_EN = 'Or flatten small discs onto baking paper and air-fry them at 200 °C for 12 to 14 minutes, turning halfway. ';
  const AIR_TE = 'లేదా చిన్న చదునైన వడలుగా బేకింగ్ పేపర్‌పై పెట్టి ఎయిర్ ఫ్రైయర్‌లో 200 °C వద్ద 12-14 నిమిషాలు, మధ్యలో తిప్పుతూ కాల్చండి. ';
  const END_EN = 'They come out round with a thin crisp skin rather than lacy and crunchy, so eat them hot.';
  const END_TE = 'నూనెలో వేయించినంత పొంగవు, కరకరలాడవు; గుండ్రంగా పైన పలుచని పొరతో బాగుంటాయి, వేడిగానే తినండి.';
  // Coarse dal batters (moong, chana, black-eyed peas) work best in the air fryer.
  const COARSE_EN = 'No frying: flatten the vadas a little thinner than usual, set them on baking paper and air-fry at 200 °C for 14 to 16 minutes, turning halfway, until golden and crisp at the edges. Or cook them in a dry non-stick paniyaram (appe) pan, covered, 4 minutes a side. Coarse dal batters hold their shape well and stay crunchy this way.';
  const COARSE_TE = 'నూనెలో వేయించకండి: వడలను మామూలు కంటే కొంచెం పలుచగా వత్తి, బేకింగ్ పేపర్‌పై పెట్టి ఎయిర్ ఫ్రైయర్‌లో 200 °C వద్ద 14-16 నిమిషాలు, మధ్యలో తిప్పుతూ అంచులు బంగారు రంగులో కరకరలాడే వరకు కాల్చండి. లేదా నూనె లేని నాన్-స్టిక్ గుంట పొంగనాల పెనంలో మూత పెట్టి ఒక్కో వైపు 4 నిమిషాలు కాల్చండి. గరుకుగా రుబ్బిన పప్పు పిండి ఇలా కూడా ఆకారం నిలుపుకుని కరకరలాడుతుంది.';

  /* ---------------- Urad dal garelu ---------------- */
  T(AP, { id: 'minapa-garelu', name: 'Minapa Garelu (Andhra Urad Dal Vadas)', local: 'మినప గారెలు', aka: ['garelu', 'minapa vadalu', 'urad vada'], emoji: '🍩', course: 'snack', level: 2, prep: 20, cook: 25, rest: 240, serves: 4,
    taste: { savory: 4, aromatic: 3, spicy: 2 }, diet: ['vegan', 'gluten-free', 'high-protein'], methods: ['deep-fry'], tags: ['festive', 'rainy-day', 'brunch'],
    desc: 'The festival vada of Telugu homes: urad dal ground light and fluffy with green chili, ginger and cumin, shaped with a hole and fried crisp outside, soft inside.',
    story: '“Pandaga ante garelu”: a festival means garelu. Telugu homes fry them for Sankranti, Ugadi, Dasara and weddings and serve them with allam pachadi. For a pooja the onion is left out, as here. Tamil Nadu’s medu vada belongs to the same family.',
    equip: ['Wet grinder or mixer', 'Kadai', 'Slotted spoon'],
    ing: [[250, 'g', 'urad dal (split, skinless)', 'soaked 4 hours'], [3, '', 'green chilies', 'finely chopped'], [1, 'tbsp', 'ginger', 'finely chopped'], [1, 'tsp', 'cumin seeds'], [1, 'sprig', 'curry leaves', 'chopped'], [1, 'tbsp', 'rice flour'], [1, 'tsp', 'salt'], FRY],
    steps: [['Grind light and fluffy', GRIND_EN, null, GRIND_TIP[0]],
      ['Season and beat', 'Add the green chilies, ginger, cumin, curry leaves, rice flour and salt. Beat the batter with your hand in one direction for 2 minutes to trap air. Add the salt only now: salt during grinding makes the batter runny.'],
      ['Shape with a hole', SHAPE_EN, null, SHAPE_TIP[0]],
      ['Fry', FRY_EN, 15],
      ['Serve', 'Serve hot with allam pachadi, coconut chutney or a bowl of sambar. Garelu stay crisp for about an hour.']],
    tips: ['If the batter turns too soft to shape, chill it for 15 minutes or beat in 1 more tbsp rice flour.', 'Keep a bowl of water beside you and wet your hand before every vada.'],
    mistakes: ['Too much water while grinding: flat, oily vadas that will not hold a hole.', 'Oil too hot: brown outside, raw inside.', 'Oil too cool: the vadas spread and soak up oil.'],
    vars: ['Ullipaya garelu: stir in 2 chopped onions.', 'Perugu garelu: soak in seasoned yogurt.', 'Pakam garelu: dip in jaggery syrup.', 'Sambar garelu: soak in hot sambar for 10 minutes.'],
    serve: 'Allam pachadi, coconut chutney or sambar.',
    nooil: APPE_EN + END_EN,
    te: { name: 'మినప గారెలు', desc: 'పండుగ రోజు తెలుగు ఇళ్ళలో చేసే గారెలు: మినప్పప్పును పచ్చిమిర్చి, అల్లం, జీలకర్రతో పొంగేలా రుబ్బి, మధ్యలో చిల్లుతో వత్తి, బయట కరకరలాడుతూ లోపల మెత్తగా వేయించిన వడలు.',
      steps: [['తేలికగా, పొంగేలా రుబ్బండి', GRIND_TE, GRIND_TIP[1]],
        ['మసాలా కలిపి గిలకొట్టండి', 'పచ్చిమిర్చి, అల్లం, జీలకర్ర, కరివేపాకు, బియ్యప్పిండి, ఉప్పు వేయండి. గాలి చేరేలా చేతితో ఒకే దిశలో 2 నిమిషాలు గిలకొట్టండి. ఉప్పు ఇప్పుడే వేయండి: రుబ్బేటప్పుడు వేస్తే పిండి పలచబడుతుంది.'],
        ['చిల్లుతో వత్తండి', SHAPE_TE, SHAPE_TIP[1]],
        ['వేయించండి', FRY_TE],
        ['వడ్డించండి', 'అల్లం పచ్చడి, కొబ్బరి చట్నీ లేదా సాంబారుతో వేడిగా వడ్డించండి. గారెలు సుమారు గంట సేపు కరకరలాడుతూ ఉంటాయి.']],
      nooil: APPE_TE + END_TE } });

  T(AP, { id: 'ullipaya-garelu', name: 'Ullipaya Garelu (Onion Urad Vadas)', local: 'ఉల్లిపాయ గారెలు', aka: ['onion vada', 'ulli garelu'], emoji: '🧅', course: 'snack', level: 2, prep: 20, cook: 25, rest: 240, serves: 4,
    taste: { savory: 4, spicy: 3, sweet: 1, herby: 2 }, diet: ['vegan', 'gluten-free', 'high-protein'], methods: ['deep-fry'], tags: ['rainy-day', 'party'],
    desc: 'Urad dal garelu packed with finely chopped onion, green chili, pepper and coriander. The onions turn sweet and make the edges extra crunchy.',
    story: 'The everyday garelu: on a rainy evening a Telugu home grinds a little urad dal and stirs in a heap of onions. Onion garelu are never made for a pooja, which is why festival garelu are plain.',
    equip: ['Wet grinder or mixer', 'Kadai', 'Slotted spoon'],
    ing: [[250, 'g', 'urad dal (split, skinless)', 'soaked 4 hours'], [2, '', 'onions', 'very finely chopped'], [3, '', 'green chilies', 'finely chopped'], [1, 'tbsp', 'ginger', 'finely chopped'], [1, 'sprig', 'curry leaves', 'chopped'], [3, 'tbsp', 'cilantro', 'chopped'], [1, 'tsp', 'cumin seeds'], [0.5, 'tsp', 'black peppercorns', 'crushed'], [2, 'tbsp', 'rice flour'], [1, 'tsp', 'salt'], FRY],
    steps: [['Grind light and fluffy', GRIND_EN, null, GRIND_TIP[0]],
      ['Add the onions just before frying', 'Squeeze the chopped onions lightly in your fist to remove extra juice. Stir them into the batter with the chilies, ginger, curry leaves, coriander, cumin, pepper, rice flour and salt. Mix only when the oil is nearly hot: salted onions let out water and thin the batter if it sits.', null, 'The rice flour soaks up the onion juice and adds crunch.'],
      ['Shape a little thinner', 'Heat the oil to about {{170C}}. Wet your palm, flatten a lemon-sized ball into a disc slightly thinner than plain garelu, poke a hole in the centre and slide it into the oil. Thinner discs cook the onion through.'],
      ['Fry', '[[deep-fry|Fry]] 4 at a time on medium for 5 to 6 minutes, turning once, until deep golden and the onion bits at the edges are crisp. Drain on paper.', 15],
      ['Serve', 'Serve hot with tomato pachadi, peanut chutney or just a cup of tea.']],
    tips: ['Chop the onion really fine; big pieces make the garelu break in the oil.'],
    mistakes: ['Mixing the onion in early: the batter goes watery and the garelu go flat.'],
    vars: ['Add 2 tbsp shredded cabbage or grated carrot.', 'Shape small balls for bonda-style garelu.'],
    serve: 'Tomato pachadi, peanut chutney or tea.',
    nooil: APPE_EN + 'Chop the onion extra fine so it cooks through in the pan. ' + END_EN,
    te: { name: 'ఉల్లిపాయ గారెలు', desc: 'సన్నగా తరిగిన ఉల్లిపాయ, పచ్చిమిర్చి, మిరియాలు, కొత్తిమీర నిండిన మినప గారెలు. ఉల్లిపాయ తియ్యగా మారి అంచులు ఇంకా కరకరలాడతాయి.',
      steps: [['తేలికగా, పొంగేలా రుబ్బండి', GRIND_TE, GRIND_TIP[1]],
        ['వేయించే ముందే ఉల్లిపాయ కలపండి', 'తరిగిన ఉల్లిపాయలను పిడికిలిలో కొంచెం పిండి అదనపు రసం తీసేయండి. పిండిలో ఉల్లిపాయ, మిర్చి, అల్లం, కరివేపాకు, కొత్తిమీర, జీలకర్ర, మిరియాలు, బియ్యప్పిండి, ఉప్పు కలపండి. నూనె దాదాపు వేడెక్కాకే కలపండి: ఉప్పు తగిలిన ఉల్లిపాయ నీరు వదిలి పిండి పలచబడుతుంది.', 'బియ్యప్పిండి ఉల్లిపాయ రసాన్ని పీల్చుకుని కరకరలాడేలా చేస్తుంది.'],
        ['కొంచెం పలుచగా వత్తండి', 'నూనెను సుమారు {{170C}} వరకు వేడి చేయండి. అరచేతిని తడి చేసి నిమ్మకాయంత ముద్దను మామూలు గారెల కంటే కొంచెం పలుచగా వత్తి, మధ్యలో చిల్లు చేసి నూనెలోకి జారవిడవండి. పలుచగా ఉంటే ఉల్లిపాయ బాగా ఉడుకుతుంది.'],
        ['వేయించండి', 'ఒకసారి 4 వేసి మీడియం మంటపై 5-6 నిమిషాలు, ఒకసారి తిప్పుతూ ముదురు బంగారు రంగు వచ్చి అంచుల్లో ఉల్లిపాయ కరకరలాడే వరకు [[deep-fry|వేయించండి]]. పేపర్‌పై తీయండి.'],
        ['వడ్డించండి', 'టమాటా పచ్చడి, పల్లీ చట్నీ లేదా ఒక కప్పు టీతో వేడిగా వడ్డించండి.']],
      nooil: APPE_TE + 'ఉల్లిపాయను చాలా సన్నగా తరగండి, పెనంలో బాగా ఉడుకుతుంది. ' + END_TE } });

  T(AP, { id: 'thotakura-garelu', name: 'Thotakura Garelu (Amaranth Urad Vadas)', local: 'తోటకూర గారెలు', aka: ['amaranth vada'], emoji: '🌿', course: 'snack', level: 2, prep: 25, cook: 25, rest: 240, serves: 4,
    taste: { savory: 4, herby: 3, spicy: 2 }, diet: ['vegan', 'gluten-free', 'high-protein'], methods: ['deep-fry'], tags: ['rainy-day', 'healthy'],
    desc: 'Fluffy urad dal garelu flecked with chopped amaranth leaves; the greens keep them soft inside while the outside stays crisp.',
    story: 'Thotakura grows in every Telugu backyard. Folding a handful into the garelu batter stretches it and sneaks greens into a festival snack.',
    equip: ['Wet grinder or mixer', 'Kadai', 'Slotted spoon'],
    ing: [[200, 'g', 'urad dal (split, skinless)', 'soaked 4 hours'], [150, 'g', 'amaranth leaves (thotakura)', 'washed, dried, finely chopped'], [1, '', 'onion', 'finely chopped'], [2, '', 'green chilies', 'finely chopped'], [1, 'tbsp', 'ginger', 'finely chopped'], [1, 'tsp', 'cumin seeds'], [2, 'tbsp', 'rice flour'], [0.75, 'tsp', 'salt'], FRY],
    steps: [['Grind light and fluffy', GRIND_EN, null, GRIND_TIP[0]],
      ['Dry the greens', 'The leaves must be dry: after washing, spread them on a cloth for 15 minutes, then chop finely with the tender stems. Wet greens make the batter runny.'],
      ['Fold in just before frying', 'Heat the oil to about {{170C}}. Stir the amaranth, onion, chilies, ginger, cumin, rice flour and salt into the batter. The batter should still hold its shape on a spoon.', null, 'Too soft? Add another spoon of rice flour.'],
      ['Shape and fry', 'With a wet hand, flatten lemon-sized balls, poke a hole and slide them into the oil. [[deep-fry|Fry]] 4 at a time on medium for 5 minutes, turning once, until deep golden and crisp. Drain on paper.', 15],
      ['Serve', 'Serve hot with coconut chutney or allam pachadi.']],
    tips: ['Spinach, dill or fenugreek leaves work the same way.'],
    mistakes: ['Adding the greens to the batter early: the salt draws out water and the garelu spread.'],
    vars: ['Palakura garelu with chana dal for a crunchier vada.'], serve: 'Coconut chutney or allam pachadi.',
    nooil: APPE_EN + END_EN,
    te: { name: 'తోటకూర గారెలు', desc: 'సన్నగా తరిగిన తోటకూర కలిపిన పొంగైన మినప గారెలు; ఆకుకూర వల్ల లోపల మెత్తగా, బయట కరకరలాడుతూ ఉంటాయి.',
      steps: [['తేలికగా, పొంగేలా రుబ్బండి', GRIND_TE, GRIND_TIP[1]],
        ['ఆకుకూర ఆరబెట్టండి', 'ఆకులు పొడిగా ఉండాలి: కడిగాక 15 నిమిషాలు బట్టపై ఆరబెట్టి, లేత కాడలతో సహా సన్నగా తరగండి. తడి ఆకుకూర వల్ల పిండి పలచబడుతుంది.'],
        ['వేయించే ముందే కలపండి', 'నూనెను సుమారు {{170C}} వరకు వేడి చేయండి. పిండిలో తోటకూర, ఉల్లిపాయ, మిర్చి, అల్లం, జీలకర్ర, బియ్యప్పిండి, ఉప్పు కలపండి. పిండి గరిటెపై ఆకారం నిలుపుకోవాలి.', 'మరీ మెత్తగా ఉంటే ఇంకో చెంచా బియ్యప్పిండి కలపండి.'],
        ['వత్తి వేయించండి', 'తడి చేతితో నిమ్మకాయంత ముద్దలను వత్తి, చిల్లు చేసి నూనెలో వేయండి. ఒకసారి 4 వేసి మీడియం మంటపై 5 నిమిషాలు, ఒకసారి తిప్పుతూ ముదురు బంగారు రంగు వరకు [[deep-fry|వేయించండి]]. పేపర్‌పై తీయండి.'],
        ['వడ్డించండి', 'కొబ్బరి చట్నీ లేదా అల్లం పచ్చడితో వేడిగా వడ్డించండి.']],
      nooil: APPE_TE + END_TE } });

  T(AP, { id: 'cabbage-garelu', name: 'Cabbage Garelu (Crispy Cabbage Urad Vadas)', local: 'క్యాబేజీ గారెలు', aka: ['cabbage vada'], emoji: '🥬', course: 'snack', level: 2, prep: 25, cook: 25, rest: 240, serves: 4,
    taste: { savory: 4, spicy: 3, sweet: 1 }, diet: ['vegan', 'gluten-free', 'high-protein'], methods: ['deep-fry'], tags: ['rainy-day', 'kids', 'budget'],
    desc: 'Lacy, crisp garelu with lots of finely shredded cabbage in an urad dal batter, with a few whole chana dal for crunch.',
    story: 'A tiffin-centre trick from Andhra: cabbage is cheap all year, stretches the batter and fries up crisper than plain garelu.',
    equip: ['Wet grinder or mixer', 'Kadai', 'Slotted spoon'],
    ing: [[200, 'g', 'urad dal (split, skinless)', 'soaked 4 hours'], [2, 'tbsp', 'chana dal', 'soaked with the urad dal'], [200, 'g', 'cabbage', 'very finely shredded'], [1, '', 'onion', 'finely chopped'], [3, '', 'green chilies', 'finely chopped'], [1, 'tbsp', 'ginger', 'finely chopped'], [1, 'sprig', 'curry leaves', 'chopped'], [2, 'tbsp', 'cilantro', 'chopped'], [1, 'tsp', 'cumin seeds'], [2, 'tbsp', 'rice flour'], [1, 'tsp', 'salt'], FRY],
    steps: [['Grind light and fluffy', 'Pick out the chana dal and keep it aside. ' + GRIND_EN, null, GRIND_TIP[0]],
      ['Squeeze the cabbage', 'Toss the cabbage with a pinch of the salt, leave it 5 minutes, then squeeze out the water with both hands. Dry cabbage keeps the batter thick.', 5],
      ['Mix', 'Heat the oil to about {{170C}}. Mix the cabbage, whole chana dal, onion, chilies, ginger, curry leaves, coriander, cumin, rice flour and the rest of the salt into the batter.'],
      ['Shape and fry', 'With a wet hand, flatten lemon-sized balls into thin discs, poke a hole and slide them into the oil. [[deep-fry|Fry]] 4 at a time on medium for 5 to 6 minutes, turning once, until deep golden with crisp, frilly edges. Drain on paper.', 15],
      ['Serve', 'Serve hot with tomato ketchup for children, or peanut chutney.']],
    tips: ['Shred the cabbage as thin as you can; a grater works too.'],
    mistakes: ['Skipping the squeeze: the cabbage water thins the batter.'],
    vars: ['Use half cabbage, half grated carrot.'], serve: 'Peanut chutney or ketchup.',
    nooil: APPE_EN + END_EN,
    te: { name: 'క్యాబేజీ గారెలు', desc: 'సన్నగా తరిగిన క్యాబేజీ ఎక్కువగా వేసి, కరకరలాడేలా కొంచెం శనగపప్పు కలిపిన మినప గారెలు.',
      steps: [['తేలికగా, పొంగేలా రుబ్బండి', 'శనగపప్పును వేరు చేసి పక్కన పెట్టండి. ' + GRIND_TE, GRIND_TIP[1]],
        ['క్యాబేజీ పిండండి', 'క్యాబేజీకి చిటికెడు ఉప్పు పట్టించి 5 నిమిషాలు ఉంచి, రెండు చేతులతో నీరు పిండేయండి. పొడి క్యాబేజీతో పిండి చిక్కగా ఉంటుంది.'],
        ['కలపండి', 'నూనెను సుమారు {{170C}} వరకు వేడి చేయండి. పిండిలో క్యాబేజీ, శనగపప్పు, ఉల్లిపాయ, మిర్చి, అల్లం, కరివేపాకు, కొత్తిమీర, జీలకర్ర, బియ్యప్పిండి, మిగతా ఉప్పు కలపండి.'],
        ['వత్తి వేయించండి', 'తడి చేతితో నిమ్మకాయంత ముద్దలను పలుచగా వత్తి, చిల్లు చేసి నూనెలో వేయండి. ఒకసారి 4 వేసి మీడియం మంటపై 5-6 నిమిషాలు, ఒకసారి తిప్పుతూ అంచులు కరకరలాడే వరకు [[deep-fry|వేయించండి]]. పేపర్‌పై తీయండి.'],
        ['వడ్డించండి', 'పిల్లలకు టమాటా సాస్‌తో, లేదా పల్లీ చట్నీతో వేడిగా వడ్డించండి.']],
      nooil: APPE_TE + END_TE } });

  /* ---------------- Coarse dal garelu ---------------- */
  T(AP, { id: 'pesara-garelu', name: 'Pesara Garelu (Green Moong Vadas)', local: 'పెసర గారెలు', aka: ['moong dal vada', 'pesala garelu'], emoji: '🟢', course: 'snack', level: 1, prep: 15, cook: 20, rest: 360, serves: 4,
    taste: { savory: 4, spicy: 3, herby: 3 }, diet: ['vegan', 'gluten-free', 'high-protein'], methods: ['deep-fry'], tags: ['rainy-day', 'healthy'],
    desc: 'Crunchy, coarse vadas of whole green moong with ginger, chili, onion and coriander; lighter than urad garelu and easy on the stomach.',
    story: 'Made from the same soaked green moong as pesarattu, so on pesarattu days the extra batter often becomes a plate of garelu for the evening.',
    equip: ['Mixer', 'Kadai', 'Slotted spoon'],
    ing: [[250, 'g', 'whole green moong', 'soaked 6 hours'], [3, '', 'green chilies'], [1, 'tbsp', 'ginger'], [1, 'tsp', 'cumin seeds'], [1, '', 'onion', 'finely chopped'], [1, 'sprig', 'curry leaves', 'chopped'], [3, 'tbsp', 'cilantro', 'chopped'], [2, 'tbsp', 'rice flour'], [0.75, 'tsp', 'salt'], FRY],
    steps: [['Drain well', 'Drain the soaked moong and leave it in a sieve for 10 minutes. Any water in the mix makes vadas that drink oil.'],
      ['Grind coarse, without water', 'Keep 2 tbsp of the moong aside. Grind the rest with the green chilies, ginger and cumin in short pulses, without water, scraping down often, to a thick, coarse paste.', null, 'A coarse grind gives crunch; a smooth paste gives dense vadas.'],
      ['Mix', 'Stir in the whole moong, onion, curry leaves, coriander, rice flour and salt. Squeeze a little in your fist: it should hold together.'],
      ['Shape and fry', 'Heat the oil to about {{165C}}. With wet palms, flatten small lemon-sized balls into 1 cm thick discs (no hole needed) and slide them in. [[deep-fry|Fry]] on medium for 5 to 6 minutes, turning, until deep golden and crisp right through. Drain on paper.', 15],
      ['Serve', 'Serve hot with allam pachadi or coconut chutney.']],
    tips: ['Split moong with skin works too; soak it 3 hours.'], mistakes: ['Frying on high: the centre stays raw.'],
    vars: ['Add a handful of chopped dill or spinach.'], serve: 'Allam pachadi or coconut chutney.',
    nooil: COARSE_EN,
    te: { name: 'పెసర గారెలు', desc: 'నానబెట్టిన పెసలతో అల్లం, మిర్చి, ఉల్లిపాయ, కొత్తిమీర కలిపి గరుకుగా రుబ్బి చేసే కరకరలాడే గారెలు; మినప గారెల కంటే తేలికగా ఉంటాయి.',
      steps: [['నీళ్ళు బాగా ఒంపండి', 'నానిన పెసలను జల్లెడలో 10 నిమిషాలు నీళ్ళు ఒంపండి. మిశ్రమంలో నీరుంటే వడలు నూనె పీల్చుకుంటాయి.'],
        ['నీళ్ళు లేకుండా గరుకుగా రుబ్బండి', '2 టేబుల్ స్పూన్ల పెసలు పక్కన పెట్టండి. మిగతావాటిని పచ్చిమిర్చి, అల్లం, జీలకర్రతో నీళ్ళు లేకుండా, తరచూ గీకుతూ, ఆపి ఆపి చిక్కగా, గరుకుగా రుబ్బండి.', 'గరుకుగా రుబ్బితే కరకరలాడతాయి; మెత్తగా రుబ్బితే గట్టిగా అవుతాయి.'],
        ['కలపండి', 'పక్కన పెట్టిన పెసలు, ఉల్లిపాయ, కరివేపాకు, కొత్తిమీర, బియ్యప్పిండి, ఉప్పు కలపండి. కొంచెం పిడికిలిలో పిండితే ముద్దగా నిలవాలి.'],
        ['వత్తి వేయించండి', 'నూనెను సుమారు {{165C}} వరకు వేడి చేయండి. తడి అరచేతులతో చిన్న ముద్దలను 1 సెం.మీ. మందంగా వత్తి (చిల్లు అవసరం లేదు) నూనెలో వేయండి. మీడియం మంటపై 5-6 నిమిషాలు, తిప్పుతూ లోపలి వరకు కరకరలాడే వరకు [[deep-fry|వేయించండి]]. పేపర్‌పై తీయండి.'],
        ['వడ్డించండి', 'అల్లం పచ్చడి లేదా కొబ్బరి చట్నీతో వేడిగా వడ్డించండి.']],
      nooil: COARSE_TE } });

  T(AP, { id: 'palakura-garelu', name: 'Palakura Garelu (Spinach Chana Dal Vadas)', local: 'పాలకూర గారెలు', aka: ['spinach vada', 'palak vada'], emoji: '🍃', course: 'snack', level: 1, prep: 20, cook: 20, rest: 120, serves: 4,
    taste: { savory: 4, spicy: 3, herby: 3 }, diet: ['vegan', 'gluten-free', 'high-protein'], methods: ['deep-fry'], tags: ['rainy-day', 'kids', 'healthy'],
    desc: 'Crunchy chana dal vadas full of fresh spinach, onion and green chili: an easy way to get greens into children.',
    story: 'Telugu mothers stir whatever greens are at hand into senaga garelu: palakura, menthi kura or thotakura. Spinach keeps them green and soft inside.',
    equip: ['Mixer', 'Kadai', 'Slotted spoon'],
    ing: [[200, 'g', 'chana dal', 'soaked 2 hours'], [150, 'g', 'spinach', 'washed, dried, finely chopped'], [1, '', 'onion', 'finely chopped'], [3, '', 'green chilies'], [1, 'tbsp', 'ginger'], [1, 'tsp', 'fennel seeds'], [1, 'tbsp', 'rice flour'], [0.75, 'tsp', 'salt'], FRY],
    steps: [['Drain and dry', 'Drain the chana dal in a sieve for 10 minutes. Wash the spinach, spread it on a cloth to dry, then chop it finely.'],
      ['Grind coarse, without water', 'Keep 2 tbsp of the dal aside. Grind the rest with the green chilies, ginger and fennel in short pulses, without water, to a thick, coarse paste.'],
      ['Add the spinach just before frying', 'Heat the oil to about {{165C}}. Mix the ground dal with the whole dal, spinach, onion, rice flour and salt. Spinach lets out water once salted, so mix it right before frying.', null, 'If the mix feels wet, add another spoon of rice flour.'],
      ['Shape and fry', 'With wet palms, flatten lemon-sized portions into 1 cm discs and slide them in. [[deep-fry|Fry]] on medium for 5 to 6 minutes, turning, until deep golden and crisp. Drain on paper.', 15],
      ['Serve', 'Serve hot with coconut chutney and tea.']],
    tips: ['Fenugreek (menthi) or dill leaves can replace half the spinach.'], mistakes: ['Wet spinach: the vadas fall apart in the oil.'],
    vars: ['Plain senaga garelu (masala vada) without greens.'], serve: 'Coconut chutney and tea.',
    nooil: COARSE_EN,
    te: { name: 'పాలకూర గారెలు', desc: 'తాజా పాలకూర, ఉల్లిపాయ, పచ్చిమిర్చి నిండిన కరకరలాడే శనగపప్పు గారెలు: పిల్లలకు ఆకుకూర తినిపించే సులువైన మార్గం.',
      steps: [['నీళ్ళు ఒంపి ఆరబెట్టండి', 'నానిన శనగపప్పును జల్లెడలో 10 నిమిషాలు నీళ్ళు ఒంపండి. పాలకూర కడిగి బట్టపై ఆరబెట్టి సన్నగా తరగండి.'],
        ['నీళ్ళు లేకుండా గరుకుగా రుబ్బండి', '2 టేబుల్ స్పూన్ల పప్పు పక్కన పెట్టండి. మిగతాది పచ్చిమిర్చి, అల్లం, సోంపుతో నీళ్ళు లేకుండా ఆపి ఆపి చిక్కగా, గరుకుగా రుబ్బండి.'],
        ['వేయించే ముందే పాలకూర కలపండి', 'నూనెను సుమారు {{165C}} వరకు వేడి చేయండి. రుబ్బిన పప్పులో పక్కన పెట్టిన పప్పు, పాలకూర, ఉల్లిపాయ, బియ్యప్పిండి, ఉప్పు కలపండి. ఉప్పు తగిలితే పాలకూర నీరు వదులుతుంది, అందుకే వేయించే ముందే కలపండి.', 'మిశ్రమం తడిగా అనిపిస్తే ఇంకో చెంచా బియ్యప్పిండి కలపండి.'],
        ['వత్తి వేయించండి', 'తడి అరచేతులతో నిమ్మకాయంత ముద్దలను 1 సెం.మీ. మందంగా వత్తి నూనెలో వేయండి. మీడియం మంటపై 5-6 నిమిషాలు, తిప్పుతూ ముదురు బంగారు రంగు వరకు [[deep-fry|వేయించండి]]. పేపర్‌పై తీయండి.'],
        ['వడ్డించండి', 'కొబ్బరి చట్నీ, టీతో వేడిగా వడ్డించండి.']],
      nooil: COARSE_TE } });

  /* ---------------- Instant garelu (no soaking) ---------------- */
  T(AP, { id: 'sorakaya-garelu', name: 'Sorakaya Garelu (Instant Bottle Gourd Vadas)', local: 'సొరకాయ గారెలు', aka: ['bottle gourd vada', 'anapakaya garelu'], emoji: '🥒', course: 'snack', level: 1, prep: 15, cook: 20, rest: 10, serves: 4,
    taste: { savory: 4, spicy: 2, sweet: 1 }, diet: ['vegan'], methods: ['deep-fry'], tags: ['quick', 'rainy-day', 'budget'],
    desc: 'Instant garelu with no soaking or grinding: grated bottle gourd bound with rice flour and rava, crisp outside and juicy inside.',
    story: 'When guests arrive and there is no soaked dal, a sorakaya from the garden becomes garelu in half an hour. Its own water is enough to make the dough.',
    equip: ['Grater', 'Bowl', 'Kadai'],
    ing: [[300, 'g', 'bottle gourd (sorakaya)', 'peeled, grated'], [100, 'g', 'rice flour'], [50, 'g', 'fine semolina (rava)'], [2, 'tbsp', 'besan (gram flour)'], [1, '', 'onion', 'finely chopped'], [3, '', 'green chilies', 'finely chopped'], [1, 'tsp', 'ginger', 'grated'], [1, 'tsp', 'cumin seeds'], [1, 'tsp', 'sesame seeds'], [1, 'sprig', 'curry leaves', 'chopped'], [2, 'tbsp', 'cilantro', 'chopped'], [0.75, 'tsp', 'salt'], FRY],
    steps: [['Grate the gourd', 'Peel the bottle gourd, scoop out the seeds if they are large, and grate it. Do not squeeze it: its water binds the dough.'],
      ['Make the dough', 'Mix the gourd with all the other ingredients except the frying oil. Knead lightly into a soft, slightly sticky dough without adding water. Rest 10 minutes so the rava softens.', 10, 'Too wet? Add rice flour a spoon at a time. Too dry? A spoon of water.'],
      ['Shape', 'Heat the oil to about {{170C}}. With wet hands, flatten lemon-sized balls into 1 cm discs and poke a hole in the centre.'],
      ['Fry', '[[deep-fry|Fry]] 4 or 5 at a time on medium for 5 to 6 minutes, turning once, until golden and crisp. Drain on paper.', 15],
      ['Serve', 'Serve hot with tomato pachadi or ketchup.']],
    tips: ['Tender, pale-green gourds are sweetest.'], mistakes: ['Squeezing out the gourd water, then adding plain water: you lose flavour.'],
    vars: ['Grated carrot or cucumber (dosakaya) the same way.'], serve: 'Tomato pachadi or ketchup.',
    nooil: COARSE_EN.replace('Coarse dal batters hold', 'This firm dough holds'),
    te: { name: 'సొరకాయ గారెలు', desc: 'నానబెట్టడం, రుబ్బడం లేని తక్షణ గారెలు: తురిమిన సొరకాయను బియ్యప్పిండి, రవ్వతో కలిపి చేసే, బయట కరకరలాడుతూ లోపల మెత్తని వడలు.',
      steps: [['సొరకాయ తురమండి', 'సొరకాయ తొక్క తీసి, గింజలు పెద్దవైతే తీసేసి తురమండి. నీరు పిండకండి: ఆ నీరే పిండిని కలుపుతుంది.'],
        ['పిండి కలపండి', 'వేయించే నూనె తప్ప మిగతా అన్నీ సొరకాయతో కలపండి. నీళ్ళు పోయకుండా మెత్తని, కొంచెం జిగటగా ఉండే ముద్దగా కలపండి. రవ్వ మెత్తబడేలా 10 నిమిషాలు ఉంచండి.', 'మరీ తడిగా ఉంటే చెంచా చెంచా బియ్యప్పిండి, మరీ పొడిగా ఉంటే చెంచా నీళ్ళు కలపండి.'],
        ['వత్తండి', 'నూనెను సుమారు {{170C}} వరకు వేడి చేయండి. తడి చేతులతో నిమ్మకాయంత ముద్దలను 1 సెం.మీ. మందంగా వత్తి మధ్యలో చిల్లు చేయండి.'],
        ['వేయించండి', 'ఒకసారి 4-5 వేసి మీడియం మంటపై 5-6 నిమిషాలు, ఒకసారి తిప్పుతూ బంగారు రంగు వచ్చి కరకరలాడే వరకు [[deep-fry|వేయించండి]]. పేపర్‌పై తీయండి.'],
        ['వడ్డించండి', 'టమాటా పచ్చడి లేదా సాస్‌తో వేడిగా వడ్డించండి.']],
      nooil: COARSE_TE.replace('గరుకుగా రుబ్బిన పప్పు పిండి ఇలా కూడా', 'ఈ గట్టి ముద్ద ఇలా కూడా') } });

  T(AP, { id: 'atukula-garelu', name: 'Atukula Garelu (Instant Poha Vadas)', local: 'అటుకుల గారెలు', aka: ['poha vada'], emoji: '🍘', course: 'snack', level: 1, prep: 15, cook: 15, rest: 10, serves: 4,
    taste: { savory: 4, sour: 2, spicy: 2 }, diet: ['vegetarian', 'gluten-free'], methods: ['deep-fry'], tags: ['quick', 'kids', 'rainy-day'],
    desc: 'Quick, crisp garelu of soaked poha and sour yogurt with onion and chili, ready in 30 minutes without grinding any dal.',
    story: 'For the days when there is no batter in the fridge: atukulu (flattened rice) are always in a Telugu kitchen.',
    equip: ['Bowl', 'Kadai'],
    ing: [[150, 'g', 'thick poha (flattened rice)'], [100, 'g', 'yogurt', 'sour'], [50, 'g', 'rice flour'], [1, '', 'onion', 'finely chopped'], [2, '', 'green chilies', 'finely chopped'], [1, 'tsp', 'ginger', 'grated'], [1, 'tsp', 'cumin seeds'], [1, 'sprig', 'curry leaves', 'chopped'], [2, 'tbsp', 'cilantro', 'chopped'], [0.75, 'tsp', 'salt'], FRY],
    steps: [['Soften the poha', 'Rinse the poha twice in a sieve and drain well. Mix it with the yogurt and leave 10 minutes until soft enough to mash between your fingers.', 10],
      ['Mash and mix', 'Mash the poha into a dough, then mix in the rice flour, onion, chilies, ginger, cumin, curry leaves, coriander and salt. It should be soft but not sticky.', null, 'Sticky? Add more rice flour. Crumbly? A spoon of yogurt.'],
      ['Shape', 'Heat the oil to about {{170C}}. With wet hands, flatten lemon-sized balls into discs a little under 1 cm thick and poke a hole in the centre.'],
      ['Fry', '[[deep-fry|Fry]] 4 or 5 at a time on medium for 4 to 5 minutes, turning once, until golden and crisp. Drain on paper.', 12],
      ['Serve', 'Serve hot with peanut chutney or tomato pachadi.']],
    tips: ['Thin poha turns mushy; use thick poha.'], mistakes: ['Soaking the poha in water: it turns to paste.'],
    vars: ['Add one mashed boiled potato for softer garelu.'], serve: 'Peanut chutney or tomato pachadi.',
    nooil: APPE_EN + END_EN,
    te: { name: 'అటుకుల గారెలు', desc: 'నానబెట్టిన అటుకులు, పుల్లని పెరుగు, ఉల్లిపాయ, మిర్చితో పప్పు రుబ్బకుండా 30 నిమిషాల్లో చేసే కరకరలాడే గారెలు.',
      steps: [['అటుకులు మెత్తబరచండి', 'అటుకులను జల్లెడలో రెండుసార్లు కడిగి నీళ్ళు బాగా ఒంపండి. పెరుగుతో కలిపి వేళ్ళతో నలిపితే నలిగేంత మెత్తబడే వరకు 10 నిమిషాలు ఉంచండి.'],
        ['నలిపి కలపండి', 'అటుకులను ముద్దగా నలిపి, బియ్యప్పిండి, ఉల్లిపాయ, మిర్చి, అల్లం, జీలకర్ర, కరివేపాకు, కొత్తిమీర, ఉప్పు కలపండి. ముద్ద మెత్తగా ఉండాలి కానీ అంటుకోకూడదు.', 'అంటుకుంటే ఇంకొంచెం బియ్యప్పిండి, పొడిపొడిగా ఉంటే చెంచా పెరుగు కలపండి.'],
        ['వత్తండి', 'నూనెను సుమారు {{170C}} వరకు వేడి చేయండి. తడి చేతులతో నిమ్మకాయంత ముద్దలను 1 సెం.మీ. కంటే కొంచెం పలుచగా వత్తి మధ్యలో చిల్లు చేయండి.'],
        ['వేయించండి', 'ఒకసారి 4-5 వేసి మీడియం మంటపై 4-5 నిమిషాలు, ఒకసారి తిప్పుతూ బంగారు రంగు వచ్చి కరకరలాడే వరకు [[deep-fry|వేయించండి]]. పేపర్‌పై తీయండి.'],
        ['వడ్డించండి', 'పల్లీ చట్నీ లేదా టమాటా పచ్చడితో వేడిగా వడ్డించండి.']],
      nooil: APPE_TE + END_TE } });

  T(AP, { id: 'rava-garelu', name: 'Rava Garelu (Instant Semolina Vadas)', local: 'రవ్వ గారెలు', aka: ['rava vada', 'sooji vada'], emoji: '🟡', course: 'snack', level: 1, prep: 15, cook: 20, rest: 20, serves: 4,
    taste: { savory: 4, sour: 2, spicy: 2 }, diet: ['vegetarian'], methods: ['deep-fry'], tags: ['quick', 'brunch', 'rainy-day'],
    desc: 'Instant garelu of semolina soaked in yogurt: crisp outside, soft and slightly tangy inside, ready in 40 minutes.',
    story: 'The shortcut garelu of busy Telugu homes and student hostels: no soaking, no grinding, and they still have the hole in the middle.',
    equip: ['Bowl', 'Kadai'],
    ing: [[200, 'g', 'fine semolina (rava)'], [250, 'g', 'yogurt', 'slightly sour'], [2, 'tbsp', 'rice flour'], [1, '', 'onion', 'finely chopped'], [2, '', 'green chilies', 'finely chopped'], [1, 'tsp', 'ginger', 'grated'], [1, 'sprig', 'curry leaves', 'chopped'], [2, 'tbsp', 'cilantro', 'chopped'], [1, 'tsp', 'cumin seeds'], [0.75, 'tsp', 'salt'], [0.25, 'tsp', 'baking soda'], FRY],
    steps: [['Soak the rava', 'Mix the semolina, yogurt and salt into a thick, smooth dough and leave it covered for 20 minutes, until the rava swells and the dough firms up.', 20],
      ['Season', 'Add the onion, chilies, ginger, curry leaves, coriander, cumin, rice flour and baking soda and mix for a minute. It should be as thick as medu vada batter and hold its shape in your hand.', null, 'Too stiff? A spoon of water. Too soft? A spoon of rava, then wait 5 minutes.'],
      ['Shape with a hole', 'Heat the oil to about {{170C}}. Wet your palm, flatten a lemon-sized ball, poke a hole in the centre and slide it into the oil.'],
      ['Fry', '[[deep-fry|Fry]] 4 or 5 at a time on medium for 4 to 5 minutes, turning once, until golden and crisp. Drain on paper.', 12],
      ['Serve', 'Serve hot with coconut chutney or sambar.']],
    tips: ['Use fine (bombay) rava; coarse rava stays gritty.'], mistakes: ['Frying before the rava has soaked: hard, gritty garelu.'],
    vars: ['Add grated carrot or chopped cabbage.'], serve: 'Coconut chutney or sambar.',
    nooil: APPE_EN + END_EN,
    te: { name: 'రవ్వ గారెలు', desc: 'పెరుగులో నానబెట్టిన రవ్వతో చేసే తక్షణ గారెలు: బయట కరకరలాడుతూ, లోపల మెత్తగా కొంచెం పుల్లగా, 40 నిమిషాల్లో సిద్ధం.',
      steps: [['రవ్వ నానబెట్టండి', 'రవ్వ, పెరుగు, ఉప్పు కలిపి చిక్కని మెత్తని ముద్దగా చేసి, రవ్వ ఉబ్బి ముద్ద గట్టిపడే వరకు మూత పెట్టి 20 నిమిషాలు ఉంచండి.'],
        ['మసాలా కలపండి', 'ఉల్లిపాయ, మిర్చి, అల్లం, కరివేపాకు, కొత్తిమీర, జీలకర్ర, బియ్యప్పిండి, వంట సోడా వేసి ఒక నిమిషం కలపండి. మినప గారెల పిండంత చిక్కగా, చేతిలో ఆకారం నిలుపుకోవాలి.', 'మరీ గట్టిగా ఉంటే చెంచా నీళ్ళు; మరీ మెత్తగా ఉంటే చెంచా రవ్వ కలిపి 5 నిమిషాలు ఆగండి.'],
        ['చిల్లుతో వత్తండి', 'నూనెను సుమారు {{170C}} వరకు వేడి చేయండి. అరచేతిని తడి చేసి నిమ్మకాయంత ముద్దను వత్తి, మధ్యలో చిల్లు చేసి నూనెలోకి జారవిడవండి.'],
        ['వేయించండి', 'ఒకసారి 4-5 వేసి మీడియం మంటపై 4-5 నిమిషాలు, ఒకసారి తిప్పుతూ బంగారు రంగు వచ్చి కరకరలాడే వరకు [[deep-fry|వేయించండి]]. పేపర్‌పై తీయండి.'],
        ['వడ్డించండి', 'కొబ్బరి చట్నీ లేదా సాంబారుతో వేడిగా వడ్డించండి.']],
      nooil: APPE_TE + END_TE } });

  /* ---------------- Sweet garelu ---------------- */
  T(AP, { id: 'pakam-garelu', name: 'Pakam Garelu (Garelu in Jaggery Syrup)', local: 'పాకం గారెలు', aka: ['bellam garelu', 'sweet vada'], emoji: '🍯', course: 'dessert', level: 2, prep: 20, cook: 35, rest: 240, serves: 6,
    taste: { sweet: 5, aromatic: 3 }, diet: ['vegan', 'gluten-free'], methods: ['deep-fry', 'simmer'], tags: ['festive', 'make-ahead'],
    desc: 'Plain urad dal garelu dropped warm into a jaggery syrup with cardamom and dry ginger, so they soak it up and turn sweet, sticky and soft.',
    story: 'A Sankranti sweet from coastal Andhra: the same garelu fried for the festival, finished in bellam pakam (jaggery syrup). They taste even better the next day.',
    equip: ['Wet grinder or mixer', 'Kadai', 'Wide pan for the syrup'],
    ing: ['# Garelu', [250, 'g', 'urad dal (split, skinless)', 'soaked 4 hours'], [1, 'pinch', 'salt'], FRY,
      '# Jaggery syrup', [300, 'g', 'jaggery', 'grated'], [150, 'ml', 'water'], [0.5, 'tsp', 'cardamom powder'], [0.25, 'tsp', 'dry ginger powder']],
    steps: [['Grind the batter', GRIND_EN + ' Beat in the pinch of salt. No chili or spices go into sweet garelu.', null, GRIND_TIP[0]],
      ['Make the syrup', 'Melt the jaggery in the water on low heat, strain out any grit and return it to the pan. Boil 5 to 6 minutes until slightly sticky: a cooled drop pulled between finger and thumb should make one thin thread. Stir in the cardamom and dry ginger and keep it warm on the lowest heat.', 8, 'Thicker syrup coats the garelu but does not soak in; stop at one thread.'],
      ['Shape and fry', 'Heat the oil to about {{170C}}. Shape slightly smaller garelu than usual on a wet palm, poke a hole and slide them in. [[deep-fry|Fry]] 4 or 5 at a time on medium for 4 to 5 minutes until golden and crisp.', 15],
      ['Soak in the syrup', 'Prick each hot vada twice with a fork and drop it straight into the warm syrup. Leave the garelu 10 minutes, turning once, until they have soaked up the syrup and turned soft. Lift them onto a plate.', 10],
      ['Serve', 'Serve warm or at room temperature with a spoon of the leftover syrup on top. They keep for 2 days at room temperature.']],
    tips: ['Hot garelu into warm syrup: both must be warm for the syrup to soak in.'], mistakes: ['Syrup boiled too thick: it hardens on the garelu instead of soaking in.'],
    vars: ['Add 2 tbsp grated coconut to the syrup.', 'Use sugar instead of jaggery for paler, lighter pakam garelu.'], serve: 'Warm, as a festival sweet.',
    nooil: APPE_EN + 'Prick them and soak them in the warm syrup a little longer, about 15 minutes; with no oil coating they soak up the syrup well.',
    te: { name: 'పాకం గారెలు', desc: 'యాలకులు, శొంఠి వేసిన బెల్లం పాకంలో వేడి మినప గారెలు వేసి, పాకం పీల్చుకుని తియ్యగా, మెత్తగా అయ్యేలా చేసే పండుగ తీపి.',
      steps: [['పిండి రుబ్బండి', GRIND_TE + ' చిటికెడు ఉప్పు కలిపి గిలకొట్టండి. తీపి గారెలకు మిర్చి, మసాలాలు వేయకండి.', GRIND_TIP[1]],
        ['పాకం పట్టండి', 'బెల్లాన్ని నీళ్ళలో సన్న మంటపై కరిగించి, మట్టి లేకుండా వడకట్టి మళ్ళీ బాణలిలో పోయండి. 5-6 నిమిషాలు కొంచెం జిగటగా అయ్యే వరకు మరిగించండి: చల్లారిన చుక్కను బొటనవేలు, చూపుడువేలు మధ్య లాగితే ఒక సన్నని తీగ రావాలి (తీగ పాకం). యాలకుల పొడి, శొంఠి పొడి కలిపి అతి సన్న మంటపై వెచ్చగా ఉంచండి.', 'ముదురు పాకం గారెలపై పూతలా పట్టి లోపలికి ఇంకదు; ఒక తీగ దగ్గరే ఆపండి.'],
        ['వత్తి వేయించండి', 'నూనెను సుమారు {{170C}} వరకు వేడి చేయండి. తడి అరచేతిపై మామూలు కంటే కొంచెం చిన్న గారెలు వత్తి, చిల్లు చేసి నూనెలో వేయండి. ఒకసారి 4-5 వేసి మీడియం మంటపై 4-5 నిమిషాలు బంగారు రంగు వచ్చి కరకరలాడే వరకు [[deep-fry|వేయించండి]].'],
        ['పాకంలో నానబెట్టండి', 'ప్రతి వేడి గారెను ఫోర్క్‌తో రెండుసార్లు గుచ్చి నేరుగా వెచ్చని పాకంలో వేయండి. పాకం పీల్చుకుని మెత్తబడే వరకు, ఒకసారి తిప్పుతూ 10 నిమిషాలు ఉంచి పళ్ళెంలోకి తీయండి.'],
        ['వడ్డించండి', 'మిగిలిన పాకం చెంచా పైన పోసి వెచ్చగా లేదా గది ఉష్ణోగ్రతలో వడ్డించండి. గది ఉష్ణోగ్రతలో 2 రోజులు నిలుస్తాయి.']],
      nooil: APPE_TE + 'ఫోర్క్‌తో గుచ్చి వెచ్చని పాకంలో కొంచెం ఎక్కువసేపు, సుమారు 15 నిమిషాలు నానబెట్టండి; నూనె పూత లేనందున పాకాన్ని బాగా పీల్చుకుంటాయి.' } });

  /* ---------------- Older vadas: findable as garelu, plus oil-free methods ---------------- */
  const PATCH = (id, p) => {
    const d = DD.byId[id];
    if (!d) return;
    if (p.aka) { d.aka = (d.aka || []).concat(p.aka); d.search += ' ' + p.aka.join(' ').toLowerCase(); }
    if (p.te) d.te = Object.assign(d.te || {}, p.te);
    if (p.nooil) { d.nooil = p.nooil; if (d.te) d.te.nooil = p.teNooil; }
    delete d._oil;
  };
  PATCH('perugu-vada', { aka: ['perugu garelu', 'aavadalu', 'dahi vada'],
    nooil: 'Steam the garelu instead of frying: line idli plates with a wet cloth, drop in spoonfuls of batter (no hole needed) and steam 12 minutes until a toothpick comes out clean. Soak them in warm water and then in the yogurt exactly as for fried garelu. For the seasoning, pop the mustard seeds in a dry covered pan and add the curry leaves. Soaked in yogurt, steamed garelu taste almost the same as fried ones.',
    teNooil: 'నూనెలో వేయించకుండా గారెలను ఆవిరిపై ఉడికించండి: ఇడ్లీ పళ్ళాలపై తడి గుడ్డ పరిచి, చెంచాతో పిండి వేసి (చిల్లు అవసరం లేదు) పుల్ల గుచ్చితే అంటుకోకుండా వచ్చే వరకు 12 నిమిషాలు ఉడికించండి. వేయించిన గారెల్లాగే గోరువెచ్చని నీళ్ళలో, తర్వాత పెరుగులో నానబెట్టండి. తాలింపుకు ఆవాలను మూత పెట్టిన పొడి బాణలిలో చిటపటలాడించి కరివేపాకు వేయండి. పెరుగులో నానాక ఆవిరి గారెలు వేయించినవాటిలాగే ఉంటాయి.' });
  PATCH('alasanda-vada', { aka: ['alasanda garelu', 'bobbarla garelu', 'bobbarlu vada'], nooil: COARSE_EN, teNooil: COARSE_TE });
  PATCH('makka-garelu', { aka: ['mokkajonna garelu', 'corn vada'], nooil: COARSE_EN.replace('Coarse dal batters hold', 'The corn batter holds'), teNooil: COARSE_TE.replace('గరుకుగా రుబ్బిన పప్పు పిండి ఇలా కూడా', 'మొక్కజొన్న పిండి ఇలా కూడా') });
  PATCH('medu-vada', { aka: ['minapa garelu'], nooil: APPE_EN + END_EN, teNooil: APPE_TE + END_TE });
  PATCH('punugulu', { nooil: 'Make them in a non-stick paniyaram (appe) pan with no oil: fill each cup three-quarters, cover and cook 3 to 4 minutes until golden underneath, turn with a skewer and cook 2 to 3 minutes more. Paniyaram-pan punugulu are a popular light version in Andhra homes.',
    teNooil: 'నూనె లేని నాన్-స్టిక్ గుంట పొంగనాల పెనంలో చేయండి: ప్రతి గుంటను మూడొంతులు నింపి, మూత పెట్టి 3-4 నిమిషాలు అడుగున బంగారు రంగు వచ్చే వరకు ఉంచి, పుల్లతో తిప్పి మరో 2-3 నిమిషాలు కాల్చండి. ఆంధ్ర ఇళ్ళలో ఇలా పెనంలో చేసే పునుగులు చాలా ఇష్టంగా తింటారు.' });
  PATCH('masala-vada', { aka: ['masala garelu', 'senaga garelu', 'senagapappu garelu', 'ambode'], nooil: COARSE_EN, teNooil: COARSE_TE,
    te: { name: 'శనగపప్పు గారెలు (మసాలా వడ)', desc: 'ఉల్లిపాయ, మిర్చి, అల్లం, కరివేపాకు, సోంపుతో గరుకుగా రుబ్బిన శనగపప్పుతో చేసే కరకరలాడే గారెలు.',
      steps: [['రుబ్బండి', '2 టేబుల్ స్పూన్ల నానిన పప్పు పక్కన పెట్టండి. మిగతాది ఎండుమిర్చి, సోంపుతో నీళ్ళు లేకుండా గరుకుగా రుబ్బండి.', 'నీళ్ళు వద్దు: తడి పిండి నూనె పీల్చుకుంటుంది.'],
        ['కలపండి', 'పక్కన పెట్టిన పప్పు, ఉల్లిపాయ, పచ్చిమిర్చి, అల్లం, కరివేపాకు, కొత్తిమీర, ఉప్పు కలపండి.'],
        ['వత్తి వేయించండి', 'నిమ్మకాయంత ముద్దలను మందపాటి వడలుగా వత్తి, మీడియం మంటపై ముదురు బంగారు రంగు వచ్చి కరకరలాడే వరకు 4-5 నిమిషాలు [[deep-fry|వేయించండి]].']] } });
})();
