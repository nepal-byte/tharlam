import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const ADMISSION_FORM_LANGUAGES = HOME_INTRO_LANGUAGES;
export const FAQ_COUNT = 5;
export const GRADE_KEYS = ['prePrimary', 'primary', 'secondary'] as const;

export interface FaqItem {
  q: string;
  a: string;
}

export interface AdmissionFormText {
  eyebrow: string;
  title: string;
  successTitle: string;
  successBody: string;
  formLabels: {
    studentName: string;
    age: string;
    grade: string;
    parentName: string;
    email: string;
    phone: string;
  };
  formPlaceholders: {
    studentName: string;
    age: string;
    grade: string;
    parentName: string;
    email: string;
    phone: string;
  };
  grades: Record<typeof GRADE_KEYS[number], string>;
  btnSubmit: string;
  faqTitle: string;
  faqItems: FaqItem[];
}

export interface AdmissionFormOverride {
  eyebrow?: string;
  title?: string;
  successTitle?: string;
  successBody?: string;
  formLabels?: Partial<AdmissionFormText['formLabels']>;
  formPlaceholders?: Partial<AdmissionFormText['formPlaceholders']>;
  grades?: Partial<AdmissionFormText['grades']>;
  btnSubmit?: string;
  faqTitle?: string;
  faqItems?: { q?: string; a?: string }[];
}

export type AdmissionFormOverrides = Partial<Record<ContentLang, AdmissionFormOverride>>;

export const admissionFormDefaults: Record<ContentLang, AdmissionFormText> = {
  en: {
    eyebrow: 'Apply Now',
    title: 'Submit Your Application',
    successTitle: 'Application submitted!',
    successBody: "We'll review your application and contact you soon.",
    formLabels: {
      studentName: 'Student Name',
      age: 'Age',
      grade: 'Grade Applying For',
      parentName: 'Parent/Guardian Name',
      email: 'Email',
      phone: 'Phone',
    },
    formPlaceholders: {
      studentName: 'Full name',
      age: 'Age',
      grade: 'Select grade',
      parentName: 'Parent name',
      email: 'your@email.com',
      phone: '+977 9800000000',
    },
    grades: {
      prePrimary: 'Pre-Primary',
      primary: 'Primary (1-5)',
      secondary: 'Secondary (6-10)',
    },
    btnSubmit: 'Submit Application',
    faqTitle: 'Frequently Asked Questions',
    faqItems: [
      { q: 'What is the admission process?', a: 'Submit the online application form. Our admissions team will review it and contact you to schedule an interview and campus tour.' },
      { q: 'What documents are required?', a: 'You will need the student\'s birth certificate, previous school records (if any), and passport-sized photographs.' },
      { q: 'Is there an entrance exam?', a: 'Yes, a basic assessment is conducted for students applying to Grade 1 and above to ensure they are placed in the appropriate learning level.' },
      { q: 'Do you provide transportation?', a: 'We currently do not provide school bus services, but the campus is easily accessible via public transport.' },
      { q: 'What are the school hours?', a: 'Classes run from 9:00 AM to 3:00 PM, Monday through Friday.' },
    ],
  },
  ne: {
    eyebrow: 'अहिले आवेदन दिनुहोस्',
    title: 'तपाईंको आवेदन पेश गर्नुहोस्',
    successTitle: 'आवेदन पेश भयो!',
    successBody: 'हामी तपाईंको आवेदन समीक्षा गर्नेछौं र चाँडै सम्पर्क गर्नेछौं।',
    formLabels: {
      studentName: 'विद्यार्थीको नाम',
      age: 'उमेर',
      grade: 'कक्षा जसको लागि आवेदन',
      parentName: 'अभिभावकको नाम',
      email: 'इमेल',
      phone: 'फोन',
    },
    formPlaceholders: {
      studentName: 'पूरा नाम',
      age: 'उमेर',
      grade: 'कक्षा छान्नुहोस्',
      parentName: 'अभिभावकको नाम',
      email: 'तपाईंको@इमेल.com',
      phone: '+९७७ ९८००००००००',
    },
    grades: {
      prePrimary: 'प्रारम्भिक',
      primary: 'प्राथमिक (१-५)',
      secondary: 'माध्यमिक (६-१०)',
    },
    btnSubmit: 'आवेदन पेश गर्नुहोस्',
    faqTitle: 'बारम्बार सोधिने प्रश्नहरू',
    faqItems: [
      { q: 'भर्ना प्रक्रिया के हो?', a: 'अनलाइन आवेदन फारम भर्नुहोस्। हाम्रो भर्ना टोलीले यसलाई समीक्षा गर्नेछ र अन्तर्वार्ता र क्याम्पस भ्रमणको लागि सम्पर्क गर्नेछ।' },
      { q: 'कस्ता कागजातहरू आवश्यक छन्?', a: 'तपाईंलाई विद्यार्थीको जन्म प्रमाणपत्र, अघिल्लो विद्यालयको रेकर्ड (यदि छ भने), र राहदानी साइजको फोटो आवश्यक पर्नेछ।' },
      { q: 'प्रवेश परीक्षा छ?', a: 'हो, कक्षा १ र माथिका लागि आवेदन दिने विद्यार्थीहरूको लागि उचित सिकाइ स्तरमा राखिएको सुनिश्चित गर्न आधारभूत मूल्याङ्कन गरिन्छ।' },
      { q: 'तपाईंहरूले यातायात प्रदान गर्नुहुन्छ?', a: 'हामी हाल विद्यालय बस सेवा प्रदान गर्दैनौं, तर क्याम्पस सार्वजनिक यातायात मार्फत सजिलै पहुँचयोग्य छ।' },
      { q: 'विद्यालयको समय के हो?', a: 'कक्षाहरू सोमबारदेखि शुक्रबारसम्म बिहान ९:०० बजेदेखि दिउँसो ३:०० बजेसम्म सञ्चालन हुन्छन्।' },
    ],
  },
  bo: {
    eyebrow: 'ད་ལྟ་ཞུ་བ་འབུལ།',
    title: 'ཁྱེད་ཀྱི་ཞུ་བ་འབུལ་རོགས།',
    successTitle: 'ཞུ་བ་འབུལ་ཟིན་པ།',
    successBody: 'ང་ཚོས་ཁྱེད་ཀྱི་ཞུ་བ་ལ་ཞིབ་བཤེར་བྱས་ཏེ་མགྱོགས་པོར་འབྲེལ་བ་བྱེད་ངེས།',
    formLabels: {
      studentName: 'སློབ་མའི་མིང་།',
      age: 'ལོ་ཚད།',
      grade: 'ཞུ་བ་འབུལ་བའི་སློབ་རིམ།',
      parentName: 'ཕ་མའི་མིང་།',
      email: 'གློག་འཕྲིན།',
      phone: 'ཁ་པར།',
    },
    formPlaceholders: {
      studentName: 'མིང་ཆ་ཚང་།',
      age: 'ལོ་ཚད།',
      grade: 'སློབ་རིམ་འདེམས་པ།',
      parentName: 'ཕ་མའི་མིང་།',
      email: 'ཁྱེད་ཀྱི་@གློག་འཕྲིན.com',
      phone: '+༩༧༧ ༩༨༠༠༠༠༠༠༠༠',
    },
    grades: {
      prePrimary: 'སྔོན་འགོད།',
      primary: 'འབྲིང་རིམ་དང་པོ (༡-༥)',
      secondary: 'འབྲིང་རིམ་གཉིས་པ (༦-༡༠)',
    },
    btnSubmit: 'ཞུ་བ་འབུལ་བ།',
    faqTitle: 'རྒྱུན་དུ་དྲིས་པའི་དྲི་བ།',
    faqItems: [
      { q: 'ཐོ་འགོད་ཀྱི་བྱ་རིམ་ཅི་ཡིན?', a: 'དྲ་རྒྱའི་ཐོག་ནས་ཞུ་བའི་ཤོག་ཁྲམ་འབུལ་དགོས། ང་ཚོའི་ཐོ་འགོད་ཚོགས་པས་དེ་ལ་ཞིབ་བཤེར་བྱས་ཏེ་གླེང་མོལ་དང་སློབ་གྲྭའི་བསྐྱོད་ཞུའི་ཆེད་དུ་འབྲེལ་བ་བྱེད་ངེས།' },
      { q: 'ཡིག་ཆ་གང་དག་དགོས?', a: 'སློབ་མའི་སྐྱེས་ཚེའི་ལག་ཁྱེར། སྔོན་མའི་སློབ་གྲྭའི་ཐོ་ཁོངས། དང་པར་ཆུང་བཅས་དགོས།' },
      { q: 'འཛུལ་བསྡུར་རྒྱུགས་སྤྲོད་ཡོད་དམ?', a: 'ཡོད། སློབ་རིམ་༡དང་དེ་ལས་མཐོ་བར་ཞུ་བ་འབུལ་མཁན་གྱི་སློབ་མ་ཚོར་འོས་འཚམས་ཀྱི་སློབ་སྦྱོང་གི་རིམ་པར་གཏོགས་པར་ཁག་ཐེག་བྱེད་པའི་ཆེད་དུ་གཞི་རྩའི་མི་སྣའི་དཔྱད་ཞིབ་བྱེད།' },
      { q: 'ཁྱེད་ཚོས་འགྲུལ་སྐྱེལ་མཁོ་སྤྲོད་བྱེད་དམ?', a: 'ད་ལྟ་ང་ཚོས་སློབ་གྲྭའི་རླངས་འཁོར་གྱི་ཞབས་ཞུ་མི་སྤྲོད་མོད། སློབ་གྲྭ་ནི་སྤྱི་བའི་འགྲུལ་སྐྱེལ་བརྒྱུད་ནས་སླ་པོར་འགྲོ་ཐུབ།' },
      { q: 'སློབ་གྲྭའི་དུས་ཚོད་ཇི་ལྟར་ཡིན?', a: 'ཟླ་བ་ནས་ཕུར་བུའི་བར་ཉིན་སྔ་མོ་༩:༠༠ནས་ཕྱི་རོལ་༣:༠༠བར་སློབ་ཁང་ཡོད།' },
    ],
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): AdmissionFormOverride {
  const result: AdmissionFormOverride = {};

  (['eyebrow', 'title', 'successTitle', 'successBody', 'btnSubmit', 'faqTitle'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });

  if (isRecord(value.formLabels)) {
    const labels: Partial<AdmissionFormText['formLabels']> = {};
    Object.keys(value.formLabels).forEach((key) => {
      const text = asString((value.formLabels as Record<string, unknown>)[key]);
      if (text !== undefined) labels[key as keyof typeof labels] = text;
    });
    result.formLabels = labels;
  }

  if (isRecord(value.formPlaceholders)) {
    const placeholders: Partial<AdmissionFormText['formPlaceholders']> = {};
    Object.keys(value.formPlaceholders).forEach((key) => {
      const text = asString((value.formPlaceholders as Record<string, unknown>)[key]);
      if (text !== undefined) placeholders[key as keyof typeof placeholders] = text;
    });
    result.formPlaceholders = placeholders;
  }

  if (isRecord(value.grades)) {
    const grades: Partial<AdmissionFormText['grades']> = {};
    GRADE_KEYS.forEach((key) => {
      const text = asString((value.grades as Record<string, unknown>)[key]);
      if (text !== undefined) grades[key] = text;
    });
    result.grades = grades;
  }

  if (Array.isArray(value.faqItems)) {
    result.faqItems = value.faqItems.map((item) => {
      const record = isRecord(item) ? item : {};
      return {
        q: asString(record.q),
        a: asString(record.a),
      };
    });
  }

  return result;
}

export function getAdmissionFormOverrides(): AdmissionFormOverrides {
  const stored = readSiteContent().admissionForm;
  if (!isRecord(stored)) return {};

  const overrides: AdmissionFormOverrides = {};
  ADMISSION_FORM_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getAdmissionFormText(lang: ContentLang): AdmissionFormText {
  const defaults = admissionFormDefaults[lang];
  const override = getAdmissionFormOverrides()[lang];
  if (!override) return defaults;

  const labelsOverride = override.formLabels ?? {};
  const placeholdersOverride = override.formPlaceholders ?? {};
  const gradesOverride = override.grades ?? {};

  return {
    eyebrow: override.eyebrow ?? defaults.eyebrow,
    title: override.title ?? defaults.title,
    successTitle: override.successTitle ?? defaults.successTitle,
    successBody: override.successBody ?? defaults.successBody,
    formLabels: {
      studentName: labelsOverride.studentName ?? defaults.formLabels.studentName,
      age: labelsOverride.age ?? defaults.formLabels.age,
      grade: labelsOverride.grade ?? defaults.formLabels.grade,
      parentName: labelsOverride.parentName ?? defaults.formLabels.parentName,
      email: labelsOverride.email ?? defaults.formLabels.email,
      phone: labelsOverride.phone ?? defaults.formLabels.phone,
    },
    formPlaceholders: {
      studentName: placeholdersOverride.studentName ?? defaults.formPlaceholders.studentName,
      age: placeholdersOverride.age ?? defaults.formPlaceholders.age,
      grade: placeholdersOverride.grade ?? defaults.formPlaceholders.grade,
      parentName: placeholdersOverride.parentName ?? defaults.formPlaceholders.parentName,
      email: placeholdersOverride.email ?? defaults.formPlaceholders.email,
      phone: placeholdersOverride.phone ?? defaults.formPlaceholders.phone,
    },
    grades: GRADE_KEYS.reduce((acc, key) => {
      acc[key] = gradesOverride[key] ?? defaults.grades[key];
      return acc;
    }, {} as Record<typeof GRADE_KEYS[number], string>),
    btnSubmit: override.btnSubmit ?? defaults.btnSubmit,
    faqTitle: override.faqTitle ?? defaults.faqTitle,
    faqItems: Array.from({ length: FAQ_COUNT }, (_, i) => {
      const saved = override.faqItems?.[i];
      const fallback = defaults.faqItems[i];
      return {
        q: saved?.q ?? fallback.q,
        a: saved?.a ?? fallback.a,
      };
    }),
  };
}

export function hasAdmissionFormOverride(lang: ContentLang): boolean {
  return Object.keys(getAdmissionFormOverrides()[lang] ?? {}).length > 0;
}

export function saveAdmissionFormText(lang: ContentLang, text: AdmissionFormText): boolean {
  const overrides = getAdmissionFormOverrides();
  overrides[lang] = {
    eyebrow: text.eyebrow,
    title: text.title,
    successTitle: text.successTitle,
    successBody: text.successBody,
    formLabels: { ...text.formLabels },
    formPlaceholders: { ...text.formPlaceholders },
    grades: { ...text.grades },
    btnSubmit: text.btnSubmit,
    faqTitle: text.faqTitle,
    faqItems: text.faqItems.map((item) => ({ ...item })),
  };
  return writeSiteContent({ ...readSiteContent(), admissionForm: overrides });
}

export function resetAdmissionFormText(lang: ContentLang): boolean {
  const overrides = getAdmissionFormOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.admissionForm;
  else siteContent.admissionForm = overrides;
  return writeSiteContent(siteContent);
}