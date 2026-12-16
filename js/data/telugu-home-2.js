/* Telugu home cooking 2: vepudu (dry fries) and pulusulu (tamarind stews).
   Each dish has detailed steps, Telugu text (te) and an oil-free method (nooil / te.nooil).
   Original recipes written for Dish Dictionary. */
'use strict';
(function () {
  const T = (area, d) => DD.add(Object.assign({ country: 'India', flag: '🇮🇳', region: 'South Asia', area, styles: ['south-indian', 'home-style'] }, d));
  const AP = 'Andhra Pradesh', TG = 'Telangana';
  const POPU = (oil) => [[oil, 'tbsp', 'oil'], [1, 'tsp', 'mustard seeds'], [1, 'tsp', 'cumin seeds'], [1, 'tsp', 'chana dal'], [1, 'tsp', 'urad dal'], [2, '', 'dried red chilies', 'broken'], [1, 'sprig', 'curry leaves'], [1, 'pinch', 'asafoetida (hing)']];
  const POPU_EN = 'Heat the oil in a kadai on medium. Add the mustard seeds and wait until they pop, then the cumin, chana dal and urad dal; stir until the dals turn golden. Add the red chilies, curry leaves and hing for 10 seconds ([[tadka]]).';
  const POPU_TE = 'బాణలిలో నూనె మీడియం మంటపై వేడి చేయండి. ఆవాలు వేసి చిటపటలాడనివ్వండి, తర్వాత జీలకర్ర, శనగపప్పు, మినప్పప్పు వేసి పప్పులు బంగారు రంగు వచ్చే వరకు కలపండి. ఎండుమిర్చి, కరివేపాకు, ఇంగువ వేసి 10 సెకన్లు వేయించండి ([[tadka|పోపు]]).';
  // Vepudu without oil: steam under a lid, then dry-roast; or air-fry.
  const VNO_EN = 'Oil-free vepudu: put the cut vegetable in a non-stick pan with the turmeric, salt and 3 tbsp water, cover and cook on low until just tender. Uncover, turn the heat to medium and roast, turning every minute, until the water is gone and the pieces brown in spots (or air-fry at 190 °C for 15 to 18 minutes, shaking halfway). Make a dry popu (mustard popped in a hot dry pan under a lid, then the dals, chilies and curry leaves) and toss everything with the karam. ';
  const VNO_TE = 'నూనె లేని వేపుడు: తరిగిన కూరగాయను పసుపు, ఉప్పు, 3 టేబుల్ స్పూన్ల నీళ్ళతో నాన్-స్టిక్ బాణలిలో వేసి, మూత పెట్టి సన్న మంటపై మెత్తబడే వరకు మగ్గించండి. మూత తీసి మీడియం మంటపై ప్రతి నిమిషం తిప్పుతూ నీరు ఇంకి ముక్కలపై ఎర్రని మచ్చలు వచ్చే వరకు వేయించండి (లేదా ఎయిర్ ఫ్రైయర్‌లో 190 °C వద్ద 15-18 నిమిషాలు, మధ్యలో కదుపుతూ). పొడి పోపు పెట్టి (వేడి పొడి బాణలిలో మూత కింద ఆవాలు, తర్వాత పప్పులు, మిర్చి, కరివేపాకు) కారంతో పాటు కలపండి. ';
  // Pulusu base
  const PULUSU_POPU = [[2, 'tbsp', 'oil'], [1, 'tsp', 'mustard seeds'], [0.5, 'tsp', 'cumin seeds'], [0.25, 'tsp', 'fenugreek seeds'], [2, '', 'dried red chilies'], [1, 'sprig', 'curry leaves'], [1, 'pinch', 'asafoetida (hing)']];
  const PPOPU_EN = 'Heat the oil on medium. Add the mustard seeds and wait until they pop, then the cumin, fenugreek (only until golden: dark fenugreek is bitter), red chilies, curry leaves and hing ([[tadka]]).';
  const PPOPU_TE = 'నూనె మీడియం మంటపై వేడి చేయండి. ఆవాలు చిటపటలాడాక జీలకర్ర, మెంతులు (బంగారు రంగు వరకే: నల్లబడితే చేదు), ఎండుమిర్చి, కరివేపాకు, ఇంగువ వేయండి ([[tadka|పోపు]]).';
  const PNO_EN = 'Oil-free pulusu: skip the oil and simply boil the vegetables in the tamarind water with the onion, chilies, spices, jaggery and salt until tender, then thicken with the rice-flour slurry. Make the popu in a hot dry pan (mustard and fenugreek roasted under a lid until the mustard pops, then the chilies and curry leaves) and stir it in. Pulusu is sour and spicy enough that you will hardly notice the missing oil. ';
  const PNO_TE = 'నూనె లేని పులుసు: నూనె వదిలేసి కూరగాయలను చింతపండు నీళ్ళలో ఉల్లిపాయ, మిర్చి, మసాలాలు, బెల్లం, ఉప్పుతో మెత్తబడే వరకు ఉడికించి, బియ్యప్పిండి నీళ్ళతో చిక్కబరచండి. వేడి పొడి బాణలిలో పోపు పెట్టి (ఆవాలు, మెంతులు మూత కింద చిటపటలాడే వరకు, తర్వాత మిర్చి, కరివేపాకు) కలపండి. పులుసు పుల్లగా, కారంగా ఉంటుంది కాబట్టి నూనె లేని లోటు దాదాపు తెలియదు. ';
  const PULUSU_BASE = (veg) => [veg, [1, '', 'onion', 'sliced'], [3, '', 'green chilies', 'slit'], [2, 'tbsp', 'tamarind paste', 'in 500 ml water'], [0.5, 'tsp', 'ground turmeric'], [1.5, 'tsp', 'chili powder'], [1, 'tsp', 'ground coriander'], [1, 'tbsp', 'jaggery'], [1.25, 'tsp', 'salt'], [1, 'tbsp', 'rice flour', 'mixed in 3 tbsp water'], [2, 'tbsp', 'cilantro'], ...PULUSU_POPU];

  /* ---------------- Vepudu (dry fries) ---------------- */
  T(AP, { id: 'bendakaya-vepudu', name: 'Bendakaya Vepudu (Crispy Okra Fry)', local: 'బెండకాయ వేపుడు', emoji: '🟢', course: 'side', level: 1, prep: 15, cook: 20, serves: 4,
    taste: { savory: 4, spicy: 3 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['kids', 'weeknight'],
    desc: 'Thin okra rounds fried slowly until crisp, then tossed with peanuts, garlic and red chili powder.',
    story: 'The fry every Telugu child asks for; eaten mixed into rice with ghee or with pappu.',
    equip: ['Wide heavy kadai'],
    ing: [[500, 'g', 'okra (bendakaya)', 'washed, dried, thin rounds'], ...POPU(4), [3, 'tbsp', 'peanuts'], [4, 'clove', 'garlic', 'crushed'], [0.25, 'tsp', 'ground turmeric'], [1.5, 'tsp', 'chili powder'], [0.5, 'tsp', 'ground cumin'], [0.75, 'tsp', 'salt']],
    steps: [['Dry and slice', 'Dry the washed okra completely with a cloth, then slice into thin (3 to 4 mm) rounds. Thin, dry rounds are the secret of a crisp fry.'],
      ['Popu and peanuts', POPU_EN + ' Add the peanuts and fry until they crackle, about 1 minute.', 2],
      ['Fry the okra slowly', 'Add the okra and turmeric and spread it out. Fry uncovered on medium for 15 to 18 minutes, turning every 2 to 3 minutes, until the slime is gone and the rounds shrink, darken and turn crisp at the edges. Do not cover and do not add salt yet.', 18],
      ['Karam', 'Add the garlic, chili powder, cumin and salt and toss 2 minutes on low until the garlic smells toasty. Serve hot: it softens as it cools.', 2]],
    tips: ['Use the widest pan you have; crowding steams the okra.'], mistakes: ['Salt or a lid early: soggy, slimy fry.'], vars: ['Add a spoon of karam podi or kobbari karam at the end.'], serve: 'Rice with ghee, or with pappu and rasam.',
    nooil: VNO_EN + 'Okra needs no water: skip the steaming and just roast the dry rounds uncovered in the non-stick pan for 20 minutes, stirring often.',
    te: { name: 'బెండకాయ వేపుడు', desc: 'సన్నని బెండకాయ చక్రాలను నెమ్మదిగా కరకరలాడేలా వేయించి, పల్లీలు, వెల్లుల్లి, కారంతో కలిపిన వేపుడు.',
      steps: [['ఆరబెట్టి తరగండి', 'కడిగిన బెండకాయలను బట్టతో పూర్తిగా తుడిచి, 3-4 మి.మీ సన్నని చక్రాలుగా తరగండి. సన్నని, పొడి ముక్కలే కరకరలాడే వేపుడుకు రహస్యం.'],
        ['పోపు, పల్లీలు', POPU_TE + ' పల్లీలు వేసి చిటపటలాడే వరకు సుమారు 1 నిమిషం వేయించండి.'],
        ['బెండకాయ నెమ్మదిగా వేయించండి', 'బెండకాయ ముక్కలు, పసుపు వేసి పరచండి. మూత లేకుండా మీడియం మంటపై ప్రతి 2-3 నిమిషాలకు తిప్పుతూ 15-18 నిమిషాలు, జిగురు పోయి ముక్కలు ముడుచుకుని ముదురు రంగుకు వచ్చి అంచులు కరకరలాడే వరకు వేయించండి. మూత పెట్టకండి, ఇంకా ఉప్పు వేయకండి.'],
        ['కారం', 'వెల్లుల్లి, కారం, జీలకర్ర పొడి, ఉప్పు వేసి సన్న మంటపై వెల్లుల్లి కమ్మని వాసన వచ్చే వరకు 2 నిమిషాలు కలపండి. వేడిగా వడ్డించండి: చల్లారితే మెత్తబడుతుంది.']],
      nooil: VNO_TE + 'బెండకాయకు నీళ్ళు వద్దు: మగ్గించకుండా, పొడి ముక్కలను నాన్-స్టిక్ బాణలిలో మూత లేకుండా తరచూ కలుపుతూ 20 నిమిషాలు వేయించండి.' } });

  T(AP, { id: 'chamagadda-vepudu', name: 'Chamagadda Vepudu (Crispy Taro Fry)', local: 'చామగడ్డ వేపుడు', emoji: '🟤', course: 'side', level: 1, prep: 15, cook: 30, serves: 4,
    taste: { savory: 4, spicy: 3, sour: 1 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['comfort', 'rainy-day'],
    desc: 'Boiled taro rounds pan-fried until golden and crisp outside and creamy inside, with ajwain and red chili.',
    story: 'Many Telugu families rank chamagadda vepudu as the best fry of all, eaten with charu or pappu.',
    equip: ['Pot', 'Wide non-stick or iron pan'],
    ing: [[500, 'g', 'taro root (chamagadda)', 'scrubbed'], ...POPU(4), [0.5, 'tsp', 'ajwain'], [0.25, 'tsp', 'ground turmeric'], [1.5, 'tsp', 'chili powder'], [0.5, 'tsp', 'ground coriander'], [0.75, 'tsp', 'salt'], [0.5, 'tsp', 'lemon juice']],
    steps: [['Boil just tender', 'Boil the taro with skins on for 12 to 15 minutes (or 1 whistle) until a knife slides in with slight resistance. Overcooked taro turns to mush in the pan. Cool, peel (oil your hands) and slice into 1 cm rounds.', 15],
      ['Popu', POPU_EN.replace('for 10 seconds ([[tadka]]).', 'and the ajwain for 10 seconds ([[tadka]]).')],
      ['Fry until crisp', 'Add the taro rounds in a single layer with the turmeric. Fry on medium without stirring for 5 minutes until a golden crust forms, then turn them and fry another 5 to 6 minutes. Move them gently with a flat spatula.', 11],
      ['Karam and lemon', 'Sprinkle the chili powder, coriander and salt and toss 2 minutes until the spices coat the crust. Squeeze the lemon over and serve hot.', 2]],
    tips: ['Leave them alone in the pan: the crust forms only if you do not stir.'], mistakes: ['Overboiling.', 'Crowding the pan.'], vars: ['Coat the boiled rounds in 2 tbsp rice flour for an extra-crisp crust.'], serve: 'Rice with rasam or pappu charu.',
    nooil: 'Boil the taro as above, then roast the rounds on a non-stick pan or tawa on medium, without oil, 6 minutes a side until a dry golden crust forms (or air-fry at 200 °C for 15 minutes). Toss with a dry popu, ajwain, the spices and lemon. Taro is creamy enough to be good without oil.',
    te: { name: 'చామగడ్డ వేపుడు', desc: 'ఉడికించిన చామగడ్డ చక్రాలను బయట బంగారు రంగులో కరకరలాడేలా, లోపల క్రీమీగా వాము, కారంతో వేయించిన వేపుడు.',
      steps: [['కొంచెం గట్టిగా ఉడికించండి', 'చామగడ్డలను తొక్కతో 12-15 నిమిషాలు (లేదా 1 విజిల్), కత్తి కొంచెం గట్టిగా దిగే వరకు ఉడికించండి. ఎక్కువ ఉడికితే బాణలిలో ముద్దవుతాయి. చల్లారాక తొక్క తీసి (చేతులకు నూనె రాసుకోండి) 1 సెం.మీ చక్రాలుగా కోయండి.'],
        ['పోపు', POPU_TE.replace('ఇంగువ వేసి 10 సెకన్లు వేయించండి', 'ఇంగువ, వాము వేసి 10 సెకన్లు వేయించండి')],
        ['కరకరలాడే వరకు వేయించండి', 'చామగడ్డ చక్రాలను పసుపుతో ఒకే వరుసలో పేర్చండి. మీడియం మంటపై కదపకుండా 5 నిమిషాలు బంగారు పొర వచ్చే వరకు, తర్వాత తిప్పి మరో 5-6 నిమిషాలు వేయించండి. వెడల్పాటి అట్లకాడతో మెల్లగా తిప్పండి.'],
        ['కారం, నిమ్మరసం', 'కారం, ధనియాల పొడి, ఉప్పు చల్లి 2 నిమిషాలు పొరకు పట్టేలా కలపండి. నిమ్మరసం పిండి వేడిగా వడ్డించండి.']],
      nooil: 'చామగడ్డలను పైన చెప్పినట్లే ఉడికించి, నాన్-స్టిక్ బాణలి లేదా పెనంపై నూనె లేకుండా మీడియం మంటపై ఒక్కో వైపు 6 నిమిషాలు పొడి బంగారు పొర వచ్చే వరకు కాల్చండి (లేదా ఎయిర్ ఫ్రైయర్‌లో 200 °C వద్ద 15 నిమిషాలు). పొడి పోపు, వాము, మసాలాలు, నిమ్మరసంతో కలపండి. చామగడ్డ క్రీమీగా ఉంటుంది కాబట్టి నూనె లేకున్నా బాగుంటుంది.' } });

  T(AP, { id: 'vankaya-vepudu', name: 'Vankaya Vepudu (Brinjal Fry)', local: 'వంకాయ వేపుడు', emoji: '🍆', course: 'side', level: 1, prep: 10, cook: 20, serves: 4,
    taste: { savory: 4, spicy: 3 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['budget', 'weeknight'],
    desc: 'Small brinjal pieces fried soft and caramelised, then tossed with garlic-chili karam.',
    story: 'Andhra calls the brinjal the king of vegetables; this simple fry shows why.',
    equip: ['Wide kadai with lid'],
    ing: [[500, 'g', 'eggplants (vankaya)', 'small, cut in 8, kept in salted water'], ...POPU(4), [0.25, 'tsp', 'ground turmeric'], [5, 'clove', 'garlic'], [1.5, 'tsp', 'chili powder'], [0.5, 'tsp', 'cumin seeds', 'for the karam'], [0.75, 'tsp', 'salt']],
    steps: [['Karam', '[[pound|Pound]] the garlic, chili powder, cumin and salt to a coarse paste.'],
      ['Popu', POPU_EN],
      ['Cook the brinjals', 'Drain the brinjals well and add them with the turmeric. Toss to coat in oil, cover and cook on medium-low 8 minutes, stirring twice, until soft.', 8],
      ['Fry and caramelise', 'Uncover and fry on medium 5 to 6 minutes, turning gently, until the pieces brown at the edges. Add the karam and toss 2 minutes until fragrant.', 8]],
    tips: ['The lid softens the brinjal with less oil; the open pan browns it.'], mistakes: ['Brinjal soaks up oil: do not keep adding more, use the lid instead.'], vars: ['Vankaya karam podi vepudu: finish with 2 tbsp karam podi instead of the garlic paste.'], serve: 'Rice and pappu or majjiga pulusu.',
    nooil: VNO_EN,
    te: { name: 'వంకాయ వేపుడు', desc: 'చిన్న వంకాయ ముక్కలను మెత్తగా, ఎర్రగా వేయించి వెల్లుల్లి-కారంతో కలిపిన వేపుడు.',
      steps: [['కారం', 'వెల్లుల్లి, కారం, జీలకర్ర, ఉప్పు గరుకు ముద్దగా [[pound|దంచండి]].'],
        ['పోపు', POPU_TE],
        ['వంకాయలు మగ్గించండి', 'వంకాయల నీళ్ళు బాగా ఒంపి పసుపుతో వేయండి. నూనె పట్టేలా కలిపి మూత పెట్టి సన్న-మీడియం మంటపై రెండుసార్లు కలుపుతూ 8 నిమిషాలు మెత్తబడే వరకు మగ్గించండి.'],
        ['వేయించి ఎర్రబరచండి', 'మూత తీసి మీడియం మంటపై మెల్లగా తిప్పుతూ 5-6 నిమిషాలు అంచులు ఎర్రబడే వరకు వేయించండి. కారం ముద్ద వేసి వాసన వచ్చే వరకు 2 నిమిషాలు కలపండి.']],
      nooil: VNO_TE } });

  T(AP, { id: 'alugadda-vepudu', name: 'Alugadda Vepudu (Crispy Potato Fry)', local: 'ఆలుగడ్డ వేపుడు', emoji: '🥔', course: 'side', level: 1, prep: 10, cook: 25, serves: 4,
    taste: { savory: 4, spicy: 3 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['kids', 'comfort', 'budget'],
    desc: 'Small potato cubes fried slowly until golden and crisp, then tossed with red chili powder and curry leaves.',
    story: 'The universal favourite of Telugu lunch boxes, with sambar, rasam or curd rice.',
    equip: ['Wide heavy kadai'],
    ing: [[600, 'g', 'potatoes', 'peeled, 1.5 cm cubes'], ...POPU(4), [0.25, 'tsp', 'ground turmeric'], [1.5, 'tsp', 'chili powder'], [0.5, 'tsp', 'ground coriander'], [1, 'tsp', 'salt']],
    steps: [['Rinse and dry', 'Rinse the potato cubes to wash off the surface starch, then dry them well on a towel. Dry potatoes crisp; wet ones stick.'],
      ['Popu', POPU_EN],
      ['Cook covered', 'Add the potatoes and turmeric and toss to coat. Cover and cook on medium-low 10 minutes, stirring twice, until a cube is almost tender.', 10],
      ['Crisp uncovered', 'Uncover, turn the heat to medium and fry 8 to 10 minutes, turning every couple of minutes, until golden and crusty on all sides.', 10],
      ['Karam', 'Add the chili powder, coriander and salt and toss 1 minute. Serve hot.', 1]],
    tips: ['Cut cubes small and even.'], mistakes: ['Stirring constantly breaks the cubes and stops the crust forming.'], vars: ['Add sliced onion for alu ulli vepudu.', 'Finish with karam podi.'], serve: 'Sambar rice, rasam rice or curd rice.',
    nooil: VNO_EN + 'Potatoes also roast beautifully in the oven: toss the cubes with the turmeric and salt and bake at 220 °C for 25 minutes, turning once.',
    te: { name: 'ఆలుగడ్డ వేపుడు', desc: 'చిన్న ఆలుగడ్డ ముక్కలను నెమ్మదిగా బంగారు రంగులో కరకరలాడేలా వేయించి కారం, కరివేపాకుతో కలిపిన వేపుడు.',
      steps: [['కడిగి ఆరబెట్టండి', 'ఆలుగడ్డ ముక్కలపై పిండి పోయేలా కడిగి, బట్టపై బాగా తుడవండి. పొడి ముక్కలు కరకరలాడతాయి; తడివి అంటుకుంటాయి.'],
        ['పోపు', POPU_TE],
        ['మూత పెట్టి మగ్గించండి', 'ఆలుగడ్డలు, పసుపు వేసి కలపండి. మూత పెట్టి సన్న-మీడియం మంటపై రెండుసార్లు కలుపుతూ 10 నిమిషాలు, ముక్క దాదాపు మెత్తబడే వరకు మగ్గించండి.'],
        ['మూత లేకుండా కరకరలాడించండి', 'మూత తీసి మీడియం మంటపై ప్రతి రెండు నిమిషాలకు తిప్పుతూ 8-10 నిమిషాలు అన్ని వైపులా బంగారు రంగు పొర వచ్చే వరకు వేయించండి.'],
        ['కారం', 'కారం, ధనియాల పొడి, ఉప్పు వేసి 1 నిమిషం కలపండి. వేడిగా వడ్డించండి.']],
      nooil: VNO_TE + 'ఆలుగడ్డలు ఓవెన్‌లో కూడా బాగా కాలుతాయి: ముక్కలకు పసుపు, ఉప్పు పట్టించి 220 °C వద్ద 25 నిమిషాలు, మధ్యలో ఒకసారి తిప్పుతూ బేక్ చేయండి.' } });

  T(AP, { id: 'aratikaya-vepudu', name: 'Aratikaya Vepudu (Raw Banana Fry)', local: 'అరటికాయ వేపుడు', emoji: '🍌', course: 'side', level: 1, prep: 15, cook: 20, serves: 4,
    taste: { savory: 4, spicy: 3 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['budget', 'weeknight'],
    desc: 'Green plantain cubes parboiled and fried golden with a popu and red chili.',
    story: 'Raw banana is a Godavari staple, cooked as a fry, a pulusu or mashed into podi kura.',
    equip: ['Pot', 'Kadai'],
    ing: [[2, '', 'raw banana (aratikaya)', 'peeled, 1.5 cm cubes, kept in water'], ...POPU(3), [0.25, 'tsp', 'ground turmeric'], [1.5, 'tsp', 'chili powder'], [0.5, 'tsp', 'ground cumin'], [0.75, 'tsp', 'salt']],
    steps: [['Peel and parboil', 'Peel the raw bananas with a peeler (oil your hands: the sap stains), cube and drop into water. Boil the cubes 4 to 5 minutes with the turmeric and a pinch of salt until just tender, then drain well.', 5],
      ['Popu', POPU_EN],
      ['Fry golden', 'Add the banana cubes and fry on medium 8 to 10 minutes, turning occasionally, until golden at the edges.', 10],
      ['Karam', 'Add the chili powder, cumin and salt and toss 2 minutes. Serve hot.', 2]],
    tips: ['Parboiling keeps the cubes soft inside with less oil.'], mistakes: ['Overboiling: the cubes break.'], vars: ['Aratikaya podi kura: grate the boiled banana and toss with popu, chilies and coconut.'], serve: 'Rice with pappu or charu.',
    nooil: VNO_EN.replace('Oil-free vepudu: put the cut vegetable in a non-stick pan with the turmeric, salt and 3 tbsp water, cover and cook on low until just tender.', 'Oil-free vepudu: parboil the cubes as above.'),
    te: { name: 'అరటికాయ వేపుడు', desc: 'పచ్చి అరటికాయ ముక్కలను కొంచెం ఉడికించి పోపు, కారంతో బంగారు రంగులో వేయించిన వేపుడు.',
      steps: [['తొక్క తీసి ఉడికించండి', 'అరటికాయల తొక్కను పీలర్‌తో తీసి (చేతులకు నూనె రాసుకోండి: సొన మరక పడుతుంది), ముక్కలుగా కోసి నీళ్ళలో వేయండి. ముక్కలను పసుపు, చిటికెడు ఉప్పుతో 4-5 నిమిషాలు మెత్తబడే వరకు ఉడికించి నీళ్ళు బాగా ఒంపండి.'],
        ['పోపు', POPU_TE],
        ['బంగారు రంగులో వేయించండి', 'అరటికాయ ముక్కలు వేసి మీడియం మంటపై అప్పుడప్పుడు తిప్పుతూ 8-10 నిమిషాలు అంచులు బంగారు రంగు వచ్చే వరకు వేయించండి.'],
        ['కారం', 'కారం, జీలకర్ర పొడి, ఉప్పు వేసి 2 నిమిషాలు కలపండి. వేడిగా వడ్డించండి.']],
      nooil: VNO_TE.replace('నూనె లేని వేపుడు: తరిగిన కూరగాయను పసుపు, ఉప్పు, 3 టేబుల్ స్పూన్ల నీళ్ళతో నాన్-స్టిక్ బాణలిలో వేసి, మూత పెట్టి సన్న మంటపై మెత్తబడే వరకు మగ్గించండి.', 'నూనె లేని వేపుడు: ముక్కలను పైన చెప్పినట్లే కొంచెం ఉడికించండి.') } });

  T(AP, { id: 'kakarakaya-vepudu', name: 'Kakarakaya Vepudu (Crispy Bitter Gourd Fry)', local: 'కాకరకాయ వేపుడు', emoji: '🥒', course: 'side', level: 2, prep: 25, cook: 25, rest: 20, serves: 4,
    taste: { bitter: 3, savory: 4, spicy: 3, sweet: 2 }, diet: ['vegan', 'gluten-free'], methods: ['saute'], tags: ['healthy'],
    desc: 'Thin bitter gourd rounds salted, squeezed and fried crisp, then tossed with peanuts, jaggery and chili.',
    story: 'Even people who avoid bitter gourd eat it this way: crisp, sweet-spicy and only gently bitter.',
    equip: ['Wide kadai'],
    ing: [[400, 'g', 'bitter gourd (kakarakaya)', 'thin rounds, seeds removed'], [1, 'tsp', 'salt', 'to draw out bitterness'], [0.5, 'tsp', 'ground turmeric'], ...POPU(4), [3, 'tbsp', 'peanuts'], [1, 'tbsp', 'jaggery', 'grated'], [1.5, 'tsp', 'chili powder'], [0.5, 'tsp', 'salt', 'to finish']],
    steps: [['Salt and squeeze', 'Toss the bitter gourd rounds with 1 tsp salt and the turmeric and leave 20 minutes. Squeeze them hard in handfuls to press out the bitter juice.', 20],
      ['Popu and peanuts', POPU_EN + ' Add the peanuts and fry 1 minute.', 2],
      ['Fry crisp', 'Add the squeezed rounds, spread them out and fry uncovered on medium for 12 to 15 minutes, turning every few minutes, until dark golden and crisp.', 15],
      ['Sweet-spicy finish', 'Add the jaggery, chili powder and remaining salt and toss 2 minutes on low until the jaggery melts and coats the rounds.', 2]],
    tips: ['Squeezing removes much of the bitterness; do not skip it.'], mistakes: ['Thick slices stay chewy and bitter.'], vars: ['Add sliced onion in the last 5 minutes.'], serve: 'Rice with pappu or majjiga pulusu.',
    nooil: VNO_EN.replace('with the turmeric, salt and 3 tbsp water, cover and cook on low until just tender.', 'after salting and squeezing (no water needed), and roast it uncovered.') + 'Finish with the jaggery and chili.',
    te: { name: 'కాకరకాయ వేపుడు', desc: 'సన్నని కాకరకాయ చక్రాలకు ఉప్పు పట్టించి, పిండి, కరకరలాడేలా వేయించి పల్లీలు, బెల్లం, కారంతో కలిపిన వేపుడు.',
      steps: [['ఉప్పు పట్టించి పిండండి', 'కాకరకాయ చక్రాలకు 1 చెంచా ఉప్పు, పసుపు పట్టించి 20 నిమిషాలు ఉంచండి. గుప్పెడు గుప్పెడు తీసుకుని చేదు రసం బయటకు వచ్చేలా గట్టిగా పిండండి.'],
        ['పోపు, పల్లీలు', POPU_TE + ' పల్లీలు వేసి 1 నిమిషం వేయించండి.'],
        ['కరకరలాడేలా వేయించండి', 'పిండిన ముక్కలు వేసి పరచి, మూత లేకుండా మీడియం మంటపై కొన్ని నిమిషాలకోసారి తిప్పుతూ 12-15 నిమిషాలు ముదురు బంగారు రంగులో కరకరలాడే వరకు వేయించండి.'],
        ['తీపి-కారం', 'బెల్లం, కారం, మిగతా ఉప్పు వేసి సన్న మంటపై 2 నిమిషాలు, బెల్లం కరిగి ముక్కలకు పట్టే వరకు కలపండి.']],
      nooil: VNO_TE.replace('పసుపు, ఉప్పు, 3 టేబుల్ స్పూన్ల నీళ్ళతో నాన్-స్టిక్ బాణలిలో వేసి, మూత పెట్టి సన్న మంటపై మెత్తబడే వరకు మగ్గించండి.', 'ఉప్పు పట్టించి పిండిన తర్వాత (నీళ్ళు అవసరం లేదు) నాన్-స్టిక్ బాణలిలో మూత లేకుండా వేయించండి.') + 'బెల్లం, కారంతో ముగించండి.' } });

  T(TG, { id: 'thotakura-vepudu', name: 'Thotakura Vepudu (Amaranth Leaves Stir-fry)', local: 'తోటకూర వేపుడు', emoji: '🌿', course: 'side', level: 1, prep: 15, cook: 10, serves: 3,
    taste: { savory: 4, spicy: 2, herby: 3 }, diet: ['vegan', 'gluten-free'], methods: ['stir-fry'], tags: ['healthy', 'quick'],
    desc: 'Tender amaranth leaves and stems stir-fried quickly with garlic, onion and a popu.',
    story: 'Thotakura grows wild and in backyards across Telangana; it is cooked within hours of picking.',
    equip: ['Wide kadai'],
    ing: [[400, 'g', 'amaranth leaves (thotakura)', 'leaves and tender stems, chopped'], ...POPU(2), [1, '', 'onion', 'chopped'], [4, 'clove', 'garlic', 'chopped'], [2, '', 'green chilies', 'chopped'], [0.25, 'tsp', 'ground turmeric'], [0.5, 'tsp', 'salt'], [2, 'tbsp', 'grated coconut', 'optional']],
    steps: [['Wash well', 'Wash the greens in two changes of water, lifting them out so the grit stays behind. Drain and chop.'],
      ['Popu and garlic', POPU_EN + ' Add the garlic and onion and cook 3 minutes until the garlic is golden.', 3],
      ['Wilt the greens', 'Add the green chilies, greens, turmeric and salt. Stir-fry on medium-high for 4 to 5 minutes until the leaves wilt and the water they release evaporates. Do not cover: the colour stays bright.', 5],
      ['Finish', 'Toss in the coconut and serve immediately.']],
    tips: ['Add the chopped stems first and the leaves a minute later; stems take longer.'], mistakes: ['Overcooking makes the greens dark and watery.'], vars: ['Add 2 tbsp boiled moong dal.', 'Use palakura or chukka kura.'], serve: 'Rice and pappu.',
    nooil: 'Make a dry popu, add the garlic and onion with 2 tbsp water and cook until soft, then add the greens: they wilt in their own water. Leafy greens are naturally good without oil.',
    te: { name: 'తోటకూర వేపుడు', desc: 'లేత తోటకూర ఆకులు, కాడలను వెల్లుల్లి, ఉల్లిపాయ, పోపుతో త్వరగా వేయించిన కూర.',
      steps: [['బాగా కడగండి', 'ఆకుకూరను రెండు సార్లు నీళ్ళు మార్చి కడగండి; మట్టి అడుగున ఉండేలా ఆకులను పైకి తీయండి. నీళ్ళు ఒంపి తరగండి.'],
        ['పోపు, వెల్లుల్లి', POPU_TE + ' వెల్లుల్లి, ఉల్లిపాయ వేసి వెల్లుల్లి బంగారు రంగు వచ్చే వరకు 3 నిమిషాలు వేయించండి.'],
        ['ఆకుకూర వాడ్చండి', 'పచ్చిమిర్చి, ఆకుకూర, పసుపు, ఉప్పు వేయండి. మీడియం-హై మంటపై 4-5 నిమిషాలు, ఆకులు వాడి వచ్చిన నీరు ఇంకే వరకు వేయించండి. మూత పెట్టకండి: రంగు పచ్చగా ఉంటుంది.'],
        ['ముగించండి', 'కొబ్బరి కలిపి వెంటనే వడ్డించండి.']],
      nooil: 'పొడి పోపు పెట్టి, వెల్లుల్లి, ఉల్లిపాయను 2 టేబుల్ స్పూన్ల నీళ్ళతో మెత్తబడే వరకు మగ్గించి, ఆకుకూర వేయండి: దాని నీటిలోనే వాడుతుంది. ఆకుకూరలు సహజంగానే నూనె లేకుండా బాగుంటాయి.' } });

  /* ---------------- Pulusulu (tamarind stews) ---------------- */
  const pulusuSteps = (vegEn, cookEn, min) => [
    ['Popu', PPOPU_EN],
    ['Onions and vegetable', `Add the onion and green chilies and cook 3 minutes until soft. ${vegEn}`, 6],
    ['Simmer in tamarind', `Pour in the tamarind water and add the turmeric, chili powder, coriander, jaggery and salt. Bring to a boil, then [[simmer]] uncovered ${cookEn}, until the vegetable is tender and the raw tamarind smell is gone.`, min],
    ['Thicken and rest', 'Stir the rice-flour slurry and pour it in, stirring. Simmer 2 to 3 minutes until the pulusu thickens slightly and turns glossy. [[season|Taste]]: sour first, then sweet, then salt. Add the coriander and rest 30 minutes before serving: pulusu always tastes better later.', 3]];
  const pulusuTe = (vegTe, cookTe) => [
    ['పోపు', PPOPU_TE],
    ['ఉల్లిపాయ, కూరగాయ', `ఉల్లిపాయ, పచ్చిమిర్చి వేసి 3 నిమిషాలు మెత్తబడే వరకు వేయించండి. ${vegTe}`],
    ['చింతపండులో ఉడికించండి', `చింతపండు నీళ్ళు పోసి పసుపు, కారం, ధనియాల పొడి, బెల్లం, ఉప్పు వేయండి. మరిగాక మూత లేకుండా ${cookTe}, కూరగాయ మెత్తబడి పచ్చి చింతపండు వాసన పోయే వరకు [[simmer|ఉడికించండి]].`],
    ['చిక్కబరచి ఉంచండి', 'బియ్యప్పిండి నీళ్ళు కలిపి కలుపుతూ పోయండి. 2-3 నిమిషాలు పులుసు కొంచెం చిక్కబడి నిగనిగలాడే వరకు ఉడికించండి. [[season|రుచి చూడండి]]: ముందు పులుపు, తర్వాత తీపి, తర్వాత ఉప్పు. కొత్తిమీర వేసి వడ్డించే ముందు 30 నిమిషాలు ఉంచండి: పులుసు ఎప్పుడూ తర్వాతే రుచి.']];

  T(AP, { id: 'chamagadda-pulusu', name: 'Chamagadda Pulusu (Taro Tamarind Stew)', local: 'చామగడ్డ పులుసు', emoji: '🟤', course: 'main', level: 1, prep: 15, cook: 35, serves: 4,
    taste: { sour: 4, spicy: 3, sweet: 2, savory: 3 }, diet: ['vegan', 'gluten-free'], methods: ['simmer'], tags: ['comfort', 'rainy-day', 'make-ahead'],
    desc: 'Boiled taro rounds simmered in a sweet-sour tamarind and jaggery stew: soft, tangy and deeply comforting.',
    story: 'Chamagadda pulusu is cooked in big pots in Telugu homes, because it tastes even better the next day.',
    equip: ['Pot', 'Kadai'],
    ing: PULUSU_BASE([500, 'g', 'taro root (chamagadda)', 'boiled, peeled, thick rounds']),
    steps: pulusuSteps('Add the boiled taro and stir gently 2 minutes so it takes in the popu.', 'for 12 minutes', 12),
    tips: ['Boil the taro until just tender; it softens more in the pulusu.'], mistakes: ['Stirring hard breaks the taro: stir gently.'], vars: ['Add a few okra pieces or a drumstick.'], serve: 'Hot rice and a dry fry.',
    nooil: PNO_EN,
    te: { name: 'చామగడ్డ పులుసు', desc: 'ఉడికించిన చామగడ్డ చక్రాలను తీపి-పులుపు చింతపండు, బెల్లం పులుసులో ఉడికించినది: మెత్తగా, పుల్లగా, హాయిగా.',
      steps: pulusuTe('ఉడికించిన చామగడ్డ ముక్కలు వేసి పోపు పట్టేలా 2 నిమిషాలు మెల్లగా కలపండి.', '12 నిమిషాలు'), nooil: PNO_TE } });

  T(AP, { id: 'vankaya-pulusu', name: 'Vankaya Pulusu (Brinjal Tamarind Stew)', local: 'వంకాయ పులుసు', emoji: '🍆', course: 'main', level: 1, prep: 10, cook: 30, serves: 4,
    taste: { sour: 4, spicy: 3, sweet: 2, savory: 3 }, diet: ['vegan', 'gluten-free'], methods: ['simmer'], tags: ['comfort', 'budget', 'make-ahead'],
    desc: 'Small brinjals simmered whole or quartered in a tangy tamarind stew until they soak up the sour gravy.',
    story: 'A weekday classic of the Andhra coast, often made with the small round brinjals of the season.',
    equip: ['Kadai'],
    ing: PULUSU_BASE([400, 'g', 'eggplants (vankaya)', 'small, quartered with stems on, kept in salted water']),
    steps: pulusuSteps('Drain the brinjals, add them and toss 3 minutes until the skins turn glossy.', 'for 12 to 15 minutes', 14),
    tips: ['Quarter the brinjals from the bottom, keeping the stem end joined, so they soak up the gravy but stay whole.'], mistakes: ['Undercooked brinjal: cook until it is completely soft.'], vars: ['Add sliced drumstick or okra.'], serve: 'Rice with a spoon of ghee.',
    nooil: PNO_EN,
    te: { name: 'వంకాయ పులుసు', desc: 'చిన్న వంకాయలను పుల్లని చింతపండు పులుసులో గ్రేవీ పీల్చుకునే వరకు ఉడికించినది.',
      steps: pulusuTe('వంకాయల నీళ్ళు ఒంపి వేసి తొక్కలు నిగనిగలాడే వరకు 3 నిమిషాలు కలపండి.', '12-15 నిమిషాలు'), nooil: PNO_TE } });

  T(AP, { id: 'sorakaya-pulusu', name: 'Sorakaya Pulusu (Bottle Gourd Tamarind Stew)', local: 'సొరకాయ పులుసు', emoji: '🟢', course: 'main', level: 1, prep: 10, cook: 25, serves: 4,
    taste: { sour: 4, sweet: 3, spicy: 2, savory: 3 }, diet: ['vegan', 'gluten-free'], methods: ['simmer'], tags: ['summer', 'budget', 'healthy'],
    desc: 'Soft, sweet bottle gourd cubes in a light tamarind and jaggery stew.',
    story: 'Bottle gourd is cooling, so sorakaya pulusu is a summer favourite in Telugu homes.',
    equip: ['Kadai'],
    ing: PULUSU_BASE([500, 'g', 'bottle gourd (sorakaya)', 'peeled, 3 cm cubes']),
    steps: pulusuSteps('Add the bottle gourd and stir 2 minutes.', 'for 10 to 12 minutes', 11),
    tips: ['Bottle gourd releases water; use a little less tamarind water than for other pulusulu.'], mistakes: ['Overcooking turns the gourd to mush.'], vars: ['Add 1 tbsp sesame powder for a nutty pulusu.'], serve: 'Rice and a crisp fry.',
    nooil: PNO_EN,
    te: { name: 'సొరకాయ పులుసు', desc: 'తేలికపాటి చింతపండు, బెల్లం పులుసులో మెత్తని తియ్యని సొరకాయ ముక్కలు.',
      steps: pulusuTe('సొరకాయ ముక్కలు వేసి 2 నిమిషాలు కలపండి.', '10-12 నిమిషాలు'), nooil: PNO_TE } });

  T(AP, { id: 'kakarakaya-pulusu', name: 'Kakarakaya Bellam Pulusu (Bitter Gourd Jaggery Stew)', local: 'కాకరకాయ బెల్లం పులుసు', emoji: '🥒', course: 'main', level: 2, prep: 20, cook: 30, rest: 20, serves: 4,
    taste: { bitter: 2, sour: 4, sweet: 4, spicy: 3 }, diet: ['vegan', 'gluten-free'], methods: ['simmer'], tags: ['healthy', 'make-ahead'],
    desc: 'Bitter gourd simmered in tamarind with plenty of jaggery: sweet, sour, spicy and only gently bitter.',
    story: 'Extra jaggery is what makes this pulusu beloved; the bitterness becomes a pleasant background note.',
    equip: ['Kadai'],
    ing: [[1, 'tsp', 'salt', 'to rub the gourd'], ...PULUSU_BASE([400, 'g', 'bitter gourd (kakarakaya)', 'rounds, seeds removed']), [2, 'tbsp', 'jaggery', 'extra, for bellam pulusu']],
    steps: [['De-bitter', 'Rub the bitter gourd rounds with 1 tsp salt and leave 20 minutes, then squeeze hard to press out the bitter juice.', 20], ...pulusuSteps('Add the squeezed bitter gourd and fry 4 minutes until it turns bright and slightly browned.', 'with the extra jaggery for 12 minutes', 12)],
    tips: ['Taste after adding the jaggery: it should be clearly sweet-sour.'], mistakes: ['Skipping the salting makes it too bitter.'], vars: ['Add small shallots (ulli) with the gourd.'], serve: 'Rice and ghee.',
    nooil: 'Salt and squeeze the gourd, then follow the oil-free pulusu method. ' + PNO_EN,
    te: { name: 'కాకరకాయ బెల్లం పులుసు', desc: 'చింతపండు, పుష్కలంగా బెల్లంతో ఉడికించిన కాకరకాయ: తీపి, పులుపు, కారం, కొంచెం చేదు.',
      steps: [['చేదు తగ్గించండి', 'కాకరకాయ చక్రాలకు 1 చెంచా ఉప్పు పట్టించి 20 నిమిషాలు ఉంచి, చేదు రసం బయటకు వచ్చేలా గట్టిగా పిండండి.'], ...pulusuTe('పిండిన కాకరకాయ వేసి రంగు మారి కొంచెం ఎర్రబడే వరకు 4 నిమిషాలు వేయించండి.', 'అదనపు బెల్లంతో 12 నిమిషాలు')],
      nooil: 'కాకరకాయకు ఉప్పు పట్టించి పిండి, తర్వాత నూనె లేని పులుసు పద్ధతి పాటించండి. ' + PNO_TE } });

  T(AP, { id: 'mulakkada-pulusu', name: 'Mulakkada Pulusu (Drumstick Tamarind Stew)', local: 'ములక్కాడ పులుసు', emoji: '🌿', course: 'main', level: 1, prep: 10, cook: 30, serves: 4,
    taste: { sour: 4, spicy: 3, sweet: 2, savory: 3 }, diet: ['vegan', 'gluten-free'], methods: ['simmer'], tags: ['comfort', 'make-ahead'],
    desc: 'Drumstick pieces simmered in tamarind until the soft, sweet flesh can be scraped out with the teeth.',
    story: 'Eating drumsticks from pulusu, chewing and scraping each piece, is one of the small joys of a Telugu meal.',
    equip: ['Kadai'],
    ing: PULUSU_BASE([3, '', 'drumsticks (mulakkada)', 'cut in 7 cm pieces']),
    steps: pulusuSteps('Add the drumstick pieces and stir 2 minutes.', 'for 15 minutes', 15),
    tips: ['The drumstick is done when the skin splits and the flesh is soft.'], mistakes: ['Old, thick drumsticks stay woody; choose slim, tender ones.'], vars: ['Mulakkada tomato pulusu: add 2 chopped tomatoes with the onion.'], serve: 'Rice and a fry.',
    nooil: PNO_EN,
    te: { name: 'ములక్కాడ పులుసు', desc: 'మునగకాడ ముక్కలను చింతపండులో, మెత్తని తియ్యని గుజ్జు పళ్ళతో గీకి తినేంత వరకు ఉడికించిన పులుసు.',
      steps: pulusuTe('మునగకాడ ముక్కలు వేసి 2 నిమిషాలు కలపండి.', '15 నిమిషాలు'), nooil: PNO_TE } });

  T(AP, { id: 'gummadikaya-pulusu', name: 'Gummadikaya Pulusu (Sweet Pumpkin Stew)', local: 'గుమ్మడికాయ పులుసు', emoji: '🎃', course: 'main', level: 1, prep: 15, cook: 25, serves: 4,
    taste: { sweet: 4, sour: 3, spicy: 2, savory: 3 }, diet: ['vegan', 'gluten-free'], methods: ['simmer'], tags: ['festive', 'party', 'make-ahead'],
    desc: 'Yellow pumpkin in a thick, sweet-sour tamarind stew; the pumpkin melts at the edges and sweetens the gravy.',
    story: 'Made in large pots for festivals, weddings and for the shraddham meal in many Andhra families.',
    equip: ['Kadai'],
    ing: PULUSU_BASE([500, 'g', 'pumpkin (gummadikaya)', 'yellow, peeled, 3 cm cubes']),
    steps: pulusuSteps('Add the pumpkin and stir 2 minutes.', 'for 10 to 12 minutes', 11),
    tips: ['Ripe yellow pumpkin needs less jaggery; taste before adding it all.'], mistakes: ['Small cubes dissolve completely; keep them big.'], vars: ['Add a spoonful of sesame-peanut powder for a richer pulusu.'], serve: 'Rice and a dry fry.',
    nooil: PNO_EN,
    te: { name: 'గుమ్మడికాయ పులుసు', desc: 'చిక్కని తీపి-పులుపు చింతపండు పులుసులో పసుపు గుమ్మడికాయ; అంచులు కరిగి గ్రేవీని తియ్యగా చేస్తుంది.',
      steps: pulusuTe('గుమ్మడికాయ ముక్కలు వేసి 2 నిమిషాలు కలపండి.', '10-12 నిమిషాలు'), nooil: PNO_TE } });

  T(AP, { id: 'mukkala-pulusu', name: 'Mukkala Pulusu (Mixed Vegetable Tamarind Stew)', local: 'ముక్కల పులుసు', emoji: '🍲', course: 'main', level: 1, prep: 20, cook: 30, serves: 6,
    taste: { sour: 4, spicy: 3, sweet: 3, savory: 4 }, diet: ['vegan', 'gluten-free'], methods: ['simmer'], tags: ['party', 'festive', 'make-ahead'],
    desc: 'A big-pot Andhra pulusu of many vegetables: drumstick, brinjal, okra, pumpkin, bottle gourd and shallots in tangy tamarind.',
    story: 'The pulusu of festivals and family gatherings, when every vegetable in the house goes into one pot.',
    equip: ['Large kadai or pot'],
    ing: PULUSU_BASE([700, 'g', 'mixed vegetables', 'drumstick, brinjal, okra, pumpkin, bottle gourd, shallots, in big pieces']),
    steps: pulusuSteps('Add the hard vegetables (drumstick, pumpkin, bottle gourd, shallots) first and stir 2 minutes; add the brinjal and okra after the tamarind water has boiled 5 minutes.', 'for 15 minutes in all', 15),
    tips: ['Cut every vegetable into big pieces so nothing turns to mush.'], mistakes: ['Adding okra too early makes the pulusu slimy.'], vars: ['Add 2 tbsp sesame or peanut powder for a richer gravy.'], serve: 'Rice, ghee and a fry.',
    nooil: PNO_EN,
    te: { name: 'ముక్కల పులుసు', desc: 'మునగకాడ, వంకాయ, బెండకాయ, గుమ్మడికాయ, సొరకాయ, చిన్న ఉల్లిపాయలు అన్నీ కలిపి చేసే పెద్ద గిన్నె ఆంధ్రా పులుసు.',
      steps: pulusuTe('ముందు గట్టి కూరగాయలు (మునగకాడ, గుమ్మడికాయ, సొరకాయ, చిన్న ఉల్లిపాయలు) వేసి 2 నిమిషాలు కలపండి; చింతపండు నీళ్ళు 5 నిమిషాలు మరిగాక వంకాయ, బెండకాయ వేయండి.', 'మొత్తం 15 నిమిషాలు'), nooil: PNO_TE } });
})();
