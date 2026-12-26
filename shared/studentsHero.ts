import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export type { ContentLang };

export const STUDENTS_HERO_LANGUAGES = HOME_INTRO_LANGUAGES;

export interface StudentsHeroText {
  eyebrow: string;
  title1: string;
  title2: string;
  p1: string;
  p2: string;
  imageLabel: string;
}

export interface StudentsHeroOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  p1?: string;
  p2?: string;
  imageLabel?: string;
}

export type StudentsHeroOverrides = Partial<Record<ContentLang, StudentsHeroOverride>>;

export const studentsHeroDefaults: Record<ContentLang, StudentsHeroText> = {
  en: {
    eyebrow: 'Our Students',
    title1: 'Our Students Come from',
    title2: 'Different Districts Across Nepal',
    p1: "Tharlam Manjushree School is home to young monks from different parts of Nepal. According to our current records, our students come from 21 districts, with Sindhupalchok District contributing the largest number, with 18 students from different villages. Other students come from districts including Okhaldhunga, Dolpa, Kavrepalanchok, Makwanpur, and many others.",
    p2: "Each student brings a unique background, culture, and tradition from their home community. Together, they form a diverse monastic community united by education, Buddhist teachings, compassion, and wisdom.",
    imageLabel: 'Our Students',
  },
  ne: {
    eyebrow: 'हाम्रा विद्यार्थीहरू',
    title1: 'हाम्रा विद्यार्थीहरू',
    title2: 'नेपालका विभिन्न जिल्लाहरूबाट आउँछन्',
    p1: 'थार्लम मञ्जुश्री विद्यालय नेपालका विभिन्न भागका युवा भिक्षुहरूको घर हो। हाम्रो हालको अभिलेख अनुसार, हाम्रा विद्यार्थीहरू २१ जिल्लाबाट आउँछन्, जसमा सिन्धुपाल्चोक जिल्लाको सबैभन्दा ठूलो संख्या छ, विभिन्न गाउँका १८ विद्यार्थीहरू। अन्य विद्यार्थीहरू ओखलढुंगा, डोल्पा, काभ्रेपलाञ्चोक, मकवानपुर र अन्य धेरै जिल्लाहरूबाट आउँछन्।',
    p2: 'प्रत्येक विद्यार्थीले आफ्नो गृह समुदायबाट एक अद्वितीय पृष्ठभूमि, संस्कृति र परम्परा ल्याउँछ। सँगै, उनीहरूले शिक्षा, बौद्ध शिक्षा, करुणा र ज्ञानद्वारा एकजुट विविध गुम्बा समुदाय गठन गर्छन्।',
    imageLabel: 'हाम्रा विद्यार्थीहरू',
  },
  bo: {
    eyebrow: 'ང་ཚོའི་སློབ་མ།',
    title1: 'ང་ཚོའི་སློབ་མ་ཚོ་ནི་',
    title2: 'བལ་ཡུལ་གྱི་རྫོང་ཁག་སྣ་ཚོགས་ནས་ཡོང་བ་ཡིན།',
    p1: 'ཐར་ལམ་མཉཛུཤྲཱི་སློབ་གྲྭ་ནི་བལ་ཡུལ་གྱི་ས་ཁུལ་སྣ་ཚོགས་ནས་ཡོང་བའི་གཞོན་ནུའི་དགོན་པའི་སློབ་མ་ཚོའི་གནས་ཡིན། ང་ཚོའི་ད་ལྟའི་ཐོ་ཁོངས་ལྟར་ན། ང་ཚོའི་སློབ་མ་ཚོ་ནི་རྫོང་ཁག་༢༡ནས་ཡོང་བ་ཡིན་པ་དང་། སིན་དུ་པལ་ཆོག་རྫོང་ཁག་ནས་གྲངས་ཀ་མང་ཤོས་ཡོང་བ་སྟེ་གྲོང་ཚོ་སྣ་ཚོགས་ནས་སློབ་མ་༡༨ཡོད། སློབ་མ་གཞན་ཚོ་ནི་ཨོ་ཁལ་དུང་ག་དང་། ཌོལ་པ། ཀ་བྲེ་པ་ལ་ཆོག མ་ཀ་ཝན་པུར་སོགས་རྫོང་ཁག་སྣ་ཚོགས་ནས་ཡོང་བ་ཡིན།',
    p2: 'སློབ་མ་རེ་རེས་རང་གི་གྲོང་ཚོའི་རྒྱབ་ལྗོངས་དང་། རིག་གནས། སྲོལ་རྒྱུན་བཅས་ཁྱད་པར་བ་ཞིག་ཁྱེར་ཡོང་གི་ཡོད། མཉམ་དུ་ཁོང་ཚོས་ཤེས་ཡོན་དང་། སངས་རྒྱས་ཀྱི་བསྟན་པ། སྙིང་རྗེ། ཤེས་རབ་བཅས་ཀྱིས་མཐུན་སྒྲིལ་བའི་དགོན་པའི་སྤྱི་ཚོགས་སྣ་ཚོགས་ཤིག་གྲུབ་ཡོད།',
    imageLabel: 'ང་ཚོའི་སློབ་མ།',
  },
};







// ─────────────────────────────────────────────────────────────────────────────
// Students Hero Image (Shared across languages)
// ─────────────────────────────────────────────────────────────────────────────
