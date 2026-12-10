import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const CONTACT_INFO_LANGUAGES = HOME_INTRO_LANGUAGES;
export const SUBJECT_COUNT = 5;

export interface ContactInfoAndFormText {
  info: {
    eyebrow: string;
    title: string;
    addressTitle: string;
    addressBody: string;
    phoneTitle: string;
    phoneBody: string;
    emailTitle: string;
    emailBody: string;
    hoursTitle: string;
    hoursBody: string;
  };
  form: {
    eyebrow: string;
    title: string;
    successTitle: string;
    successBody: string;
    labels: {
      name: string;
      email: string;
      subject: string;
      message: string;
    };
    placeholders: {
      name: string;
      email: string;
      subject: string;
      message: string;
    };
    subjects: Record<string, string>;
    btnSubmit: string;
    messageCount: string;
    deleteMessage: string;
  };
}

export interface ContactInfoAndFormOverride {
  info?: Partial<ContactInfoAndFormText['info']>;
  form?: Partial<Omit<ContactInfoAndFormText['form'], 'labels' | 'placeholders' | 'subjects'>> & {
    labels?: Partial<ContactInfoAndFormText['form']['labels']>;
    placeholders?: Partial<ContactInfoAndFormText['form']['placeholders']>;
    subjects?: Record<string, string>;
  };
}

export type ContactInfoAndFormOverrides = Partial<Record<ContentLang, ContactInfoAndFormOverride>>;

export const contactInfoAndFormDefaults: Record<ContentLang, ContactInfoAndFormText> = {
  en: {
    info: {
      eyebrow: 'Contact Information',
      title: 'How to reach us',
      addressTitle: 'Address',
      addressBody: 'Tharlam Manjushree Community School\nBoudha-6, Kathmandu, Nepal',
      phoneTitle: 'Phone',
      phoneBody: '+977 1234567890',
      emailTitle: 'Email',
      emailBody: 'info@tharlamschool.edu.np\nadmissions@tharlamschool.edu.np',
      hoursTitle: 'Office Hours',
      hoursBody: 'Sunday - Friday\n9:00 AM - 5:00 PM',
    },
    form: {
      eyebrow: 'Send Message',
      title: 'Write to us',
      successTitle: 'Message sent successfully!',
      successBody: "We'll get back to you within 24-48 hours.",
      labels: {
        name: 'Your Name',
        email: 'Email',
        subject: 'Subject',
        message: 'Message',
      },
      placeholders: {
        name: 'Full name',
        email: 'your@email.com',
        subject: 'Select a subject',
        message: 'Write your message here...',
      },
      subjects: {
        general: 'General Inquiry',
        admission: 'Admission',
        programs: 'Programs',
        visit: 'Campus Visit',
        other: 'Other',
      },
      btnSubmit: 'Send Message',
      messageCount: 'message(s) sent from this device',
      deleteMessage: 'Delete message',
    },
  },
  ne: {
    info: {
      eyebrow: 'सम्पर्क जानकारी',
      title: 'हामीसम्म कसरी पुग्ने',
      addressTitle: 'ठेगाना',
      addressBody: 'थार्लम मञ्जुश्री सामुदायिक विद्यालय\nबौद्ध-६, काठमाडौं, नेपाल',
      phoneTitle: 'फोन',
      phoneBody: '+९७७ १२३४५६७८९०',
      emailTitle: 'इमेल',
      emailBody: 'info@tharlamschool.edu.np\nadmissions@tharlamschool.edu.np',
      hoursTitle: 'कार्यालय समय',
      hoursBody: 'आइतबार - शुक्रबार\nबिहान ९:०० - दिउँसो ५:००',
    },
    form: {
      eyebrow: 'सन्देश पठाउनुहोस्',
      title: 'हामीलाई लेख्नुहोस्',
      successTitle: 'सन्देश सफलतापूर्वक पठाइयो!',
      successBody: 'हामी २४-४८ घण्टाभित्र तपाईंलाई जवाफ दिनेछौं।',
      labels: {
        name: 'तपाईंको नाम',
        email: 'इमेल',
        subject: 'विषय',
        message: 'सन्देश',
      },
      placeholders: {
        name: 'पूरा नाम',
        email: 'तपाईंको@इमेल.com',
        subject: 'विषय छान्नुहोस्',
        message: 'यहाँ तपाईंको सन्देश लेख्नुहोस्...',
      },
      subjects: {
        general: 'सामान्य जिज्ञासा',
        admission: 'भर्ना',
        programs: 'कार्यक्रमहरू',
        visit: 'क्याम्पस भ्रमण',
        other: 'अन्य',
      },
      btnSubmit: 'सन्देश पठाउनुहोस्',
      messageCount: 'यो उपकरणबाट पठाइएका सन्देशहरू',
      deleteMessage: 'सन्देश मेटाउनुहोस्',
    },
  },
  bo: {
    info: {
      eyebrow: 'འབྲེལ་བའི་གནས་ཚུལ།',
      title: 'ང་ཚོ་ལ་ཇི་ལྟར་འབྲེལ་བ་བྱེད་ཐུབ།',
      addressTitle: 'ཁ་བྱང་།',
      addressBody: 'ཐར་ལམ་མཉཛུཤྲཱི་སྤྱི་ཚོགས་སློབ་གྲྭ\nབོད་ནཐ་༦ ཁ་ཐི་མ་ན་དུ། བལ་ཡུལ།',
      phoneTitle: 'ཁ་པར།',
      phoneBody: '+༩༧༧ ༡༢༣༤༥༦༧༨༩༠',
      emailTitle: 'གློག་འཕྲིན།',
      emailBody: 'info@tharlamschool.edu.np\nadmissions@tharlamschool.edu.np',
      hoursTitle: 'ལས་ཁུངས་ཀྱི་དུས་ཚོད།',
      hoursBody: 'གཟའ་ཉི་མ་ནས་གཟའ་ཕུར་བུ་བར།\nཞོགས་པ་༩:༠༠ - ཕྱི་རོལ་༥:༠༠',
    },
    form: {
      eyebrow: 'བརྡ་འཕྲིན་གཏོང་བ།',
      title: 'ང་ཚོར་འབྲི་རོགས།',
      successTitle: 'བརྡ་འཕྲིན་ཕུལ་ཟིན།',
      successBody: 'ང་ཚོས་ཆུ་ཚོད་༢༤-༤༨ནང་ཁྱེད་ལ་ལན་འདེབས་བྱེད་ངེས།',
      labels: {
        name: 'ཁྱེད་ཀྱི་མིང་།',
        email: 'གློག་འཕྲིན།',
        subject: 'བརྗོད་གཞི།',
        message: 'བརྡ་འཕྲིན།',
      },
      placeholders: {
        name: 'མིང་ཆ་ཚང་།',
        email: 'ཁྱེད་ཀྱི་@གློག་འཕྲིན.com',
        subject: 'བརྗོད་གཞི་འདེམས་པ།',
        message: 'ཁྱེད་ཀྱི་བརྡ་འཕྲིན་འདིར་འབྲི་རོགས...',
      },
      subjects: {
        general: 'སྤྱི་ཡོངས་ཀྱི་དྲི་བ།',
        admission: 'ཐོ་འགོད།',
        programs: 'ལས་རིམ་ཁག',
        visit: 'སློབ་གྲྭར་བསྐྱོད་ཞུ།',
        other: 'གཞན།',
      },
      btnSubmit: 'བརྡ་འཕྲིན་གཏོང་བ།',
      messageCount: 'ཐབས་འཕྲུལ་འདི་ནས་གཏོང་བའི་བརྡ་འཕྲིན།',
      deleteMessage: 'བརྡ་འཕྲིན་སུབ་པ།',
    },
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): ContactInfoAndFormOverride {
  const result: ContactInfoAndFormOverride = {};

  if (isRecord(value.info)) {
    result.info = {};
    Object.keys(value.info).forEach((key) => {
      const text = asString((value.info as Record<string, unknown>)[key]);
      if (text !== undefined) (result.info as Record<string, string>)[key] = text;
    });
  }

  if (isRecord(value.form)) {
    const form: ContactInfoAndFormOverride['form'] = {};
    (['eyebrow', 'title', 'successTitle', 'successBody', 'btnSubmit', 'messageCount', 'deleteMessage'] as const).forEach((field) => {
      const text = asString((value.form as Record<string, unknown>)[field]);
      if (text !== undefined) (form as Record<string, string>)[field] = text;
    });

    if (isRecord((value.form as Record<string, unknown>).labels)) {
      form.labels = {};
      Object.keys((value.form as Record<string, unknown>).labels as Record<string, unknown>).forEach((key) => {
        const text = asString(((value.form as Record<string, unknown>).labels as Record<string, unknown>)[key]);
        if (text !== undefined) (form.labels as Record<string, string>)[key] = text;
      });
    }
    if (isRecord((value.form as Record<string, unknown>).placeholders)) {
      form.placeholders = {};
      Object.keys((value.form as Record<string, unknown>).placeholders as Record<string, unknown>).forEach((key) => {
        const text = asString(((value.form as Record<string, unknown>).placeholders as Record<string, unknown>)[key]);
        if (text !== undefined) (form.placeholders as Record<string, string>)[key] = text;
      });
    }
    if (isRecord((value.form as Record<string, unknown>).subjects)) {
      form.subjects = {};
      Object.keys((value.form as Record<string, unknown>).subjects as Record<string, unknown>).forEach((key) => {
        const text = asString(((value.form as Record<string, unknown>).subjects as Record<string, unknown>)[key]);
        if (text !== undefined) (form.subjects as Record<string, string>)[key] = text;
      });
    }
    result.form = form;
  }

  return result;
}

export function getContactInfoOverrides(): ContactInfoAndFormOverrides {
  const stored = readSiteContent().contactInfoAndForm;
  if (!isRecord(stored)) return {};

  const overrides: ContactInfoAndFormOverrides = {};
  CONTACT_INFO_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getContactInfoText(lang: ContentLang): ContactInfoAndFormText {
  const defaults = contactInfoAndFormDefaults[lang];
  const override = getContactInfoOverrides()[lang];
  if (!override) return defaults;

  return {
    info: { ...defaults.info, ...override.info },
    form: {
      ...defaults.form,
      ...override.form,
      labels: { ...defaults.form.labels, ...(override.form?.labels ?? {}) },
      placeholders: { ...defaults.form.placeholders, ...(override.form?.placeholders ?? {}) },
      subjects: { ...defaults.form.subjects, ...(override.form?.subjects ?? {}) },
    },
  };
}

export function hasContactInfoOverride(lang: ContentLang): boolean {
  return Object.keys(getContactInfoOverrides()[lang] ?? {}).length > 0;
}

export function saveContactInfoText(lang: ContentLang, text: ContactInfoAndFormText): boolean {
  const overrides = getContactInfoOverrides();
  overrides[lang] = text;
  return writeSiteContent({ ...readSiteContent(), contactInfoAndForm: overrides });
}

export function resetContactInfoText(lang: ContentLang): boolean {
  const overrides = getContactInfoOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.contactInfoAndForm;
  else siteContent.contactInfoAndForm = overrides;
  return writeSiteContent(siteContent);
}