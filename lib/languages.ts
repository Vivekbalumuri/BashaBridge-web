export interface GreetingSample {
  native: string;
  transliteration: string;
  meaning: string;
  context: string;
  speechLang: string;
}

export interface DravidianLanguage {
  id: 'telugu' | 'tamil' | 'malayalam' | 'kannada';
  name: string;
  nativeName: string;
  tagline: string;
  description: string;
  scriptFamily: string;
  speakers: string;
  classicalStatus: string;
  originNote: string;
  regions: string[];
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  sampleCharacter: string;
  highlights: string[];
  greetings: GreetingSample[];
  literaryGem: {
    title: string;
    quoteNative: string;
    quoteTranslit: string;
    translation: string;
    author: string;
  };
}

export const SACRED_FOUR: DravidianLanguage[] = [
  {
    id: 'telugu',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    tagline: 'The Italian of the East; phonetic perfection.',
    description:
      'Celebrated for words that end in pure vowels (ajanta bhasha), Telugu flows with musical cadence. Its rounded curved script evolved for palm-leaf inscription and powers centuries of Carnatic music, poetry, and cinema.',
    scriptFamily: 'Telugu–Kannada Brahmic',
    speakers: '96M+ speakers worldwide',
    classicalStatus: 'Classical Language of India (2008)',
    originNote: 'Flourished under the Satavahana, Kakatiya, and Vijayanagara dynasties.',
    regions: ['Andhra Pradesh', 'Telangana', 'Global Diaspora'],
    accentColor: '#C2410C',
    accentBg: '#FFF7ED',
    accentBorder: '#FDBA74',
    sampleCharacter: 'అ',
    highlights: [
      'Vowel-ending cadence ideal for Carnatic compositions',
      'Highly phonetic orthography — spoken as written',
      'Rich literary tradition from Nannaya to modern cinema',
      'Expressive honorifics that honor family elders',
    ],
    greetings: [
      {
        native: 'నమస్కారం',
        transliteration: 'Namaskāram',
        meaning: 'Respectful hello / greetings',
        context: 'Universal & polite',
        speechLang: 'te-IN',
      },
      {
        native: 'మీరు ఎలా ఉన్నారు?',
        transliteration: 'Mīru elā unnāru?',
        meaning: 'How are you? (formal)',
        context: 'Elders & new acquaintances',
        speechLang: 'te-IN',
      },
      {
        native: 'ధన్యవాదాలు',
        transliteration: 'Dhanyavādālu',
        meaning: 'Thank you',
        context: 'Formal gratitude',
        speechLang: 'te-IN',
      },
      {
        native: 'బాగుంది',
        transliteration: 'Bāgundi',
        meaning: 'It is good / wonderful',
        context: 'Everyday conversation',
        speechLang: 'te-IN',
      },
    ],
    literaryGem: {
      title: 'Tribute to Telugu',
      quoteNative: 'దేశ భాషలందు తెలుగు లెస్స',
      quoteTranslit: 'Dēśa bhāṣalandu Telugu lessa',
      translation: 'Among the languages of the land, Telugu is the finest.',
      author: 'Sri Krishnadevaraya, Amuktamalyada',
    },
  },
  {
    id: 'tamil',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    tagline: "One of the world's longest-surviving classical languages.",
    description:
      'With an unbroken literary lineage spanning over two millennia from the Sangam era, Tamil preserves ancient poetic grammar alongside a vibrant modern voice spoken from Chennai to Singapore and Jaffna.',
    scriptFamily: 'Southern Brahmic (Tamil)',
    speakers: '85M+ speakers worldwide',
    classicalStatus: 'First Classical Language of India (2004)',
    originNote: 'Immortalized in the Sangam anthologies and the timeless Tirukkural.',
    regions: ['Tamil Nadu', 'Puducherry', 'Sri Lanka', 'Singapore', 'Malaysia'],
    accentColor: '#9A3412',
    accentBg: '#FEF3C7',
    accentBorder: '#FCD34D',
    sampleCharacter: 'அ',
    highlights: [
      'Distinct diglossia bridging poetic Senthamil & everyday Kodunthamil',
      'Compact 247-character syllabary built for crisp rhythm',
      'Home to the retroflex ழ (zha) sound prized by speakers',
      'Two thousand years of continuous classical literature',
    ],
    greetings: [
      {
        native: 'வணக்கம்',
        transliteration: 'Vaṇakkam',
        meaning: 'Respectful hello / welcome',
        context: 'Universal & warm',
        speechLang: 'ta-IN',
      },
      {
        native: 'எப்படி இருக்கீங்க?',
        transliteration: 'Eppaḍi irukkīṅga?',
        meaning: 'How are you?',
        context: 'Friendly polite',
        speechLang: 'ta-IN',
      },
      {
        native: 'நன்றி',
        transliteration: 'Naṉṟi',
        meaning: 'Thank you',
        context: 'Everyday & formal',
        speechLang: 'ta-IN',
      },
      {
        native: 'ரொம்ப நல்லா இருக்கு',
        transliteration: 'Romba nallā irukku',
        meaning: 'It is very good',
        context: 'Everyday conversation',
        speechLang: 'ta-IN',
      },
    ],
    literaryGem: {
      title: 'Purananuru 192',
      quoteNative: 'யாதும் ஊரே யாவரும் கேளிர்',
      quoteTranslit: 'Yādum ūrē yāvarum kēḷir',
      translation: 'To us, all towns are one; all people are our kin.',
      author: 'Kaniyan Pungundranar (Sangam Era)',
    },
  },
  {
    id: 'malayalam',
    name: 'Malayalam',
    nativeName: 'മലയാളം',
    tagline: 'Palindromic script with rich literary heritage.',
    description:
      'Known even by its palindromic name, Malayalam weaves deep Dravidian roots with classical Sanskrit resonance. Its graceful looping script mirrors the backwaters and rhythmic storytelling traditions of Kerala.',
    scriptFamily: 'Southern Brahmic (Grantha–Tigular)',
    speakers: '38M+ speakers worldwide',
    classicalStatus: 'Classical Language of India (2013)',
    originNote: 'Shaped by Kerala’s maritime spice trade, Kutiyattam, and folk ballads.',
    regions: ['Kerala', 'Lakshadweep', 'Mahé', 'Gulf & Global Diaspora'],
    accentColor: '#0F766E',
    accentBg: '#F0FDFA',
    accentBorder: '#5EEAD4',
    sampleCharacter: 'അ',
    highlights: [
      'A natural palindrome in both English and Malayalam script',
      'Largest inventory of Dravidian & Sanskrit phonetic distinctions',
      'Expressive agglutinative grammar for nuance and emotion',
      'Acclaimed heritage of poetry, theater, and contemporary film',
    ],
    greetings: [
      {
        native: 'നമസ്കാരം',
        transliteration: 'Namaskāram',
        meaning: 'Respectful hello',
        context: 'Universal & polite',
        speechLang: 'ml-IN',
      },
      {
        native: 'സുഖമാണോ?',
        transliteration: 'Sukhamāṇō?',
        meaning: 'Are you well?',
        context: 'Warm everyday check-in',
        speechLang: 'ml-IN',
      },
      {
        native: 'നന്ദി',
        transliteration: 'Nandi',
        meaning: 'Thank you',
        context: 'Everyday & formal',
        speechLang: 'ml-IN',
      },
      {
        native: 'വളരെ നല്ലത്',
        transliteration: 'Vaḷare nallathu',
        meaning: 'Very good',
        context: 'Appreciation & praise',
        speechLang: 'ml-IN',
      },
    ],
    literaryGem: {
      title: 'Blessing of Knowledge',
      quoteNative: 'വിദ്യയാ അമൃതമശ്നുതേ',
      quoteTranslit: 'Vidyayā amṛtamaśnutē',
      translation: 'Through wisdom and learning, one attains immortality.',
      author: 'Classical Kerala literary invocation',
    },
  },
  {
    id: 'kannada',
    name: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    tagline: 'Resplendent rounded script with ancient Dravidian roots.',
    description:
      'Bearing one of India’s oldest epigraphic records, Kannada is celebrated for its jewel-like circular script, poetic Vachana movement, and eight Jnanpith literary awards — the highest among South Indian languages.',
    scriptFamily: 'Telugu–Kannada Brahmic',
    speakers: '56M+ speakers worldwide',
    classicalStatus: 'Classical Language of India (2008)',
    originNote: 'Immortalized in the 9th-century Kavirajamarga and Basavanna’s Vachanas.',
    regions: ['Karnataka', 'Bordering Deccan regions', 'Global Diaspora'],
    accentColor: '#B45309',
    accentBg: '#FFFBEB',
    accentBorder: '#FCD34D',
    sampleCharacter: 'ಅ',
    highlights: [
      'Symmetric circular letterforms prized by calligraphers',
      'Home to 8 Jnanpith Award-winning literary masters',
      'Deep philosophical poetry from the 12th-century Vachanakaras',
      'Thriving tech and cultural heartland in Bengaluru & Mysuru',
    ],
    greetings: [
      {
        native: 'ನಮಸ್ಕಾರ',
        transliteration: 'Namaskāra',
        meaning: 'Respectful hello',
        context: 'Universal & polite',
        speechLang: 'kn-IN',
      },
      {
        native: 'ಹೇಗಿದ್ದೀರಾ?',
        transliteration: 'Hēgiddīrā?',
        meaning: 'How are you? (formal)',
        context: 'Elders & new friends',
        speechLang: 'kn-IN',
      },
      {
        native: 'ಧನ್ಯವಾದಗಳು',
        transliteration: 'Dhanyavādagaḷu',
        meaning: 'Thank you',
        context: 'Formal gratitude',
        speechLang: 'kn-IN',
      },
      {
        native: 'ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ',
        transliteration: 'Tumbā cennāgide',
        meaning: 'It is very nice / great',
        context: 'Everyday conversation',
        speechLang: 'kn-IN',
      },
    ],
    literaryGem: {
      title: 'Kavirajamarga (850 CE)',
      quoteNative: 'ಸಿರಿಗನ್ನಡಂ ಗೆಲ್ಗೆ, ಸಿರಿಗನ್ನಡಂ ಬಾಳ್ಗೆ',
      quoteTranslit: 'Sirigannaḍaṁ gelge, sirigannaḍaṁ bāḷge',
      translation: 'May prosperous Kannada triumph, may rich Kannada live forever.',
      author: 'Traditional Kannada invocation',
    },
  },
];
