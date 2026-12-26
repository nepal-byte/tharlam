import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export type { ContentLang };

export const PROGRAMS_ACADEMICS_LANGUAGES = HOME_INTRO_LANGUAGES;
export const SUBJECT_COUNT = 5;

export interface ProgramsAcademicsText {
  eyebrow: string;
  title1: string;
  title2: string;
  imageLabel: string;
  alignmentTitle: string;
  alignmentBody: string;
  subjectsTitle: string;
  subjectsIntro: string;
  subjectsItems: string[];
  teachingTitle: string;
  teachingBody: string;
}

export interface ProgramsAcademicsOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  imageLabel?: string;
  alignmentTitle?: string;
  alignmentBody?: string;
  subjectsTitle?: string;
  subjectsIntro?: string;
  subjectsItems?: (string | undefined)[];
  teachingTitle?: string;
  teachingBody?: string;
}

export type ProgramsAcademicsOverrides = Partial<Record<ContentLang, ProgramsAcademicsOverride>>;

export const programsAcademicsDefaults: Record<ContentLang, ProgramsAcademicsText> = {
  en: {
    eyebrow: 'Academic Excellence',
    title1: 'Rigorous Academic Foundation',
    title2: '& Classroom Learning.',
    imageLabel: 'Classroom Learning',
    alignmentTitle: 'National Curriculum Alignment',
    alignmentBody: 'We follow official national educational standards, ensuring our students receive a solid, recognized academic foundation. Our structured curriculum prepares them for higher education and competitive examinations while maintaining the highest academic standards.',
    subjectsTitle: 'Core Subjects Offered',
    subjectsIntro: 'Our comprehensive academic curriculum covers key learning areas to ensure well-rounded intellectual growth:',
    subjectsItems: [
      'Mathematics & Sciences',
      'Languages (English, Nepali, Tibetan)',
      'Social Studies & Humanities',
      'Computer Literacy & Technology',
      'Physical Education & Health',
    ],
    teachingTitle: 'Dedicated Teaching Approach',
    teachingBody: 'Our eight dedicated teachers bring years of classroom experience, employing engaging and supportive teaching methods tailored for every age level. Because of our tight-knit student community, every child receives individualized attention, encouraging guidance, and steady feedback to grow at their own pace.',
  },
  ne: {
    eyebrow: 'शैक्षिक उत्कृष्टता',
    title1: 'कठोर शैक्षिक जग',
    title2: 'र कक्षाकोठा सिकाइ।',
    imageLabel: 'कक्षाकोठा सिकाइ',
    alignmentTitle: 'राष्ट्रिय पाठ्यक्रम मिलान',
    alignmentBody: 'हामी आधिकारिक राष्ट्रिय शैक्षिक मापदण्डहरू पछ्याउँछौं, हाम्रा विद्यार्थीहरूले बलियो, मान्यता प्राप्त शैक्षिक जग प्राप्त गर्न सुनिश्चित गर्दै। हाम्रो संरचित पाठ्यक्रमले उनीहरूलाई उच्च शिक्षा र प्रतिस्पर्धात्मक परीक्षाहरूको लागि तयार गर्दछ।',
    subjectsTitle: 'प्रदान गरिने मुख्य विषयहरू',
    subjectsIntro: 'हाम्रो व्यापक शैक्षिक पाठ्यक्रमले सर्वाङ्गीण बौद्धिक विकास सुनिश्चित गर्न मुख्य सिकाइ क्षेत्रहरू समेट्छ:',
    subjectsItems: [
      'गणित र विज्ञान',
      'भाषाहरू (अंग्रेजी, नेपाली, तिब्बती)',
      'सामाजिक अध्ययन र मानविकी',
      'कम्प्युटर साक्षरता र प्रविधि',
      'शारीरिक शिक्षा र स्वास्थ्य',
    ],
    teachingTitle: 'समर्पित शिक्षण दृष्टिकोण',
    teachingBody: 'हाम्रा आठ समर्पित शिक्षकहरूले वर्षौंको कक्षाकोठा अनुभव ल्याउनुहुन्छ, प्रत्येक उमेर स्तरको लागि अनुकूलित आकर्षक र सहयोगी शिक्षण विधिहरू प्रयोग गर्दै। हाम्रो घनिष्ठ विद्यार्थी समुदायको कारण, प्रत्येक बालबालिकाले व्यक्तिगत ध्यान, प्रोत्साहन मार्गदर्शन र आफ्नै गतिमा बढ्न स्थिर प्रतिक्रिया प्राप्त गर्दछ।',
  },
  bo: {
    eyebrow: 'སློབ་གཉེར་ཕུལ་དུ་བྱུང་བ།',
    title1: 'སློབ་གཉེར་གྱི་རྨང་གཞི་དམ་པོ།',
    title2: 'དང་སློབ་ཁང་གི་སློབ་སྦྱོང་།',
    imageLabel: 'སློབ་ཁང་གི་སློབ་སྦྱོང་།',
    alignmentTitle: 'རྒྱལ་ཁབ་ཀྱི་སློབ་གཞི་དང་མཐུན་པ།',
    alignmentBody: 'ང་ཚོས་གཞུང་གི་སློབ་གཉེར་གྱི་ཚད་གཞི་ལ་བརྩི་སྲུང་བྱེད་པ་དང་། ང་ཚོའི་སློབ་མ་ཚོ་རྨང་གཞི་བརྟན་པོ་དང་ངོས་འཛིན་ཐོབ་པའི་སློབ་གཉེར་གྱི་རྨང་གཞི་ཐོབ་པར་ཁག་ཐེག་བྱེད། ང་ཚོའི་སྒྲིག་གཞི་ལྡན་པའི་སློབ་གཞིས་ཁོང་ཚོ་མཐོ་རིམ་སློབ་གསོ་དང་འགྲན་བསྡུར་གྱི་རྒྱུགས་སྤྲོད་ལ་གྲ་སྒྲིག་བྱེད།',
    subjectsTitle: 'མཁོ་སྤྲོད་བྱེད་པའི་གཙོ་བོའི་ཆོས་ཚན།',
    subjectsIntro: 'ང་ཚོའི་ཕྱོགས་ཡོངས་ནས་བསྡུས་པའི་སློབ་གཞིས་བློ་གྲོས་ཕྱོགས་ཡོངས་ནས་འཕེལ་རྒྱས་འགྲོ་བར་ཁག་ཐེག་བྱེད་པའི་སློབ་སྦྱོང་གི་ཁྱབ་ཁོངས་གཙོ་བོ་ཚུད་ཡོད།',
    subjectsItems: [
      'ཨང་རྩིས་དང་ཚན་རིག',
      'སྐད་ཡིག (དབྱིན་ཇི་དང་། བལ་པོ། བོད་ཡིག)',
      'སྤྱི་ཚོགས་སློབ་སྦྱོང་དང་མི་རིགས་ཀྱི་རིག་གནས།',
      'གློག་ཀླད་ཀྱི་ཤེས་ཡོན་དང་ལག་རྩལ།',
      'ལུས་པོའི་ཤེས་ཡོན་དང་བདེ་ཐང་།',
    ],
    teachingTitle: 'གོང་འཕེལ་གྱི་སློབ་སྟོན་ཐབས་ལམ།',
    teachingBody: 'ང་ཚོའི་དགེ་རྒན་བརྒྱད་ཀྱིས་ལོ་ངོ་མང་པོའི་སློབ་ཁང་གི་ཉམས་མྱོང་བཅས་ཏེ་ལོ་ཚད་རེ་རེའི་ཆེད་དུ་བཟོས་པའི་དོ་སྣང་འཕེལ་བ་དང་རྒྱབ་སྐྱོར་ཀྱི་སློབ་སྟོན་ཐབས་ལམ་བཀོལ་བཞིན་ཡོད། ང་ཚོའི་སློབ་མའི་སྤྱི་ཚོགས་དམ་ཟབ་ཡིན་པའི་རྐྱེན་གྱིས་བྱིས་པ་རེ་རེར་མི་སྒེར་གྱི་དོ་སྣང་དང་། སྐུལ་མའི་ལམ་སྟོན། རང་གི་གོམ་པ་ལྟར་འཚར་ལོངས་བྱེད་པའི་བརྟན་པོའི་བསམ་ཚུལ་བཅས་ཐོབ་ཀྱིན་ཡོད།',
  },
};







// ─────────────────────────────────────────────────────────────────────────────
// Programs Academics Image (Shared across languages)
// ─────────────────────────────────────────────────────────────────────────────
