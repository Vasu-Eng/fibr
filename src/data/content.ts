import { FaqItem, MealOption, NutritionRow } from '../types';

export const GENERATED_IMAGES = {
  heroBottle: '/src/assets/images/hero_fibr_bottle_1795985161015.jpg',
  thaliPairing: '/src/assets/images/thali_bottle_pairing_1795985161090.jpg',
  aboutLifestyle: '/src/assets/images/about_lifestyle_thali_1795985162195.jpg',
  founderPortrait: '/src/assets/images/founder_portrait_1795985162079.jpg',
} as const;

export const NUTRITION_ROWS: NutritionRow[] = [
  { nutrient: 'Energy', per100ml: '~3.0 kcal', per500ml: '~15.0 kcal' },
  { nutrient: 'Protein', per100ml: '0 g', per500ml: '0 g' },
  { nutrient: 'Carbohydrate', per100ml: '0 g', per500ml: '0 g' },
  { nutrient: 'Total Sugars', per100ml: '0 g', per500ml: '0 g', indented: true },
  { nutrient: 'Added Sugars', per100ml: '0 g', per500ml: '0 g', indented: true },
  { nutrient: 'Dietary Fibre (Soluble)', per100ml: '1.5 g', per500ml: '7.5 g', highlighted: true },
  { nutrient: 'Total Fat', per100ml: '0 g', per500ml: '0 g' },
  { nutrient: 'Sodium', per100ml: '<1 mg', per500ml: '<5 mg' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-fibr',
    question: 'What exactly is FIBR?',
    questionHi: 'FIBR असल में क्या है?',
    answer:
      'FIBR is a transparent, water-based functional beverage infused with 7.5g of soluble corn-derived resistant dextrin fibre per 500ml bottle. It is engineered to bridge India’s daily dietary fibre deficit without powders, pills, or taste changes.',
    answerHi:
      'FIBR एक पारदर्शी, पानी-आधारित फंक्शनल पेय है जिसमें प्रत्येक 500ml बोतल में 7.5 ग्राम घुलनशील कॉर्न-व्युत्पन्न रेसिस्टेंट डेक्सट्रिन फाइबर होता है।',
  },
  {
    id: 'taste',
    question: 'What does FIBR taste like?',
    questionHi: 'FIBR का स्वाद कैसा होता है?',
    answer:
      'It tastes just like fresh, pure packaged water. It has zero sweetness, zero sourness, zero flavourings, and no thick or viscous mouthfeel. If blindfolded, you would assume you are drinking pure mineral water.',
    answerHi:
      'इसका स्वाद बिल्कुल ताजे, शुद्ध पैकेज्ड पानी जैसा है। इसमें शून्य मिठास, शून्य खट्टापन, शून्य फ्लेवर और कोई गाढ़ापन नहीं है।',
  },
  {
    id: 'dosage',
    question: 'How much should I drink each day?',
    questionHi: 'मुझे प्रतिदिन कितना पीना चाहिए?',
    answer:
      'We strictly recommend one 500ml bottle per day, preferably consumed with your primary meal (such as lunch or dinner). Advisory: Excess consumption beyond recommended dosage may cause mild loose motions as your gut flora adjusts.',
    answerHi:
      'हम प्रतिदिन एक 500ml बोतल पीने की सलाह देते हैं, जिसे दोपहर या रात के मुख्य भोजन के साथ पीना सबसे बेहतर है।',
  },
  {
    id: 'medicine',
    question: 'Is FIBR a medicine or weight loss cure?',
    questionHi: 'क्या FIBR कोई दवा या वजन घटाने का इलाज है?',
    answer:
      'No. FIBR makes absolutely no medicinal, fat-burning, or disease prevention claims. It is categorized strictly as a functional food/beverage intended to supplement natural dietary fibre intake for healthy adults.',
    answerHi:
      'नहीं। FIBR कोई औषधीय दावा नहीं करता। यह स्वस्थ वयस्कों के लिए दैनिक फाइबर की कमी पूरी करने वाला एक फंक्शनल पेय है।',
  },
  {
    id: 'launch-date',
    question: 'When does FIBR officially launch?',
    questionHi: 'FIBR आधिकारिक रूप से कब लॉन्च होगा?',
    answer:
      'Commercial dispatch begins next month. Waitlist participants will receive private 72-hour early access alongside our complimentary 3-day introductory discovery pack.',
    answerHi:
      'वाणिज्यिक डिस्पैच अगले महीने शुरू होगा। वेटलिस्ट सदस्यों को 72 घंटे पहले प्राइवेट एक्सेस और 3-दिन का ट्रायल पैक मिलेगा।',
  },
  {
    id: 'availability',
    question: 'Where will it be available for purchase?',
    questionHi: 'यह कहाँ खरीदने के लिए उपलब्ध होगा?',
    answer:
      'FIBR will debut exclusively direct-to-consumer on our website, followed swiftly by select gourmet grocers and 10-minute quick-commerce hubs in Ahmedabad and Mumbai, rolling into Bengaluru and Delhi NCR soon after.',
    answerHi:
      'FIBR सबसे पहले हमारी वेबसाइट पर और उसके बाद अहमदाबाद और मुंबई के चुनिंदा ग्रॉसर्स व क्विक-कॉमर्स हब पर उपलब्ध होगा।',
  },
];

export const MEAL_OPTIONS: MealOption[] = [
  {
    id: 'thali',
    label: 'Rice & Dal Thali',
    labelHi: 'चावल और दाल थाली',
    carbs: '45g carbs',
    fibre: 4.2,
    deficit: 'Deficit: -11g',
    spike: 'High Glycemic Spike',
    outcomeNote: 'Smooth',
  },
  {
    id: 'biryani',
    label: 'Paneer Biryani',
    labelHi: 'पनीर बिरयानी',
    carbs: '52g carbs',
    fibre: 3.5,
    deficit: 'Deficit: -11.5g',
    spike: 'Very High Glycemic Spike',
    outcomeNote: 'Smoothed',
  },
  {
    id: 'roti',
    label: 'Roti & Sabzi',
    labelHi: 'रोटी और सब्ज़ी',
    carbs: '38g carbs',
    fibre: 5.1,
    deficit: 'Deficit: -9.9g',
    spike: 'Moderate Glycemic Spike',
    outcomeNote: 'Optimal',
  },
];

export const CITY_PILLS = [
  { name: 'Ahmedabad', tag: 'Launch Hub', active: true },
  { name: 'Mumbai', tag: 'Batch 01', active: true },
  { name: 'Bengaluru', tag: 'Phase 02', active: false },
  { name: 'Delhi NCR', tag: 'Phase 02', active: false },
  { name: 'Pune & Hyderabad', tag: 'Phase 02', active: false },
];

export const UI_COPY = {
  en: {
    navHow: 'How it works',
    navIngredients: 'Ingredients',
    navFaq: 'FAQ',
    navAbout: 'About',
    navContact: 'Contact',
    joinWaitlist: 'Join Waitlist',
    announcementLeft: 'Phase 01 Allocation · First production batch limited to 10,000 bottles',
    announcementRight: 'Urban India Nutrition Study 2024',
    reserveAllocation: 'Reserve Allocation',
    heroKicker: "Pre-Launch · India's First Soluble Fibre Water",
    heroTitleLine1: 'Water, with a',
    heroTitleLine2: 'little extra.',
    heroSub:
      '7.5 g of soluble dietary fibre in every 500ml bottle. Zero sugar. Zero aftertaste. Looks and drinks just like pure spring water—designed to balance everyday Indian meals with quiet ease.',
    heroPrimaryCta: 'Join the Waitlist',
    heroSecondaryCta: 'How it works',
    heroLaunchNote: 'Launching first in Ahmedabad & Mumbai',
    heroLaunchingSoon: 'Launching Soon',
    simpleKicker: 'Effortless Ingestion',
    simpleTitle: 'Simple by design.',
    howKicker: 'Habit Architecture',
    howTitle: 'How it integrates into your day.',
    howSub:
      'No messy powders to stir, no gritty husk textures, and no complex morning rituals. Seamless nutrition alongside authentic Indian meals.',
    ingredientsKicker: 'Radical Transparency',
    ingredientsTitle: 'Only two clean ingredients. Nothing concealed.',
    whyKicker: 'The Nutritional Gap',
    whyTitle: '90% of urban Indians consume under half their required fibre.',
    originKicker: 'Inspiration & Origin',
    originTitle: "Born from Tokyo's Tokuho culture. Formulated for Indian plates.",
    tractionKicker: 'Pre-Launch Demand',
    tractionTitle: 'Coming soon to Ahmedabad, Mumbai, Bengaluru & Delhi NCR.',
    waitlistKicker: 'Priority Batch Access',
    waitlistTitle: 'Join the FIBR Waitlist',
    faqKicker: 'Clarifications & Facts',
    faqTitle: 'Frequently Asked Questions',
    aboutHeroKicker: 'The FIBR Origin & Philosophy',
    aboutHeroTitle: 'Rethinking the Most Fundamental Habit.',
    contactHeroKicker: 'Direct Relations & Institutional Partnerships',
    contactHeroTitle: 'Get in Touch',
  },
  hi: {
    navHow: 'यह कैसे काम करता है',
    navIngredients: 'सामग्री',
    navFaq: 'सवाल-जवाब',
    navAbout: 'हमारे बारे में',
    navContact: 'संपर्क',
    joinWaitlist: 'वेटलिस्ट से जुड़ें',
    announcementLeft: 'फेज़ 01 आवंटन · पहला बैच 10,000 बोतलों तक सीमित',
    announcementRight: 'शहरी भारत पोषण अध्ययन 2024',
    reserveAllocation: 'आवंटन सुरक्षित करें',
    heroKicker: 'प्री-लॉन्च · भारत का पहला घुलनशील फाइबर पानी',
    heroTitleLine1: 'पानी, थोड़ा',
    heroTitleLine2: 'और बेहतर।',
    heroSub:
      'हर 500ml बोतल में 7.5 ग्राम घुलनशील डाइटरी फाइबर। शून्य चीनी। शून्य स्वाद बदलाव। बिल्कुल शुद्ध पानी जैसा स्वाद—रोजमर्रा के भारतीय भोजन को संतुलित करने के लिए डिज़ाइन किया गया।',
    heroPrimaryCta: 'वेटलिस्ट में शामिल हों',
    heroSecondaryCta: 'यह कैसे काम करता है',
    heroLaunchNote: 'सबसे पहले अहमदाबाद और मुंबई में लॉन्च',
    heroLaunchingSoon: 'जल्द आ रहा है',
    simpleKicker: 'सहज उपयोग',
    simpleTitle: 'सरल डिज़ाइन।',
    howKicker: 'दैनिक आदत',
    howTitle: 'यह आपके दिन में कैसे शामिल होता है।',
    howSub:
      'कोई पाउडर घोलने की झंझट नहीं, कोई किरकिरापन नहीं। आपके रोज के भारतीय भोजन के साथ सहज पोषण।',
    ingredientsKicker: 'पूर्ण पारदर्शिता',
    ingredientsTitle: 'केवल दो शुद्ध सामग्री। कुछ भी छिपा नहीं।',
    whyKicker: 'पोषण की कमी',
    whyTitle: '90% शहरी भारतीय आवश्यक फाइबर का आधा भी नहीं लेते।',
    originKicker: 'प्रेरणा और उद्गम',
    originTitle: 'टोक्यो की टोकुहो संस्कृति से प्रेरित। भारतीय थाली के लिए तैयार।',
    tractionKicker: 'प्री-लॉन्च मांग',
    tractionTitle: 'अहमदाबाद, मुंबई, बेंगलुरु और दिल्ली एनसीआर में जल्द आ रहा है।',
    waitlistKicker: 'प्राथमिकता बैच एक्सेस',
    waitlistTitle: 'FIBR वेटलिस्ट से जुड़ें',
    faqKicker: 'स्पष्टीकरण और तथ्य',
    faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
    aboutHeroKicker: 'FIBR की शुरुआत और दर्शन',
    aboutHeroTitle: 'सबसे बुनियादी आदत पर एक नया विचार।',
    contactHeroKicker: 'सीधा संपर्क और साझेदारी',
    contactHeroTitle: 'संपर्क करें',
  },
} as const;
