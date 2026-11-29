/* ==========================================================================
   Detailed steps + Telugu text, batch 1 (everyday Indian favourites).
   DD.detail(id, { steps: [[title, text, timerMin, tip]], te: { name, desc, steps: [[title, text, tip]] } })
   English steps replace the dish's original steps; Telugu shows when the language is Telugu.
   Telugu steps must line up one-to-one with the English steps (timers come from the English).
   ========================================================================== */
'use strict';
DD.DETAIL = DD.DETAIL || {};
DD.detail = (id, o) => { DD.DETAIL[id] = o; };

DD.detail('paneer-butter-masala', {
  steps: [
    ['Soften the paneer', 'Put the paneer cubes in a bowl of hot water with a pinch of salt and leave them while you cook. Shop paneer is firm; 10 minutes in hot water makes it soft and spongy so it soaks up the gravy.', 10],
    ['Cook the base', 'Heat 20 g of the butter with the oil in a heavy pan on medium. Add the bay leaf and cardamom; they should sizzle and smell sweet within 15 seconds. Add the onion and cook 4 minutes until soft and translucent but not brown (browning darkens the gravy). Add the ginger-garlic paste and stir 1 minute until the raw smell is gone.', 5],
    ['Melt the tomatoes', 'Add the tomatoes, cashews and salt. Cover and cook on medium-low for 10 minutes, stirring once or twice, until the tomatoes collapse completely and you can crush a cashew easily against the side of the pan.', 10, 'If the pan looks dry and starts to stick, add 2 tbsp water. Nothing should brown at this stage.'],
    ['Blend until silky', 'Take out the bay leaf. Cool 5 minutes, then blend with a splash of the water until completely smooth, a full 1 to 2 minutes. Rub a drop between your fingers: there should be no grain of cashew.', 0, 'For the velvety restaurant finish, push the puree through a sieve with a spoon.'],
    ['Cook the gravy in butter', 'Melt the remaining 20 g butter in the same pan on medium-low. Add the chili powder and stir 5 seconds until the butter turns red, then pour in the puree (stand back, it splutters). [[simmer|Simmer]] 5 to 6 minutes, stirring the bottom, until it thickens and small pools of orange butter appear on top. Add the water a little at a time until it flows slowly off a spoon, then stir in the sugar.', 6],
    ['Add the paneer', 'Drain the paneer and slide it into the gravy. Simmer only 3 to 4 minutes, stirring gently with a spatula so the cubes do not break. Long boiling makes paneer rubbery.', 4],
    ['Finish and balance', 'Stir in the garam masala. Crush the kasuri methi between your palms over the pan to release its aroma. Turn off the heat and swirl in the cream. [[season|Taste]]: it should be tangy, slightly sweet and buttery. Too sour, add a pinch more sugar; too sweet, a squeeze of lemon; flat, a pinch of salt.'],
  ],
  te: {
    name: 'పనీర్ బటర్ మసాలా',
    desc: 'టమాటా-జీడిపప్పు గ్రేవీలో వెన్న, కసూరి మేథీతో మెత్తని పనీర్. హోటల్ మెనూలో శాకాహారుల ఫేవరెట్.',
    steps: [
      ['పనీర్ మెత్తబరచండి', 'పనీర్ ముక్కలను చిటికెడు ఉప్పు వేసిన వేడి నీళ్ళలో వేసి వంట అయ్యే వరకు ఉంచండి. షాపు పనీర్ గట్టిగా ఉంటుంది; 10 నిమిషాలు వేడి నీళ్ళలో ఉంటే మెత్తగా అయ్యి గ్రేవీని పీల్చుకుంటుంది.'],
      ['బేస్ వండండి', 'మందపాటి బాణలిలో 20 గ్రా వెన్న, నూనె మీడియం మంటపై వేడి చేయండి. బిర్యానీ ఆకు, యాలకులు వేయండి; 15 సెకన్లలో చిటపటలాడి మంచి వాసన వస్తుంది. ఉల్లిపాయ వేసి 4 నిమిషాలు మెత్తబడే వరకు వేయించండి, ఎర్రబడనివ్వకండి (ఎర్రబడితే గ్రేవీ రంగు మారుతుంది). అల్లం-వెల్లుల్లి ముద్ద వేసి పచ్చి వాసన పోయే వరకు 1 నిమిషం కలపండి.'],
      ['టమాటాలు కరిగించండి', 'టమాటాలు, జీడిపప్పు, ఉప్పు వేయండి. మూత పెట్టి సన్న-మీడియం మంటపై 10 నిమిషాలు ఉడికించండి. టమాటాలు పూర్తిగా మెత్తబడి, జీడిపప్పు గరిటెతో నొక్కితే నలిగిపోవాలి.', 'అడుగు అంటుకుంటే 2 టేబుల్ స్పూన్ల నీళ్ళు చల్లండి. ఈ దశలో ఏదీ ఎర్రబడకూడదు.'],
      ['మెత్తగా రుబ్బండి', 'బిర్యానీ ఆకు తీసేయండి. 5 నిమిషాలు చల్లారనిచ్చి, కొద్దిగా నీళ్ళు పోసి 1-2 నిమిషాలు పూర్తిగా మెత్తగా మిక్సీ పట్టండి. వేళ్ళ మధ్య రుద్దితే జీడిపప్పు గరుకు తగలకూడదు.', 'హోటల్ లాంటి మృదుత్వం కోసం జల్లెడలో వడకట్టండి.'],
      ['వెన్నలో గ్రేవీ ఉడికించండి', 'అదే బాణలిలో మిగతా 20 గ్రా వెన్న సన్న మంటపై కరిగించండి. కారం వేసి 5 సెకన్లు కలపగానే వెన్న ఎర్రగా మారుతుంది; వెంటనే గుజ్జు పోయండి (చిందుతుంది, జాగ్రత్త). 5-6 నిమిషాలు అడుగు కలుపుతూ [[simmer|సన్న మంటపై ఉడికించండి]]; చిక్కబడి పైన నారింజ రంగు వెన్న తేలాలి. గరిటె నుండి నెమ్మదిగా జారేంత వరకు కొద్ది కొద్దిగా నీళ్ళు పోసి, చక్కెర కలపండి.'],
      ['పనీర్ వేయండి', 'పనీర్ నీళ్ళు ఒంపి గ్రేవీలో వేయండి. ముక్కలు విరగకుండా మెల్లగా కలుపుతూ 3-4 నిమిషాలు మాత్రమే ఉడికించండి. ఎక్కువసేపు ఉడికిస్తే పనీర్ రబ్బరులా గట్టిపడుతుంది.'],
      ['చివరి మెరుగులు', 'గరం మసాలా కలపండి. కసూరి మేథీని అరచేతుల మధ్య నలిపి పైన చల్లండి, వాసన బయటకు వస్తుంది. స్టవ్ ఆపి క్రీమ్ కలపండి. [[season|రుచి చూడండి]]: పుల్లగా, కొంచెం తియ్యగా, వెన్న రుచితో ఉండాలి. పులుపు ఎక్కువైతే చిటికెడు చక్కెర, తీపి ఎక్కువైతే నిమ్మరసం, చప్పగా ఉంటే చిటికెడు ఉప్పు.'],
    ],
  },
});

DD.detail('dal-tadka', {
  steps: [
    ['Rinse the dal', 'Rinse the dal in a bowl of cold water, rubbing it between your fingers, and pour off the cloudy water. Repeat 3 times until the water is almost clear. Rinsing removes dust and the starch that makes dal foam over.'],
    ['Cook until it collapses', 'Put the dal, water, turmeric, salt and tomato in a pot and bring to a boil on high. A grey foam rises in the first 5 minutes: [[skim]] it off with a spoon. Lower to a gentle [[simmer]], cover partly and cook 25 to 30 minutes (red lentils 15 to 20), stirring now and then, until the grains have lost their shape and fall apart when pressed. Pressure cooker: 3 to 4 whistles.', 25, 'If it gets thick and starts to catch at the bottom, add a cup of hot water and stir.'],
    ['Whisk creamy', 'Whisk hard for 1 minute (or use a wooden masher) until creamy and smooth with a few soft grains. Add hot water until it pours like thick soup.', 0, 'Dal thickens a lot as it stands, so keep it looser than you think.'],
    ['Get the tadka ready', 'Before you heat the ghee, put every tadka ingredient next to the stove: once the ghee is hot, the [[tadka]] takes under 3 minutes and goes from golden to burnt very fast.'],
    ['Make the tadka', 'Heat the ghee in a small pan on medium until it shimmers. Add mustard seeds and wait until they pop, then cumin (10 seconds, it darkens one shade). Add the garlic and dried chilies and stir until the garlic is light golden at the edges, about 40 seconds. Add the hing, onion and green chili and fry 3 minutes until the onion is golden. Take the pan off the heat and stir in the chili powder: it turns the ghee bright red without burning.', 3],
    ['Pour and serve', 'Pour the sizzling tadka straight over the dal; it should crackle loudly. Stir half of it in and leave the rest on top. Add lemon juice and coriander, [[season|taste]] for salt, and serve with rice or roti.'],
  ],
  te: {
    name: 'దాల్ తడ్కా',
    desc: 'వెన్నలా మెత్తని పసుపు పప్పుపై నెయ్యి, జీలకర్ర, వెల్లుల్లి, ఎండుమిర్చి తాలింపు.',
    steps: [
      ['పప్పు కడగండి', 'పప్పును చల్లని నీళ్ళలో వేళ్ళతో రుద్దుతూ కడిగి, మురికి నీళ్ళు ఒంపేయండి. నీళ్ళు దాదాపు తేటగా వచ్చే వరకు 3 సార్లు కడగండి. ఇలా చేస్తే దుమ్ము, పొంగు వచ్చే పిండిపదార్థం పోతాయి.'],
      ['మెత్తగా ఉడికించండి', 'పప్పు, నీళ్ళు, పసుపు, ఉప్పు, టమాటా గిన్నెలో వేసి పెద్ద మంటపై మరిగించండి. మొదటి 5 నిమిషాల్లో బూడిద రంగు నురుగు వస్తుంది: చెంచాతో [[skim|తీసేయండి]]. సన్న మంటపై సగం మూత పెట్టి 25-30 నిమిషాలు (ఎర్ర పప్పు 15-20) మధ్య మధ్య కలుపుతూ ఉడికించండి; గింజలు ఆకారం కోల్పోయి నొక్కితే నలిగిపోవాలి. కుక్కర్‌లో అయితే 3-4 విజిల్స్.', 'చిక్కబడి అడుగు అంటుకుంటుంటే ఒక కప్పు వేడి నీళ్ళు పోసి కలపండి.'],
      ['మెత్తగా చిలకండి', '1 నిమిషం బాగా చిలకండి (లేదా పప్పు గుత్తితో మెదపండి), కొన్ని గింజలు మిగిలేలా క్రీమీగా అవ్వాలి. చిక్కని సూప్‌లా పోసేంత వరకు వేడి నీళ్ళు కలపండి.', 'పప్పు పెట్టి ఉంచితే చాలా చిక్కబడుతుంది, అందుకే కొంచెం పలుచగా ఉంచండి.'],
      ['తాలింపు సామాను సిద్ధం', 'నెయ్యి వేడి చేసే ముందే తాలింపు సామానంతా స్టవ్ పక్కన పెట్టుకోండి: నెయ్యి వేడెక్కాక [[tadka|తాలింపు]] 3 నిమిషాల్లో అయిపోతుంది, బంగారు రంగు నుండి మాడిపోవడానికి క్షణం చాలు.'],
      ['తాలింపు వేయండి', 'చిన్న బాణలిలో నెయ్యి మీడియం మంటపై మెరిసేంత వేడి చేయండి. ఆవాలు వేసి పూర్తిగా చిటపటలాడనివ్వండి, తర్వాత జీలకర్ర (10 సెకన్లు). వెల్లుల్లి, ఎండుమిర్చి వేసి వెల్లుల్లి అంచులు లేత బంగారు రంగు వచ్చే వరకు 40 సెకన్లు వేయించండి. ఇంగువ, ఉల్లిపాయ, పచ్చిమిర్చి వేసి ఉల్లిపాయ బంగారు రంగు వచ్చే వరకు 3 నిమిషాలు వేయించండి. బాణలి స్టవ్ నుండి దించి కారం కలపండి: మాడకుండా నెయ్యి ఎర్రగా మారుతుంది.'],
      ['పోసి వడ్డించండి', 'చిటపటలాడుతున్న తాలింపును నేరుగా పప్పుపై పోయండి. సగం కలిపి, సగం పైన ఉంచండి. నిమ్మరసం, కొత్తిమీర వేసి, [[season|ఉప్పు సరిచూసి]] అన్నం లేదా రొట్టెతో వడ్డించండి.'],
    ],
  },
});

DD.detail('sambar', {
  steps: [
    ['Cook the dal soft', 'Rinse the toor dal 3 times. Pressure-cook with the turmeric and 300 ml of the water for 4 whistles, or [[simmer]] covered for 40 minutes, until completely soft. Mash smooth with a whisk or the back of a ladle.', 20],
    ['Prepare the tamarind', 'If using a tamarind ball, soak it in 100 ml warm water for 10 minutes, squeeze it with your fingers and strain the juice. Paste can be used straight.'],
    ['Boil the vegetables', 'In a pot, boil the vegetables, onion and tomato with the remaining water and the salt. Add hard vegetables (drumstick, carrot, pumpkin) first; add okra and brinjal after 4 minutes. Cook about 10 minutes in all until a knife slides into the drumstick and carrot easily but they still hold their shape.', 10, 'Fry the okra for 2 minutes in a drop of oil before adding it: it stops it turning slimy.'],
    ['Simmer with tamarind and powder', 'Add the tamarind, sambar powder and jaggery. [[simmer|Simmer]] uncovered 5 to 7 minutes on medium. At first it smells sharp and sour; it is ready when the raw tamarind smell goes and it smells warm and spicy.', 6],
    ['Add the dal', 'Stir in the mashed dal and simmer 5 to 8 minutes, stirring the bottom. Sambar should pour like thick soup; add hot water if it is too thick. [[season|Taste]]: sour, a little sweet, spicy and salty all at once.', 6],
    ['Temper and rest', 'Make the [[tadka]]: heat the oil, add mustard seeds and wait until they pop fully, then fenugreek (until golden, never dark brown), dried chilies, asafoetida and curry leaves. Pour over the sambar, add coriander and cover for 5 minutes so the aroma soaks in.', 0, 'Sambar always tastes better an hour later, and even better the next day.'],
  ],
  te: {
    name: 'సాంబారు',
    desc: 'చింతపండు, సాంబారు పొడితో పప్పు-కూరగాయల పులుసు: దక్షిణ భారతంలో ప్రతి రోజు తప్పనిసరి.',
    steps: [
      ['పప్పు మెత్తగా ఉడికించండి', 'కందిపప్పును 3 సార్లు కడిగి, పసుపు, 300 మి.లీ నీళ్ళతో కుక్కర్‌లో 4 విజిల్స్ రానివ్వండి (లేదా మూత పెట్టి 40 నిమిషాలు ఉడికించండి). పప్పు గుత్తితో మెత్తగా మెదపండి.'],
      ['చింతపండు సిద్ధం', 'చింతపండు ఉండ అయితే 100 మి.లీ గోరువెచ్చని నీళ్ళలో 10 నిమిషాలు నానబెట్టి, పిసికి రసం వడకట్టండి. పేస్ట్ అయితే నేరుగా వాడొచ్చు.'],
      ['కూరగాయలు ఉడికించండి', 'మిగతా నీళ్ళు, ఉప్పుతో కూరగాయలు, ఉల్లిపాయ, టమాటా ఉడికించండి. గట్టి కూరగాయలు (మునగకాడ, క్యారెట్, గుమ్మడి) ముందు వేసి, 4 నిమిషాల తర్వాత బెండ, వంకాయ వేయండి. మొత్తం 10 నిమిషాలు; కత్తి సులువుగా దిగాలి కానీ ముక్కలు చెదరకూడదు.', 'బెండకాయ ముక్కలను చుక్క నూనెలో 2 నిమిషాలు వేయించి వేస్తే జిగురు రాదు.'],
      ['చింతపండు, పొడితో మరిగించండి', 'చింతపండు రసం, సాంబారు పొడి, బెల్లం వేయండి. మూత లేకుండా మీడియం మంటపై 5-7 నిమిషాలు [[simmer|ఉడికించండి]]. మొదట పుల్లని ఘాటు వాసన వస్తుంది; ఆ పచ్చి చింతపండు వాసన పోయి కమ్మని మసాలా వాసన రాగానే సిద్ధం.'],
      ['పప్పు కలపండి', 'మెదిపిన పప్పు కలిపి అడుగు కలుపుతూ 5-8 నిమిషాలు ఉడికించండి. సాంబారు చిక్కని సూప్‌లా పోసేలా ఉండాలి; చిక్కగా ఉంటే వేడి నీళ్ళు పోయండి. [[season|రుచి చూడండి]]: పులుపు, కొంచెం తీపి, కారం, ఉప్పు అన్నీ కలిసి ఉండాలి.'],
      ['తాలింపు వేసి ఉంచండి', '[[tadka|తాలింపు]]: నూనె వేడి చేసి ఆవాలు పూర్తిగా చిటపటలాడనివ్వండి, తర్వాత మెంతులు (బంగారు రంగు వరకే, నల్లబడకూడదు), ఎండుమిర్చి, ఇంగువ, కరివేపాకు. సాంబారుపై పోసి, కొత్తిమీర వేసి 5 నిమిషాలు మూత పెట్టండి.', 'సాంబారు గంట తర్వాత ఇంకా రుచిగా, మరుసటి రోజు మరింత రుచిగా ఉంటుంది.'],
    ],
  },
});

DD.detail('rasam', {
  steps: [
    ['Pound the spices', '[[pound|Pound]] the peppercorns, cumin and garlic in a mortar (or pulse in a small grinder) to a coarse, rough mix. Coarse, freshly crushed spices give rasam its sharp, fresh aroma.'],
    ['Boil the tomato-tamarind water', 'Put the tomatoes, tamarind, turmeric, salt and water in a pot. Boil 8 minutes on medium, crushing the tomatoes with a ladle as they soften, until the raw tamarind smell is gone.', 8],
    ['Add the spices and dal water', 'Lower the heat. Add the pounded spices, rasam powder and dal water. Watch closely: in 2 to 3 minutes a layer of foam rises to the top. Switch off the moment it froths up.', 3, 'Rasam must never boil hard after the spices go in, or it turns bitter and loses its aroma.'],
    ['Temper and cover', 'Heat the oil, pop the mustard seeds, then add red chilies, asafoetida and curry leaves for 10 seconds ([[tadka]]). Pour over the rasam, add coriander and cover at once for 5 minutes to trap the aroma. Serve hot with rice and ghee, or drink it from a cup.'],
  ],
  te: {
    name: 'టమాటా రసం (చారు)',
    desc: 'మిరియాలు, చింతపండు, టమాటాతో పలుచని ఘాటైన చారు. జలుబుకు మందు, మనసుకు హాయి.',
    steps: [
      ['దినుసులు దంచండి', 'మిరియాలు, జీలకర్ర, వెల్లుల్లి రోట్లో [[pound|దంచండి]] (లేదా మిక్సీలో ఒకటి రెండు సార్లు తిప్పండి), గరుకుగా ఉండాలి. అప్పుడే దంచిన దినుసులు రసానికి ఘాటైన తాజా వాసన ఇస్తాయి.'],
      ['టమాటా-చింతపండు నీళ్ళు మరిగించండి', 'టమాటాలు, చింతపండు, పసుపు, ఉప్పు, నీళ్ళు గిన్నెలో వేసి మీడియం మంటపై 8 నిమిషాలు మరిగించండి. టమాటాలు మెత్తబడగానే గరిటెతో నలపండి; పచ్చి చింతపండు వాసన పోవాలి.'],
      ['దినుసులు, పప్పు నీళ్ళు వేయండి', 'మంట తగ్గించండి. దంచిన దినుసులు, రసం పొడి, పప్పు నీళ్ళు వేయండి. జాగ్రత్తగా గమనించండి: 2-3 నిమిషాల్లో పైకి నురుగు పొంగుతుంది. నురుగు రాగానే వెంటనే స్టవ్ ఆపండి.', 'దినుసులు వేశాక రసం గట్టిగా మరగకూడదు, లేకపోతే చేదెక్కి వాసన పోతుంది.'],
      ['తాలింపు వేసి మూత పెట్టండి', 'నూనె వేడి చేసి ఆవాలు చిటపటలాడాక ఎండుమిర్చి, ఇంగువ, కరివేపాకు 10 సెకన్లు వేయించండి ([[tadka|తాలింపు]]). రసంపై పోసి, కొత్తిమీర వేసి వెంటనే 5 నిమిషాలు మూత పెట్టండి. వేడి అన్నం, నెయ్యితో లేదా కప్పులో తాగండి.'],
    ],
  },
});

DD.detail('pulihora', {
  steps: [
    ['Cool and season the rice', 'Spread the cooked rice on a wide plate so it cools and the grains separate (warm, wet rice turns mushy when mixed). Sprinkle over the turmeric and 1 tbsp of the sesame oil and mix gently with your fingers so every grain is yellow and coated.'],
    ['Fry the tadka slowly', 'Heat the remaining oil in a pan on medium. Add the mustard seeds and wait until they pop fully. Add the chana dal, urad dal and peanuts and fry, stirring, until the dals are golden and the peanuts crunchy and spotted brown, about 2 minutes. Add the dried chilies, green chilies, curry leaves and hing and fry 30 seconds until the leaves are crisp. This rich [[tadka]] is the flavour of pulihora.', 3],
    ['Cook the tamarind down', 'Add the tamarind paste and salt to the pan. Cook on low, stirring, for 3 to 4 minutes until it thickens into a glossy, dark paste and oil appears at the edges. This is the pulihora "gojju"; cooking it removes the raw sourness.', 4, 'Make extra gojju and keep it in a jar in the fridge for 2 weeks: instant pulihora any day.'],
    ['Mix and rest', 'Tip the paste over the rice and mix gently with your hands or a flat spatula until evenly coated, without mashing the grains. [[season|Taste]] and add salt if needed. Rest at least 30 minutes so the rice absorbs the tamarind: pulihora tastes best a few hours later, at room temperature.', 30],
  ],
  te: {
    name: 'పులిహోర',
    desc: 'పచ్చిమిర్చి, వేరుశనగ, ఆవాలు-శనగపప్పు తాలింపుతో పుల్లని చింతపండు అన్నం. మసాలా పొడి లేకుండా.',
    steps: [
      ['అన్నం చల్లార్చి కలపండి', 'వండిన అన్నాన్ని వెడల్పాటి పళ్ళెంలో పరిచి చల్లారనివ్వండి, మెతుకులు విడివిడిగా అవుతాయి (వేడి అన్నం కలిపితే ముద్దవుతుంది). పసుపు, 1 టేబుల్ స్పూన్ నువ్వుల నూనె చల్లి మెతుకులన్నీ పసుపు రంగు వచ్చేలా వేళ్ళతో మెల్లగా కలపండి.'],
      ['తాలింపు నెమ్మదిగా వేయించండి', 'మిగతా నూనె మీడియం మంటపై వేడి చేయండి. ఆవాలు వేసి పూర్తిగా చిటపటలాడనివ్వండి. శనగపప్పు, మినప్పప్పు, వేరుశనగ వేసి పప్పులు బంగారు రంగు, పల్లీలు కరకరలాడే వరకు 2 నిమిషాలు వేయించండి. ఎండుమిర్చి, పచ్చిమిర్చి, కరివేపాకు, ఇంగువ వేసి ఆకులు కరకరలాడే వరకు 30 సెకన్లు వేయించండి. ఈ [[tadka|తాలింపే]] పులిహోర రుచి.'],
      ['చింతపండు గొజ్జు ఉడికించండి', 'చింతపండు గుజ్జు, ఉప్పు వేయండి. సన్న మంటపై కలుపుతూ 3-4 నిమిషాలు ఉడికించండి; చిక్కగా, నిగనిగలాడుతూ, అంచుల్లో నూనె తేలాలి. ఇదే పులిహోర గొజ్జు; ఉడికిస్తే పచ్చి పులుపు పోతుంది.', 'గొజ్జు ఎక్కువ చేసి ఫ్రిజ్‌లో 2 వారాలు నిల్వ ఉంచవచ్చు: ఎప్పుడైనా నిమిషాల్లో పులిహోర.'],
      ['కలిపి ఉంచండి', 'గొజ్జును అన్నంపై వేసి మెతుకులు నలగకుండా చేతులతో లేదా వెడల్పాటి గరిటెతో మెల్లగా కలపండి. [[season|రుచి చూసి]] అవసరమైతే ఉప్పు వేయండి. కనీసం 30 నిమిషాలు ఉంచండి: కొన్ని గంటల తర్వాత, గది ఉష్ణోగ్రతలో పులిహోర అసలు రుచి వస్తుంది.'],
    ],
  },
});

DD.detail('pesarattu', {
  steps: [
    ['Soak the moong', 'Rinse the whole green moong and soak it in plenty of water for 6 hours or overnight, until a grain splits easily when pressed between your fingers. Drain.', 0],
    ['Grind the batter', 'Grind the moong with the green chilies, ginger, cumin and salt, adding about 150 ml water little by little, to a smooth batter like thick dosa batter: it should coat a spoon and spread slowly. No fermentation is needed; you can cook right away.'],
    ['Heat the tawa right', 'Heat an iron tawa or non-stick pan on medium-high until a sprinkle of water sizzles away in 2 seconds. Wipe with an oiled cloth or half an onion. Lower the heat to medium.'],
    ['Spread thin', 'Pour a ladle of batter in the centre and spread it outward in quick circles with the back of the ladle into a thin round. Sprinkle a spoon of chopped onion over the top and press it lightly so it sticks.', 0, 'If the batter sticks and will not spread, the pan is too hot: sprinkle water, wipe and wait 30 seconds.'],
    ['Crisp it', 'Drizzle ½ tsp oil around the edge and over the top. Cook 2 to 3 minutes until the underside is golden and crisp and the edges lift away from the pan. Flip for 30 seconds if you like it softer, or fold it straight away.', 3],
    ['Serve hot', 'Serve at once with allam pachadi (ginger chutney) and upma for the famous "MLA pesarattu", or with coconut chutney. Wipe the pan with the oiled cloth between pesarattus.'],
  ],
  te: {
    name: 'పెసరట్టు',
    desc: 'ప్రోటీన్ నిండిన ఆంధ్రా పెసలు అట్టు, కరకరలాడుతూ, పులియబెట్టాల్సిన అవసరం లేదు.',
    steps: [
      ['పెసలు నానబెట్టండి', 'పచ్చ పెసలు కడిగి 6 గంటలు లేదా రాత్రంతా నానబెట్టండి; వేళ్ళతో నొక్కితే గింజ సులువుగా విడిపోవాలి. నీళ్ళు వంపేయండి.'],
      ['పిండి రుబ్బండి', 'పెసలు, పచ్చిమిర్చి, అల్లం, జీలకర్ర, ఉప్పు వేసి సుమారు 150 మి.లీ నీళ్ళు కొద్ది కొద్దిగా కలుపుతూ దోసె పిండిలా మెత్తగా రుబ్బండి: గరిటెకు అంటుకుని నెమ్మదిగా పరుచుకోవాలి. పులియబెట్టాల్సిన పని లేదు; వెంటనే వేయవచ్చు.'],
      ['పెనం సరిగ్గా వేడి చేయండి', 'ఇనుప పెనం మీడియం-హై మంటపై వేడి చేయండి; నీళ్ళు చల్లితే 2 సెకన్లలో చుయ్యిమని ఆవిరవ్వాలి. నూనె బట్ట లేదా సగం ఉల్లిపాయతో తుడవండి. మంట మీడియంకు తగ్గించండి.'],
      ['పలుచగా పరచండి', 'మధ్యలో ఒక గరిటె పిండి పోసి, గరిటె వెనుక భాగంతో గుండ్రంగా బయటకు త్వరగా పరచండి. పైన తరిగిన ఉల్లిపాయ చల్లి, అంటుకునేలా మెల్లగా నొక్కండి.', 'పిండి అంటుకుని పరుచుకోకపోతే పెనం బాగా వేడిగా ఉంది: నీళ్ళు చల్లి, తుడిచి 30 సెకన్లు ఆగండి.'],
      ['కరకరలాడించండి', 'అంచుల చుట్టూ, పైన అర చెంచా నూనె చిలకరించండి. కింద బంగారు రంగు వచ్చి కరకరలాడే వరకు, అంచులు పెనం నుండి లేచే వరకు 2-3 నిమిషాలు కాల్చండి. మెత్తగా కావాలంటే 30 సెకన్లు తిప్పండి, లేదా వెంటనే మడవండి.'],
      ['వేడిగా వడ్డించండి', 'అల్లం పచ్చడి, ఉప్మాతో ("ఎం.ఎల్.ఏ. పెసరట్టు") లేదా కొబ్బరి చట్నీతో వెంటనే వడ్డించండి. ప్రతి అట్టు మధ్య పెనాన్ని నూనె బట్టతో తుడవండి.'],
    ],
  },
});

DD.detail('masala-dosa', {
  steps: [
    ['Soak', 'Rinse the rice 3 times and soak it in one bowl. Rinse the urad dal, fenugreek and chana dal and soak them together in another bowl. Soak both 5 to 6 hours.', 0],
    ['Grind fluffy', 'Grind the urad dal mix with ice-cold water added a spoon at a time for 10 to 15 minutes (in a mixer, in short bursts so it does not heat up) until light, fluffy and almost doubled; a drop should float in water. Grind the rice to a fine, slightly grainy paste. Mix both with the salt using your hand for 2 minutes.', 0, 'Mixing by hand adds natural microbes and warmth that help fermentation.'],
    ['Ferment', '[[ferment|Ferment]] covered loosely in a warm place for 8 to 12 hours, until it has risen to nearly double, is full of bubbles and smells pleasantly sour. In cold weather, keep it in the oven with only the light on. Stir gently and thin a portion with water until it pours like thick cream.', 0],
    ['Make the potato masala', 'Heat the oil, add the mustard seeds and urad dal; when the seeds pop and the dal is golden, add the curry leaves, onion, green chilies and ginger. Cook 4 minutes until the onion is soft. Add the turmeric and salt, then the potatoes and 4 tbsp water. Mix, crushing a few potatoes, for 2 minutes until it holds together but is still moist.', 6],
    ['Make the chutney', 'Grind the coconut, roasted chana, green chili, ginger and salt with about 100 ml water to a slightly textured chutney. Pour over a [[tadka]] of mustard seeds and curry leaves fried in the oil.'],
    ['Heat and wipe the tawa', 'Heat an iron tawa on medium-high until a sprinkle of water sizzles off in 2 seconds. Wipe it with half an onion dipped in oil: this seasons the pan so the dosa releases.', 0, 'If the batter sticks and will not spread, the tawa is too hot: sprinkle water, wipe and wait.'],
    ['Spread in a spiral', 'Pour a ladle of batter in the centre and immediately spread it in a spiral from the centre outward with the back of the ladle, pressing lightly, into a thin, even circle. Work quickly: the batter sets in seconds.'],
    ['Crisp, fill and fold', 'Drizzle ½ tsp oil around the edge and over the top. Cook 2 minutes without flipping until the underside is deep golden and the edges curl up. Put 3 tbsp potato masala on one half, fold over and serve at once with the chutney and sambar.', 2],
  ],
  te: {
    name: 'మసాలా దోసె',
    desc: 'పులియబెట్టిన బియ్యం-మినప్పప్పు పిండితో పెద్ద, కాగితంలా పలుచని, కరకరలాడే దోసె, లోపల ఆలూ మసాలా, కొబ్బరి చట్నీతో.',
    steps: [
      ['నానబెట్టండి', 'బియ్యాన్ని 3 సార్లు కడిగి ఒక గిన్నెలో నానబెట్టండి. మినప్పప్పు, మెంతులు, శనగపప్పు కడిగి మరో గిన్నెలో నానబెట్టండి. రెండూ 5-6 గంటలు.'],
      ['మెత్తగా, పొంగేలా రుబ్బండి', 'మినప్పప్పు మిశ్రమాన్ని చెంచా చెంచా చల్లని నీళ్ళు కలుపుతూ 10-15 నిమిషాలు రుబ్బండి (మిక్సీ వేడెక్కకుండా ఆపి ఆపి), తేలికగా, పొంగి దాదాపు రెట్టింపు అవ్వాలి; చుక్క నీటిలో వేస్తే తేలాలి. బియ్యాన్ని మెత్తగా, కొంచెం గరుకుగా రుబ్బండి. రెండూ ఉప్పుతో కలిపి చేత్తో 2 నిమిషాలు కలపండి.', 'చేత్తో కలిపితే చేతి వెచ్చదనం పిండి పులవడానికి సహాయపడుతుంది.'],
      ['పులియబెట్టండి', 'వదులుగా మూత పెట్టి వెచ్చని చోట 8-12 గంటలు [[ferment|పులియబెట్టండి]]; దాదాపు రెట్టింపు పొంగి, బుడగలతో, కమ్మని పుల్లని వాసన రావాలి. చలికాలంలో లైట్ మాత్రమే వేసిన ఓవెన్‌లో ఉంచండి. మెల్లగా కలిపి, కొంత పిండిని చిక్కని క్రీమ్‌లా పోసేంత నీళ్ళతో పలుచన చేయండి.'],
      ['ఆలూ మసాలా', 'నూనె వేడి చేసి ఆవాలు, మినప్పప్పు వేయండి; ఆవాలు చిటపటలాడి పప్పు బంగారు రంగు రాగానే కరివేపాకు, ఉల్లిపాయ, పచ్చిమిర్చి, అల్లం వేసి ఉల్లిపాయ మెత్తబడే వరకు 4 నిమిషాలు వేయించండి. పసుపు, ఉప్పు, తర్వాత ఆలుగడ్డలు, 4 టేబుల్ స్పూన్ల నీళ్ళు వేసి, కొన్ని ముక్కలు నలుపుతూ 2 నిమిషాలు కలపండి; ముద్దగా కలిసి ఉండాలి కానీ పొడిగా ఉండకూడదు.'],
      ['చట్నీ చేయండి', 'కొబ్బరి, పుట్నాల పప్పు, పచ్చిమిర్చి, అల్లం, ఉప్పు సుమారు 100 మి.లీ నీళ్ళతో కొంచెం గరుకుగా రుబ్బండి. నూనెలో ఆవాలు, కరివేపాకు [[tadka|తాలింపు]] వేసి పైన పోయండి.'],
      ['పెనం వేడి చేసి తుడవండి', 'ఇనుప పెనాన్ని మీడియం-హై మంటపై వేడి చేయండి; నీళ్ళు చల్లితే 2 సెకన్లలో ఆవిరవ్వాలి. నూనెలో ముంచిన సగం ఉల్లిపాయతో తుడవండి: దోసె అంటుకోకుండా వస్తుంది.', 'పిండి అంటుకుని పరుచుకోకపోతే పెనం బాగా వేడిగా ఉంది: నీళ్ళు చల్లి, తుడిచి ఆగండి.'],
      ['గుండ్రంగా పరచండి', 'మధ్యలో గరిటెడు పిండి పోసి వెంటనే గరిటె వెనుక భాగంతో మధ్య నుండి బయటకు గుండ్రంగా తిప్పుతూ, మెల్లగా నొక్కుతూ పలుచని, సమానమైన దోసెగా పరచండి. త్వరగా చేయాలి: పిండి క్షణాల్లో గట్టిపడుతుంది.'],
      ['కాల్చి, నింపి, మడవండి', 'అంచుల చుట్టూ, పైన అర చెంచా నూనె చిలకరించండి. తిప్పకుండా 2 నిమిషాలు కాల్చండి; కింద ముదురు బంగారు రంగు వచ్చి అంచులు పైకి లేవాలి. ఒక వైపు 3 టేబుల్ స్పూన్ల ఆలూ మసాలా పెట్టి మడిచి, చట్నీ, సాంబారుతో వెంటనే వడ్డించండి.'],
    ],
  },
});

DD.detail('idli', {
  steps: [
    ['Soak separately', 'Rinse the rice 3 times and soak it. Rinse the urad dal and soak it with the fenugreek in a separate bowl. Soak both for 6 hours.'],
    ['Grind the urad fluffy', 'Grind the urad dal with ice-cold water added little by little for 12 to 15 minutes (wet grinder) or in short bursts in a mixer, until very light, white and fluffy and nearly doubled in volume. A drop should float in a bowl of water.', 0, 'Fluffy urad dal batter is the secret to soft idlis. If it sinks, grind longer.'],
    ['Grind the rice and mix', 'Grind the rice slightly coarse, like fine semolina (rava). Mix both batters with the salt using your hand for 2 minutes. The batter should be thick: it falls from a spoon in a slow ribbon.'],
    ['Ferment', '[[ferment|Ferment]] covered loosely in a warm place for 8 to 12 hours until it has doubled, looks spongy and bubbly, and smells mildly sour. Do not stir it hard afterwards: you knock out the air.', 0],
    ['Steam', 'Bring 3 cm of water to a boil in the idli steamer. Grease the moulds and fill each three-quarters with batter, scooping gently from the top. [[steam|Steam]] covered on medium-high for 10 to 12 minutes, until the tops are shiny and puffed and a toothpick comes out clean.', 12],
    ['Rest and unmould', 'Switch off and rest 2 minutes. Dip a spoon in water and slide it around each idli to lift it out.', 2],
    ['Make the chutney', 'Grind the coconut, roasted chana, green chili and salt with about 100 ml water. Pour over a [[tadka]] of mustard seeds and curry leaves fried in the oil. Serve the idlis hot with chutney and sambar.'],
  ],
  te: {
    name: 'ఇడ్లీ, కొబ్బరి చట్నీ',
    desc: 'మెత్తగా, దూదిలా ఆవిరిపై ఉడికిన బియ్యం-మినప్పప్పు ఇడ్లీలు. ప్రపంచంలోనే అత్యంత ఆరోగ్యకరమైన టిఫిన్లలో ఒకటి.',
    steps: [
      ['విడివిడిగా నానబెట్టండి', 'బియ్యాన్ని 3 సార్లు కడిగి నానబెట్టండి. మినప్పప్పును కడిగి మెంతులతో కలిపి మరో గిన్నెలో నానబెట్టండి. రెండూ 6 గంటలు.'],
      ['మినప్పప్పు పొంగేలా రుబ్బండి', 'మినప్పప్పును చల్లని నీళ్ళు కొద్ది కొద్దిగా కలుపుతూ గ్రైండర్‌లో 12-15 నిమిషాలు (లేదా మిక్సీలో ఆపి ఆపి) రుబ్బండి; తెల్లగా, తేలికగా, దాదాపు రెట్టింపు పొంగాలి. చుక్క పిండి నీటిలో వేస్తే తేలాలి.', 'మెత్తని ఇడ్లీ రహస్యం పొంగిన మినప్పిండే. మునిగిపోతే ఇంకా రుబ్బండి.'],
      ['బియ్యం రుబ్బి కలపండి', 'బియ్యాన్ని బొంబాయి రవ్వలా కొంచెం గరుకుగా రుబ్బండి. రెండు పిండ్లు ఉప్పుతో చేత్తో 2 నిమిషాలు కలపండి. పిండి చిక్కగా ఉండాలి: చెంచా నుండి నెమ్మదిగా రిబ్బన్‌లా పడాలి.'],
      ['పులియబెట్టండి', 'వదులుగా మూత పెట్టి వెచ్చని చోట 8-12 గంటలు [[ferment|పులియబెట్టండి]]; రెట్టింపై, స్పాంజిలా బుడగలతో, కొంచెం పుల్లని వాసన రావాలి. తర్వాత గట్టిగా కలపకండి: గాలి పోతుంది.'],
      ['ఆవిరిపై ఉడికించండి', 'ఇడ్లీ పాత్రలో 3 సెం.మీ నీళ్ళు మరిగించండి. పళ్ళాలకు నూనె రాసి, పైనుంచి మెల్లగా పిండి తీసి ప్రతి గుంటను మూడొంతులు నింపండి. మూత పెట్టి మీడియం-హై మంటపై 10-12 నిమిషాలు [[steam|ఆవిరిపై ఉడికించండి]]; పైభాగం మెరుస్తూ పొంగి, పుల్ల గుచ్చితే అంటకుండా రావాలి.'],
      ['ఆగి తీయండి', 'స్టవ్ ఆపి 2 నిమిషాలు ఆగండి. చెంచాను నీటిలో ముంచి ఇడ్లీ చుట్టూ తిప్పి తీయండి.'],
      ['చట్నీ చేయండి', 'కొబ్బరి, పుట్నాల పప్పు, పచ్చిమిర్చి, ఉప్పు సుమారు 100 మి.లీ నీళ్ళతో రుబ్బండి. నూనెలో ఆవాలు, కరివేపాకు [[tadka|తాలింపు]] పెట్టి పోయండి. వేడి ఇడ్లీలను చట్నీ, సాంబారుతో వడ్డించండి.'],
    ],
  },
});

DD.detail('upma', {
  steps: [
    ['Roast the rava', '[[toast|Dry-roast]] the semolina in a wide pan on medium for 4 to 5 minutes, stirring constantly, until it smells nutty and feels light and sandy, and only a few grains turn pale cream. Tip it onto a plate.', 5, 'This is the key step. Roasted rava never turns lumpy or sticky.'],
    ['Put the water on', 'Heat the water in a kettle or small pan so it is boiling when you need it. Cold water added to the pan makes lumpy upma.'],
    ['Make the tadka', 'Heat the oil in the same pan. Add the mustard seeds; when they pop, add the urad dal, chana dal and cashews and fry until golden, about 1 minute. Add the curry leaves, onion, green chilies and ginger and cook 3 minutes until the onion is soft.', 4],
    ['Cook the vegetables', 'Add the vegetables and stir 2 minutes. Pour in the hot water and salt and bring to a rolling boil. Taste the water: it should be slightly saltier than you like, because the rava absorbs it.', 3],
    ['Add the rava in a stream', 'Turn the heat to low. Pour the rava in a thin stream with one hand while stirring constantly with the other. Within a minute it thickens into a soft mass that pulls away from the pan.', 0, 'Slow pouring plus constant stirring = no lumps. If lumps form, press them against the pan with the spatula.'],
    ['Steam and fluff', 'Cover and cook on the lowest heat for 3 minutes so the grains swell. Uncover, add the lemon juice and fluff with a fork. Upma firms up as it cools, so serve hot, soft and slightly loose.', 3],
  ],
  te: {
    name: 'ఉప్మా',
    desc: 'ఆవాలు, కరివేపాకు, అల్లం, కూరగాయలతో బొంబాయి రవ్వ ఉప్మా. 20 నిమిషాల్లో టిఫిన్.',
    steps: [
      ['రవ్వ వేయించండి', 'వెడల్పాటి బాణలిలో రవ్వను మీడియం మంటపై కలుపుతూ 4-5 నిమిషాలు [[toast|నూనె లేకుండా వేయించండి]]; కమ్మని వాసన వచ్చి, ఇసుకలా తేలికగా అనిపించాలి, కొన్ని రవ్వలు మాత్రమే లేత క్రీమ్ రంగుకు రావాలి. పళ్ళెంలోకి తీయండి.', 'ఇదే ముఖ్యమైన దశ. వేయించిన రవ్వ ఎప్పుడూ ఉండలు కట్టదు, ముద్దవ్వదు.'],
      ['నీళ్ళు మరిగించండి', 'అవసరమైనప్పుడు మరుగుతూ ఉండేలా నీళ్ళను వేరే గిన్నెలో వేడి చేయండి. చల్లని నీళ్ళు పోస్తే ఉప్మా ఉండలు కడుతుంది.'],
      ['తాలింపు వేయండి', 'అదే బాణలిలో నూనె వేడి చేయండి. ఆవాలు చిటపటలాడాక మినప్పప్పు, శనగపప్పు, జీడిపప్పు వేసి బంగారు రంగు వచ్చే వరకు 1 నిమిషం వేయించండి. కరివేపాకు, ఉల్లిపాయ, పచ్చిమిర్చి, అల్లం వేసి ఉల్లిపాయ మెత్తబడే వరకు 3 నిమిషాలు వేయించండి.'],
      ['కూరగాయలు ఉడికించండి', 'కూరగాయలు వేసి 2 నిమిషాలు కలపండి. వేడి నీళ్ళు, ఉప్పు వేసి బాగా మరిగించండి. నీళ్ళ రుచి చూడండి: రవ్వ పీల్చుకుంటుంది కాబట్టి కొంచెం ఉప్పగా ఉండాలి.'],
      ['రవ్వ ధారగా పోయండి', 'మంట తగ్గించండి. ఒక చేత్తో రవ్వను సన్నని ధారగా పోస్తూ మరో చేత్తో ఆపకుండా కలపండి. నిమిషంలో చిక్కబడి బాణలి నుండి విడిపోయే మెత్తని ముద్దగా అవుతుంది.', 'నెమ్మదిగా పోయడం + ఆపకుండా కలపడం = ఉండలు ఉండవు. ఉండలు వస్తే గరిటెతో బాణలికి నొక్కి నలపండి.'],
      ['మగ్గించి కలపండి', 'మూత పెట్టి అతి సన్న మంటపై 3 నిమిషాలు మగ్గనివ్వండి, రవ్వ ఉబ్బుతుంది. మూత తీసి నిమ్మరసం వేసి ఫోర్క్‌తో విడదీయండి. చల్లారితే గట్టిపడుతుంది, అందుకే వేడిగా, మెత్తగా వడ్డించండి.'],
    ],
  },
});

DD.detail('chana-masala', {
  steps: [
    ['Temper the cumin', 'Heat the oil in a heavy pot on medium-high. Add the cumin seeds and bay leaf; when they sizzle and the cumin darkens one shade (about 20 seconds), that is your [[tadka]].'],
    ['Brown the onions deeply', 'Add the onions and a pinch of the salt. Cook 10 to 12 minutes, stirring every minute, until deep golden brown all over. If they start to catch, add a spoon of water and scrape the bottom.', 12, 'Properly browned onions are the foundation of North Indian curries. Pale onions give a pale, flat gravy.'],
    ['Aromatics', 'Add the ginger, garlic and green chili and cook 1 minute, stirring, until the sharp raw smell softens.', 1],
    ['Bloom the spices', 'Lower the heat. Add the coriander, cumin, turmeric and chili powder with 2 tbsp water and stir 30 seconds to [[bloom]] them. The water stops ground spices from burning.'],
    ['Cook the masala', 'Add the tomatoes and the rest of the salt. Cook 6 to 8 minutes on medium, stirring often, until the masala turns thick and jammy, darkens, and oil separates at the edges ([[bhuna]]).', 8],
    ['Simmer the chickpeas', 'Add the chickpeas and water and bring to a boil. [[simmer|Simmer]] uncovered 12 to 15 minutes. Mash a handful of chickpeas against the side of the pot: their starch thickens the gravy so it clings.', 15],
    ['Finish', 'Stir in the garam masala and amchur and simmer 1 more minute. [[season|Taste]] and adjust salt and sourness: it should be tangy and spicy. Top with coriander. Serve with rice, roti or bhature.'],
  ],
  te: {
    name: 'చనా మసాలా (శనగల కూర)',
    desc: 'పుల్లని, మసాలా ఉల్లి-టమాటా గ్రేవీలో కాబూలీ శనగలు: పంజాబ్ ప్రతి రోజు ఇష్టపడే కూర.',
    steps: [
      ['జీలకర్ర తాలింపు', 'మందపాటి గిన్నెలో నూనె మీడియం-హై మంటపై వేడి చేయండి. జీలకర్ర, బిర్యానీ ఆకు వేయండి; చిటపటలాడి జీలకర్ర ఒక ఛాయ ముదురుగా మారగానే (సుమారు 20 సెకన్లు) మీ [[tadka|తాలింపు]] సిద్ధం.'],
      ['ఉల్లిపాయలు బాగా ఎర్రగా వేయించండి', 'ఉల్లిపాయలు, చిటికెడు ఉప్పు వేయండి. ప్రతి నిమిషం కలుపుతూ 10-12 నిమిషాలు ముదురు బంగారు గోధుమ రంగు వచ్చే వరకు వేయించండి. అడుగు అంటుకుంటుంటే చెంచా నీళ్ళు పోసి గీకండి.', 'బాగా ఎర్రగా వేగిన ఉల్లిపాయలే ఉత్తర భారత కూరలకు పునాది. తెల్లగా ఉంటే గ్రేవీ చప్పగా ఉంటుంది.'],
      ['అల్లం వెల్లుల్లి', 'అల్లం, వెల్లుల్లి, పచ్చిమిర్చి వేసి ఘాటైన పచ్చి వాసన తగ్గే వరకు 1 నిమిషం కలపండి.'],
      ['పొడులు వేయించండి', 'మంట తగ్గించండి. ధనియాల పొడి, జీలకర్ర పొడి, పసుపు, కారం 2 టేబుల్ స్పూన్ల నీళ్ళతో వేసి 30 సెకన్లు [[bloom|వేయించండి]]. నీళ్ళు పొడులు మాడకుండా కాపాడతాయి.'],
      ['మసాలా ఉడికించండి', 'టమాటాలు, మిగతా ఉప్పు వేయండి. మీడియం మంటపై తరచూ కలుపుతూ 6-8 నిమిషాలు ఉడికించండి; మసాలా జామ్‌లా చిక్కబడి, ముదురు రంగుకు మారి, అంచుల్లో నూనె విడిపోవాలి ([[bhuna|భునా]]).'],
      ['శనగలు ఉడికించండి', 'శనగలు, నీళ్ళు వేసి మరిగించండి. మూత లేకుండా 12-15 నిమిషాలు [[simmer|ఉడికించండి]]. గుప్పెడు శనగలను గిన్నె పక్కకు నొక్కి నలపండి: వాటి పిండి గ్రేవీని చిక్కగా చేస్తుంది.'],
      ['చివరి మెరుగులు', 'గరం మసాలా, ఆమ్‌చూర్ కలిపి మరో నిమిషం ఉడికించండి. [[season|రుచి చూసి]] ఉప్పు, పులుపు సరిచేయండి: పుల్లగా, కారంగా ఉండాలి. కొత్తిమీర చల్లి అన్నం, రొట్టె లేదా భటూరేతో వడ్డించండి.'],
    ],
  },
});

DD.detail('palak-paneer', {
  steps: [
    ['Blanch and shock the spinach', 'Wash the spinach well in two changes of water (grit hides at the stems). Drop it into a pot of boiling salted water for exactly 1 minute, until just wilted and bright green, then lift it straight into a bowl of ice water. [[blanch|Blanching]] and shocking locks in the colour.', 1, 'Over-boiled spinach turns olive brown and tastes metallic.'],
    ['Blend', 'Squeeze the spinach lightly and blend it with the green chilies and 3 tbsp of the ice water into a smooth, bright puree.'],
    ['Fry and soak the paneer', 'Fry the paneer cubes in 1 tbsp ghee on medium until golden on two or three sides, about 3 minutes. Drop them into a bowl of warm salted water while you make the sauce: this keeps them soft.', 3],
    ['Build the base', 'Heat the remaining ghee, add the cumin seeds and let them sizzle 15 seconds. Add the onion and cook 7 minutes until golden. Add the ginger-garlic paste for 1 minute, then the tomato, coriander and turmeric, and cook 4 minutes until the tomato is soft and the masala looks glossy.', 12],
    ['Add the spinach', 'Add the spinach puree and salt and [[simmer]] gently for only 3 to 4 minutes, stirring. Add a splash of water if it is too thick: it should coat the spoon.', 4, 'Do not cook longer: the colour dulls fast.'],
    ['Finish', 'Add the drained paneer, garam masala, crushed kasuri methi and cream, and warm through 2 minutes. Stir in the lemon juice off the heat and [[season]] with salt.', 2],
  ],
  te: {
    name: 'పాలక్ పనీర్',
    desc: 'ముదురు పచ్చని, తేలికపాటి మసాలా పాలకూర సాస్‌లో బంగారు రంగు పనీర్ ముక్కలు.',
    steps: [
      ['పాలకూర ఉడికించి చల్లార్చండి', 'పాలకూరను రెండు సార్లు నీళ్ళు మార్చి బాగా కడగండి (కాడల దగ్గర మట్టి ఉంటుంది). ఉప్పు వేసి మరుగుతున్న నీళ్ళలో సరిగ్గా 1 నిమిషం వేసి, వాడి పచ్చగా మారగానే వెంటనే ఐస్ నీళ్ళలో వేయండి. ఇలా [[blanch|ఉడికించి చల్లార్చడం]] రంగును కాపాడుతుంది.', 'ఎక్కువ ఉడికిస్తే పాలకూర నల్లబడి లోహపు రుచి వస్తుంది.'],
      ['మిక్సీ పట్టండి', 'పాలకూరను కొద్దిగా పిండి, పచ్చిమిర్చి, 3 టేబుల్ స్పూన్ల ఐస్ నీళ్ళతో మెత్తని పచ్చని గుజ్జుగా మిక్సీ పట్టండి.'],
      ['పనీర్ వేయించి నానబెట్టండి', '1 టేబుల్ స్పూన్ నెయ్యిలో పనీర్ ముక్కలను మీడియం మంటపై 2-3 వైపులా బంగారు రంగు వచ్చే వరకు 3 నిమిషాలు వేయించండి. సాస్ తయారయ్యే వరకు ఉప్పు వేసిన గోరువెచ్చని నీళ్ళలో ఉంచండి: మెత్తగా ఉంటాయి.'],
      ['బేస్ తయారీ', 'మిగతా నెయ్యి వేడి చేసి జీలకర్ర 15 సెకన్లు చిటపటలాడనివ్వండి. ఉల్లిపాయ వేసి 7 నిమిషాలు బంగారు రంగు వచ్చే వరకు వేయించండి. అల్లం-వెల్లుల్లి ముద్ద 1 నిమిషం, తర్వాత టమాటా, ధనియాల పొడి, పసుపు వేసి టమాటా మెత్తబడి మసాలా నిగనిగలాడే వరకు 4 నిమిషాలు ఉడికించండి.'],
      ['పాలకూర గుజ్జు వేయండి', 'పాలకూర గుజ్జు, ఉప్పు వేసి కలుపుతూ 3-4 నిమిషాలు మాత్రమే [[simmer|సన్న మంటపై ఉడికించండి]]. చిక్కగా ఉంటే కొన్ని నీళ్ళు పోయండి: గరిటెకు పూతలా అంటాలి.', 'ఇంకా ఎక్కువసేపు ఉడికించకండి: రంగు త్వరగా మసకబారుతుంది.'],
      ['చివరి మెరుగులు', 'నీళ్ళు ఒంపిన పనీర్, గరం మసాలా, నలిపిన కసూరి మేథీ, క్రీమ్ వేసి 2 నిమిషాలు వేడి చేయండి. స్టవ్ ఆపి నిమ్మరసం కలిపి [[season|ఉప్పు సరిచూడండి]].'],
    ],
  },
});

DD.detail('curd-rice', {
  steps: [
    ['Mash the rice while warm', 'Mash the warm, soft rice with the back of a ladle until creamy with only a few whole grains. Warm rice mashes smoothly; cold rice stays lumpy.'],
    ['Cool and add curd', 'Let it cool until just warm to the touch (hot rice makes the curd sour and split). Mix in the yogurt, milk and salt until creamy and loose. The milk keeps it from turning sour and stiff as it sits.', 0, 'Make it a little looser than you want: curd rice thickens as it stands.'],
    ['Make the tadka', 'Heat the oil, add the mustard seeds and wait until they pop, then the urad dal until golden. Add the curry leaves, green chili and ginger and stir 15 seconds ([[tadka]]).'],
    ['Pour and serve', 'Let the tadka cool for 30 seconds, then pour it over the rice and mix. Top with pomegranate or grapes. Serve cool or at room temperature, with a pickle on the side.'],
  ],
  te: {
    name: 'పెరుగన్నం (దద్దోజనం)',
    desc: 'ఆవాలు, కరివేపాకు, అల్లం, పచ్చిమిర్చి తాలింపుతో చల్లని పెరుగు అన్నం.',
    steps: [
      ['వేడిగా ఉన్నప్పుడే మెదపండి', 'మెత్తని వేడి అన్నాన్ని గరిటె వెనుక భాగంతో కొన్ని మెతుకులు మాత్రమే మిగిలేలా క్రీమీగా మెదపండి. వేడి అన్నం మెత్తగా నలుగుతుంది; చల్లని అన్నం ముద్దలుగా ఉంటుంది.'],
      ['చల్లార్చి పెరుగు కలపండి', 'చేతికి గోరువెచ్చగా తగిలేంత చల్లారనివ్వండి (వేడి అన్నంలో పెరుగు పుల్లబడి విరుగుతుంది). పెరుగు, పాలు, ఉప్పు వేసి క్రీమీగా, వదులుగా కలపండి. పాలు వేయడం వల్ల పెట్టి ఉంచినా పుల్లబడదు, గట్టిపడదు.', 'కావలసిన దానికంటే కొంచెం వదులుగా కలపండి: పెట్టి ఉంచితే చిక్కబడుతుంది.'],
      ['తాలింపు వేయండి', 'నూనె వేడి చేసి ఆవాలు చిటపటలాడనివ్వండి, తర్వాత మినప్పప్పు బంగారు రంగు వరకు. కరివేపాకు, పచ్చిమిర్చి, అల్లం వేసి 15 సెకన్లు కలపండి ([[tadka|తాలింపు]]).'],
      ['పోసి వడ్డించండి', 'తాలింపు 30 సెకన్లు చల్లారనిచ్చి అన్నంపై పోసి కలపండి. పైన దానిమ్మ గింజలు లేదా ద్రాక్ష వేయండి. చల్లగా లేదా గది ఉష్ణోగ్రతలో, పక్కన ఊరగాయతో వడ్డించండి.'],
    ],
  },
});

DD.detail('lemon-rice', {
  steps: [
    ['Loosen the rice', 'Spread the cooled rice on a plate and gently break up any clumps with your fingers so each grain is separate. Leftover rice from the fridge works best: freshly cooked rice breaks and turns mushy.'],
    ['Fry the tadka', 'Heat the oil in a wide pan on medium. Add the mustard seeds and wait until they pop fully. Add the chana dal, urad dal and peanuts and fry, stirring, about 2 minutes until the dals are golden and the peanuts crunchy ([[tadka]]).', 2],
    ['Aromatics and turmeric', 'Add the dried chilies, green chilies, curry leaves, ginger and asafoetida and fry 30 seconds until the leaves crisp. Add the turmeric and stir 5 seconds: it turns the oil golden.'],
    ['Toss the rice', 'Turn off the heat. Add the rice and salt and fold gently with a flat spatula, lifting from the bottom, until every grain is evenly yellow.'],
    ['Add lemon off the heat', 'Pour over the lemon juice, fold again and [[season|taste]]: it should be clearly tangy and salty. Rest 10 minutes, covered, so the rice soaks up the flavour.', 10, 'Adding lemon off the heat keeps it fresh; cooked lemon juice turns bitter.'],
  ],
  te: {
    name: 'నిమ్మకాయ పులిహోర',
    desc: 'ఆవాలు, వేరుశనగ, కరివేపాకు, పసుపు తాలింపుతో, పుష్కలంగా నిమ్మరసంతో అన్నం.',
    steps: [
      ['అన్నం విడదీయండి', 'చల్లారిన అన్నాన్ని పళ్ళెంలో పరిచి ముద్దలను వేళ్ళతో మెల్లగా విడదీయండి, మెతుకులు విడివిడిగా ఉండాలి. ఫ్రిజ్‌లోని మిగిలిన అన్నం బాగా పనిచేస్తుంది: అప్పుడే వండిన అన్నం విరిగి ముద్దవుతుంది.'],
      ['తాలింపు వేయించండి', 'వెడల్పాటి బాణలిలో నూనె మీడియం మంటపై వేడి చేయండి. ఆవాలు వేసి పూర్తిగా చిటపటలాడనివ్వండి. శనగపప్పు, మినప్పప్పు, వేరుశనగ వేసి పప్పులు బంగారు రంగు, పల్లీలు కరకరలాడే వరకు సుమారు 2 నిమిషాలు వేయించండి ([[tadka|తాలింపు]]).'],
      ['పోపు, పసుపు', 'ఎండుమిర్చి, పచ్చిమిర్చి, కరివేపాకు, అల్లం, ఇంగువ వేసి ఆకులు కరకరలాడే వరకు 30 సెకన్లు వేయించండి. పసుపు వేసి 5 సెకన్లు కలపండి: నూనె బంగారు రంగుకు మారుతుంది.'],
      ['అన్నం కలపండి', 'స్టవ్ ఆపండి. అన్నం, ఉప్పు వేసి వెడల్పాటి గరిటెతో అడుగు నుండి ఎత్తుతూ మెతుకులన్నీ సమానంగా పసుపు రంగు వచ్చే వరకు మెల్లగా కలపండి.'],
      ['స్టవ్ ఆపాక నిమ్మరసం', 'నిమ్మరసం పోసి మళ్ళీ కలపండి, [[season|రుచి చూడండి]]: స్పష్టంగా పుల్లగా, ఉప్పగా ఉండాలి. మూత పెట్టి 10 నిమిషాలు ఉంచండి, అన్నం రుచిని పీల్చుకుంటుంది.', 'స్టవ్ ఆపాక నిమ్మరసం వేస్తే తాజాగా ఉంటుంది; ఉడికిస్తే చేదెక్కుతుంది.'],
    ],
  },
});

DD.detail('tomato-pappu', {
  steps: [
    ['Rinse and cook', 'Rinse the toor dal 3 times. Put it in a pressure cooker with the tomatoes, green chilies, onion, turmeric and water. Cook 4 whistles on medium, then let the pressure drop on its own. On the stove: simmer covered 35 to 40 minutes until the dal is completely soft.', 15],
    ['Mash and season', 'Open the cooker and mash everything well with a pappu guthi (wooden masher) or a whisk, until the dal and tomatoes are one smooth, slightly textured mass. Add the salt and tamarind and [[simmer]] 3 minutes; add a little hot water if it is thicker than a pourable porridge.', 3, 'Pappu should be thick but still fall from the ladle; it thickens as it cools.'],
    ['Garlic tadka', 'Heat the ghee in a small pan. Add the mustard seeds and wait until they pop, then the cumin. Add the crushed garlic and dried chilies and fry 1 minute until the garlic is golden at the edges. Add the curry leaves and hing for 10 seconds ([[tadka]]).', 2],
    ['Pour and serve', 'Pour the sizzling tadka over the pappu, add coriander and stir half of it in. Serve with hot rice, a spoon of ghee and avakaya or a fry on the side.'],
  ],
  te: {
    name: 'టమాటా పప్పు',
    desc: 'ఆంధ్రా రోజువారీ పప్పు: కందిపప్పు, పుష్కలంగా టమాటాలు, పచ్చిమిర్చి, వెల్లుల్లి పోపుతో.',
    steps: [
      ['కడిగి ఉడికించండి', 'కందిపప్పును 3 సార్లు కడగండి. టమాటాలు, పచ్చిమిర్చి, ఉల్లిపాయ, పసుపు, నీళ్ళతో కుక్కర్‌లో వేసి మీడియం మంటపై 4 విజిల్స్ రానివ్వండి, ప్రెషర్ దానంతట అదే పోనివ్వండి. స్టవ్‌పై అయితే మూత పెట్టి 35-40 నిమిషాలు పప్పు పూర్తిగా మెత్తబడే వరకు ఉడికించండి.'],
      ['మెదిపి ఉప్పు వేయండి', 'కుక్కర్ తెరిచి పప్పు గుత్తితో పప్పు, టమాటాలు ఒకటిగా కలిసి మెత్తగా అయ్యే వరకు బాగా మెదపండి. ఉప్పు, చింతపండు వేసి 3 నిమిషాలు [[simmer|ఉడికించండి]]; పోసేంత జావ కంటే చిక్కగా ఉంటే కొంచెం వేడి నీళ్ళు పోయండి.', 'పప్పు చిక్కగా ఉండాలి కానీ గరిటె నుండి జారాలి; చల్లారితే ఇంకా చిక్కబడుతుంది.'],
      ['వెల్లుల్లి పోపు', 'చిన్న బాణలిలో నెయ్యి వేడి చేయండి. ఆవాలు చిటపటలాడాక జీలకర్ర వేయండి. దంచిన వెల్లుల్లి, ఎండుమిర్చి వేసి వెల్లుల్లి అంచులు బంగారు రంగు వచ్చే వరకు 1 నిమిషం వేయించండి. కరివేపాకు, ఇంగువ 10 సెకన్లు ([[tadka|పోపు]]).'],
      ['పోసి వడ్డించండి', 'చిటపటలాడే పోపును పప్పుపై పోసి, కొత్తిమీర వేసి సగం కలపండి. వేడి అన్నం, చెంచా నెయ్యి, పక్కన ఆవకాయ లేదా వేపుడుతో వడ్డించండి.'],
    ],
  },
});

DD.detail('gutti-vankaya', {
  steps: [
    ['Prepare the brinjals', 'Wash the brinjals. Keeping the stems on, cut a deep cross from the bottom up to about 1 cm from the stem, so the four quarters stay joined. Drop them into salted water so they do not darken while you make the stuffing.'],
    ['Roast the stuffing spices', 'Dry-[[toast]] the peanuts on medium-low for 4 minutes until spotted brown; add the sesame, coconut, coriander and cumin and roast 2 more minutes until the sesame pops and the coconut is golden. Roast slowly: burnt sesame turns the whole curry bitter.', 6],
    ['Grind the paste', 'Cool the spices, then grind them to a powder. Add the onion, garlic, chili powder, tamarind, jaggery, turmeric and salt and grind to a thick, coarse paste without water (or 1 to 2 tbsp only).'],
    ['Stuff', 'Drain and pat the brinjals dry. Open each one gently and press the paste generously into the cuts with your fingers. Keep the leftover paste.'],
    ['Cook the brinjals in oil', 'Heat the oil in a wide, heavy pan. Pop the mustard seeds, add the curry leaves, then lay the brinjals in one layer. Cover and cook on low for 10 minutes, turning them gently every 3 minutes, until the skins wrinkle and soften.', 10, 'Low heat and a lid: the brinjals steam in the oil without burning.'],
    ['Braise in the masala', 'Add the leftover paste mixed with the water and [[braise]] covered on low for 12 to 15 minutes, stirring gently once or twice, until the brinjals are meltingly soft (a knife slides in with no resistance) and oil separates from the thick masala. Scatter coriander and serve with rice or roti.', 15],
  ],
  te: {
    name: 'గుత్తి వంకాయ కూర',
    desc: 'వేయించిన పల్లీలు, నువ్వులు, కొబ్బరి, మసాలా ముద్దతో నింపిన చిన్న వంకాయలు, వెన్నలా మెత్తబడే వరకు ఉడికించినవి.',
    steps: [
      ['వంకాయలు సిద్ధం చేయండి', 'వంకాయలు కడగండి. తొడిమలు ఉంచి, కింది నుండి తొడిమకు 1 సెం.మీ వరకు లోతుగా అడ్డంగా (+ ఆకారంలో) కోయండి, నాలుగు భాగాలూ కలిసి ఉండాలి. మసాలా తయారయ్యే వరకు నల్లబడకుండా ఉప్పు నీళ్ళలో వేయండి.'],
      ['మసాలా దినుసులు వేయించండి', 'పల్లీలను సన్న-మీడియం మంటపై 4 నిమిషాలు మచ్చలు వచ్చే వరకు నూనె లేకుండా [[toast|వేయించండి]]; నువ్వులు, కొబ్బరి, ధనియాలు, జీలకర్ర వేసి నువ్వులు చిటపటలాడి కొబ్బరి బంగారు రంగు వచ్చే వరకు మరో 2 నిమిషాలు వేయించండి. నెమ్మదిగా వేయించండి: నువ్వులు మాడితే కూర మొత్తం చేదవుతుంది.'],
      ['ముద్ద రుబ్బండి', 'దినుసులు చల్లారాక పొడి చేయండి. ఉల్లిపాయ, వెల్లుల్లి, కారం, చింతపండు, బెల్లం, పసుపు, ఉప్పు వేసి నీళ్ళు లేకుండా (లేదా 1-2 టేబుల్ స్పూన్లు మాత్రమే) చిక్కని, గరుకు ముద్దగా రుబ్బండి.'],
      ['కూరండి', 'వంకాయల నీళ్ళు ఒంపి తుడవండి. ప్రతిదాన్ని మెల్లగా తెరిచి వేళ్ళతో మసాలా ముద్దను నిండుగా కూరండి. మిగిలిన ముద్దను పక్కన ఉంచండి.'],
      ['నూనెలో మగ్గించండి', 'వెడల్పాటి మందపాటి బాణలిలో నూనె వేడి చేయండి. ఆవాలు చిటపటలాడాక కరివేపాకు వేసి, వంకాయలను ఒకే వరుసలో పేర్చండి. మూత పెట్టి సన్న మంటపై 10 నిమిషాలు, ప్రతి 3 నిమిషాలకు మెల్లగా తిప్పుతూ, తొక్కలు ముడుతలు పడి మెత్తబడే వరకు మగ్గించండి.', 'సన్న మంట, మూత: వంకాయలు మాడకుండా నూనెలో ఆవిరిపై మగ్గుతాయి.'],
      ['మసాలాలో ఉడికించండి', 'మిగిలిన ముద్దను నీళ్ళతో కలిపి వేసి, మూత పెట్టి సన్న మంటపై 12-15 నిమిషాలు ఒకటి రెండు సార్లు మెల్లగా కలుపుతూ [[braise|ఉడికించండి]]; వంకాయలు వెన్నలా మెత్తబడి (కత్తి సులువుగా దిగాలి), చిక్కని మసాలా నుండి నూనె విడిపోవాలి. కొత్తిమీర చల్లి అన్నం లేదా రొట్టెతో వడ్డించండి.'],
    ],
  },
});

DD.detail('veg-biryani', {
  steps: [
    ['Marinate', '[[marinate|Marinate]] the vegetables and paneer with the yogurt, ginger-garlic paste, biryani masala, chili powder, turmeric, salt, half the mint and coriander, and half the fried onions. Mix well and leave 30 minutes.', 30],
    ['Soak the rice', 'Meanwhile, [[wash-rice|wash]] the basmati gently 4 to 5 times until the water runs almost clear, then soak it 30 minutes. Soaked grains cook evenly and grow long instead of breaking.', 0],
    ['Cook the vegetable layer', 'Heat 2 tbsp ghee in a heavy, wide pot. Add the marinated vegetables, spread them out and cook covered on medium for 10 minutes, stirring once, until half-cooked and the masala thickens. This becomes the bottom layer.', 10],
    ['Parboil the rice', 'Bring the 3 litres of water to a rolling boil with the salt and whole spices. Add the drained rice and boil 5 to 6 minutes until 70% done: a grain should break into 2 or 3 pieces between your fingers and still have a firm white centre. Drain at once.', 5, 'The water must taste salty like the sea: this is the only chance to season the rice.'],
    ['Layer', 'Spread the hot rice evenly over the vegetables without pressing it down. Drizzle over the saffron milk, the remaining ghee and the kewra, and scatter the rest of the fried onions and mint.'],
    ['Seal and cook on dum', 'Cover the pot tightly with foil and the lid (or seal the edge with a rope of dough). Cook on high 3 minutes until you hear steam, then set the pot on a tawa over the lowest heat for 20 minutes: [[dum]]. The trapped steam finishes the rice and carries the aroma through.', 20],
    ['Rest and serve', 'Switch off and rest 10 minutes without opening. Open at the table and serve by scooping deep from the side, so every plate gets white and saffron rice, vegetables and onions. Serve with raita and salan.', 10],
  ],
  te: {
    name: 'వెజ్ దమ్ బిర్యానీ',
    desc: 'కుంకుమపువ్వు, పుదీనా, వేయించిన ఉల్లిపాయలతో బాస్మతి, మసాలా కూరగాయల పొరలు, దమ్‌పై ఉడికించినవి.',
    steps: [
      ['మారినేట్ చేయండి', 'కూరగాయలు, పనీర్‌ను పెరుగు, అల్లం-వెల్లుల్లి ముద్ద, బిర్యానీ మసాలా, కారం, పసుపు, ఉప్పు, సగం పుదీనా-కొత్తిమీర, సగం వేయించిన ఉల్లిపాయలతో [[marinate|కలిపి]] 30 నిమిషాలు ఉంచండి.'],
      ['బియ్యం నానబెట్టండి', 'ఈలోగా బాస్మతి బియ్యాన్ని నీళ్ళు దాదాపు తేటగా వచ్చే వరకు 4-5 సార్లు మెల్లగా [[wash-rice|కడిగి]] 30 నిమిషాలు నానబెట్టండి. నానిన బియ్యం సమానంగా ఉడికి, విరగకుండా పొడవుగా అవుతుంది.'],
      ['కూరగాయల పొర', 'మందపాటి వెడల్పాటి గిన్నెలో 2 టేబుల్ స్పూన్ల నెయ్యి వేడి చేయండి. మారినేట్ చేసిన కూరగాయలు సమానంగా పరిచి, మూత పెట్టి మీడియం మంటపై ఒకసారి కలుపుతూ 10 నిమిషాలు సగం ఉడికి మసాలా చిక్కబడే వరకు ఉడికించండి. ఇదే అడుగు పొర.'],
      ['బియ్యం సగం ఉడికించండి', '3 లీటర్ల నీళ్ళను ఉప్పు, మసాలా దినుసులతో బాగా మరిగించండి. నానిన బియ్యం వేసి 5-6 నిమిషాలు 70% ఉడికించండి: మెతుకు వేళ్ళ మధ్య 2-3 ముక్కలుగా విరిగి, మధ్యలో గట్టిగా తెల్లగా ఉండాలి. వెంటనే వార్చండి.', 'నీళ్ళు సముద్రపు నీళ్ళలా ఉప్పగా ఉండాలి: బియ్యానికి ఉప్పు పట్టే ఒకే అవకాశం ఇదే.'],
      ['పొరలుగా పేర్చండి', 'వేడి అన్నాన్ని నొక్కకుండా కూరగాయలపై సమానంగా పరచండి. పైన కుంకుమపువ్వు పాలు, మిగతా నెయ్యి, కేవ్డా చల్లి, మిగిలిన వేయించిన ఉల్లిపాయలు, పుదీనా వేయండి.'],
      ['మూసి దమ్ పెట్టండి', 'గిన్నెను ఫాయిల్, మూతతో గట్టిగా మూయండి (లేదా అంచుకు పిండి తాడుతో సీల్ చేయండి). ఆవిరి శబ్దం వినిపించే వరకు పెద్ద మంటపై 3 నిమిషాలు, తర్వాత పెనంపై పెట్టి అతి సన్న మంటపై 20 నిమిషాలు: [[dum|దమ్]]. లోపల బంధించిన ఆవిరి అన్నాన్ని పూర్తిగా ఉడికించి సువాసనను అంతటా వ్యాపింపజేస్తుంది.'],
      ['ఆగి వడ్డించండి', 'స్టవ్ ఆపి తెరవకుండా 10 నిమిషాలు ఉంచండి. టేబుల్ వద్ద తెరిచి, ప్రతి ప్లేట్‌లో తెల్ల, కుంకుమ రంగు అన్నం, కూరగాయలు, ఉల్లిపాయలు వచ్చేలా పక్క నుండి లోతుగా తీసి వడ్డించండి. రైతా, సాలన్‌తో వడ్డించండి.'],
    ],
  },
});
