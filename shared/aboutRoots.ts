import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const ABOUT_ROOTS_LANGUAGES = HOME_INTRO_LANGUAGES;
export const MILESTONE_COUNT = 3;

export interface MilestoneText {
  year: string;
  title: string;
  p1: string;
  p2: string;
}

export interface AboutRootsText {
  eyebrow: string;
  title1: string;
  title2: string;
  imageLabel: string;
  imageCaption: string;
  milestones: MilestoneText[];
}

export interface MilestoneOverride {
  year?: string;
  title?: string;
  p1?: string;
  p2?: string;
}

export interface AboutRootsOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  imageLabel?: string;
  imageCaption?: string;
  milestones?: MilestoneOverride[];
}

export type AboutRootsOverrides = Partial<Record<ContentLang, AboutRootsOverride>>;

export const aboutRootsDefaults: Record<ContentLang, AboutRootsText> = {
  en: {
    eyebrow: 'Our Roots',
    title1: 'From Ancient Roots',
    title2: 'to New Horizons.',
    imageLabel: 'Tharlam Monastery',
    imageCaption: 'Tharlam Monastery — Near Boudhanath Stupa, Kathmandu',
    milestones: [
      {
        year: '1436',
        title: 'The Sacred Origins in Tibet',
        p1: 'Shree Tharlam Sasang Namgyal Ling Monastery, warmly known around the world as Tharlam Monastery, carries a profound lineage that spans nearly six centuries. Tracing its rich heritage back to 1436, the monastery was originally founded by the illustrious master Ga Rabjampa Kunga Yeshe in the region of Kham, Eastern Tibet.',
        p2: 'From its earliest days, Tharlam stood as a premier seat of higher Buddhist learning, meditation, and spiritual practice—a sanctuary where scholars and practitioners gathered to study, contemplate, and preserve the deep wisdom of the Sakya tradition.',
      },
      {
        year: '1981',
        title: 'Preserving the Flame & Re-establishment in Nepal',
        p1: "As centuries passed, the world underwent immense transformations, yet the light of the Tharlam lineage never flickered. In 1981, the monastery's enduring legacy was faithfully reborn on sacred ground in Boudhanath, Kathmandu, Nepal.",
        p2: 'Guided by unwavering devotion and the profound instructions of his venerated guru, Gaton Dorjechang, H.E. Dezhung Rinpoche re-established Tharlam Monastery in exile. This sacred restoration was not merely the building of a physical structure, but the preservation of a living spiritual treasure.',
      },
      {
        year: 'Today',
        title: 'A Legacy Growing into the Future',
        p1: 'Today, standing near the great Boudhanath Stupa, Tharlam Monastery continues to flourish as a vibrant center for spiritual study, cultural preservation, and compassionate action.',
        p2: 'Through the sacred restoration led by H.E. Dezhung Rinpoche and the continued vision of our present leaders, the monastery fulfills its educational and spiritual mission every single day. By nurturing both monastic practitioners and young students at Tharlam Manjushree Community School, we honor our ancient roots while opening new horizons of wisdom and hope for future generations.',
      },
    ],
  },
  ne: {
    eyebrow: 'हाम्रा जराहरू',
    title1: 'प्राचीन जराबाट',
    title2: 'नयाँ क्षितिजतर्फ।',
    imageLabel: 'थार्लम गुम्बा',
    imageCaption: 'थार्लम गुम्बा — बौद्धनाथ स्तूप नजिक, काठमाडौं',
    milestones: [
      {
        year: '१४३६',
        title: 'तिब्बतमा पवित्र उत्पत्ति',
        p1: 'श्री थार्लम ससाङ नामग्याल लिङ गुम्बा, जसलाई विश्वभर थार्लम गुम्बाको रूपमा चिनिन्छ, लगभग छ शताब्दी लामो गहिरो वंशावली बोकेको छ। सन् १४३६ मा पूर्वी तिब्बतको खाम क्षेत्रमा प्रख्यात गुरु गा रब्जम्पा कुन्गा येशेले स्थापना गरेको यस गुम्बाको इतिहास रहेको छ।',
        p2: 'सुरुदेखि नै, थार्लम उच्च बौद्ध अध्ययन, ध्यान र आध्यात्मिक अभ्यासको प्रमुख केन्द्र थियो—जहाँ विद्वान् र साधकहरू भेला भएर साक्य परम्पराको गहिरो ज्ञानको अध्ययन, चिन्तन र संरक्षण गर्थे।',
      },
      {
        year: '१९८१',
        title: 'ज्योति संरक्षण र नेपालमा पुनःस्थापना',
        p1: 'शताब्दीयौं बित्दै जाँदा संसारमा ठूलो परिवर्तन भयो, तर थार्लम वंशावलीको ज्योति कहिल्यै निभेन। सन् १९८१ मा, गुम्बाको निरन्तर विरासत काठमाडौंको बौद्धनाथमा पवित्र भूमिमा पुनः जन्मियो।',
        p2: 'आफ्ना आदरणीय गुरु गातोन दोर्जेचाङको गहिरो निर्देशन र अटल भक्तिद्वारा निर्देशित, महामहिम देझुङ रिन्पोछेले निर्वासनमा थार्लम गुम्बाको पुनःस्थापना गर्नुभयो। यो पवित्र पुनर्स्थापना केवल भौतिक संरचनाको निर्माण मात्र होइन, तर जीवित आध्यात्मिक खजानाको संरक्षण थियो।',
      },
      {
        year: 'आज',
        title: 'भविष्यतर्फ बढ्दै गएको विरासत',
        p1: 'आज, महान बौद्धनाथ स्तूप नजिकै रहेको थार्लम गुम्बा आध्यात्मिक अध्ययन, सांस्कृतिक संरक्षण र करुणामय कार्यको जीवन्त केन्द्रको रूपमा फस्टाइरहेको छ।',
        p2: 'महामहिम देझुङ रिन्पोछेद्वारा गरिएको पवित्र पुनर्स्थापना र हाम्रा वर्तमान नेतृत्वको निरन्तर दृष्टिकोणको माध्यमबाट, गुम्बाले हरेक दिन आफ्नो शैक्षिक र आध्यात्मिक मिशन पूरा गर्दै आएको छ। थार्लम मञ्जुश्री सामुदायिक विद्यालयमा गुम्बा अभ्यासी र युवा विद्यार्थी दुवैलाई पोषण गरेर, हामी आफ्ना प्राचीन जराहरूको सम्मान गर्दै आउँदो पुस्ताका लागि ज्ञान र आशाका नयाँ क्षितिजहरू खोल्दै छौं।',
      },
    ],
  },
  bo: {
    eyebrow: 'ང་ཚོའི་རྩ་བ།',
    title1: 'གནའ་བོའི་རྩ་བ་ནས་',
    title2: 'དུས་གསར་པའི་མཐའ་ཁོངས་སུ།',
    imageLabel: 'ཐར་ལམ་དགོན་པ།',
    imageCaption: 'ཐར་ལམ་དགོན་པ། — བོད་ནཐ་མཆོད་རྟེན་གྱི་ཉེ་འདབས། ཁ་ཐི་མ་ན་དུ།',
    milestones: [
      {
        year: '༡༤༣༦',
        title: 'བོད་ཡུལ་དུ་གནས་པའི་དམ་པའི་འབྱུང་ཁུངས།',
        p1: 'ཤྲཱི་ཐར་ལམ་ས་སང་རྣམ་རྒྱལ་གླིང་དགོན་པ་ཞེས་འཛམ་གླིང་ཡོངས་སུ་ཐར་ལམ་དགོན་པར་ཤེས་པ་དེར་ལོ་ངོ་དྲུག་བར་གྱི་བརྒྱུད་པ་ཟབ་མོ་ཡོད། ལོ་རྒྱུས་ཀྱི་རྩ་བ་༡༤༣༦ལ་བརྟེན་ནས་དགོན་པ་འདི་མཁས་པ་ཆེན་པོ་ག་རབ་འཇམ་པ་ཀུན་དགའ་ཡེ་ཤེས་ཀྱིས་མདོ་ཁམས་ཤར་ཕྱོགས་སུ་དང་པོར་བཙུགས་པ་ཡིན།',
        p2: 'ཐོག་མ་ནས་ཐར་ལམ་ནི་ནང་བསྟན་གྱི་མཐོ་རིམ་སློབ་གསོ། སྒོམ་སྒྲུབ། ཐུགས་སྒྲུབ་བཅས་ཀྱི་གནས་མཆོག་ཅིག་ཡིན་ཞིང་། དེ་ནི་མཁས་པ་དང་སྒྲུབ་པ་པོ་ཚོས་ས་སྐྱའི་སྲོལ་རྒྱུན་གྱི་ཤེས་རབ་ཟབ་མོ་སློབ་སྦྱོང་དང་། བསམ་བློ་གཏོང་བ། སྲུང་སྐྱོབ་བྱེད་པའི་གནས་ཤིག་ཡིན།',
      },
      {
        year: '༡༩༨༡',
        title: 'མེ་ཏོག་སྲུང་སྐྱོབ་དང་བལ་ཡུལ་དུ་གསར་དུ་བཙུགས་པ།',
        p1: 'ལོ་བརྒྱ་མང་པོ་འདས་པ་དང་འཛམ་གླིང་ལ་འགྱུར་བ་ཆེན་པོ་བྱུང་ཡང་། ཐར་ལམ་གྱི་བརྒྱུད་པའི་འོད་ཟེར་ནམ་ཡང་མ་ཉམས། ༡༩༨༡ལོར་དགོན་པའི་བརྒྱུད་པ་རྒྱུན་མ་ཆད་པ་དེ་བལ་ཡུལ་ཁ་ཐི་མ་ན་དུ་བོད་ནཐ་མཆོད་རྟེན་གྱི་ཉེ་འདབས་ཀྱི་གནས་དམ་པ་ཞིག་ཏུ་དྲང་བདེན་གྱིས་གསར་དུ་བཙུགས།',
        p2: 'རྗེ་བཙུན་དམ་པ་ག་སྟོན་རྡོ་རྗེ་འཆང་གི་བཀའ་དང་མི་འགྱུར་བའི་དད་པས་བསྐུལ་ཏེ། མཆོག་སྤྲུལ་བདེ་བཞུན་རིན་པོ་ཆེས་བཙན་བྱོལ་དུ་ཐར་ལམ་དགོན་པ་གསར་དུ་བཙུགས། དམ་པའི་གསོ་བའི་བྱ་བ་འདི་ནི་ཕྱིའི་སྒྲིག་གཞི་ཙམ་མིན་པར་ནང་པའི་དངོས་ཡོད་ཀྱི་གཏེར་ཆེན་ཞིག་སྲུང་སྐྱོབ་བྱེད་པ་ཡིན།',
      },
      {
        year: 'དེང་སང་',
        title: 'མ་འོངས་པར་འཕེལ་རྒྱས་འགྲོ་བཞིན་པའི་བཞག་གཞི།',
        p1: 'དེང་སང་བོད་ནཐ་མཆོད་རྟེན་ཆེན་པོའི་ཉེ་འདབས་སུ་གནས་པའི་ཐར་ལམ་དགོན་པ་ནི་ཐུགས་སྒྲུབ་སློབ་སྦྱོང་དང་། རིག་གནས་སྲུང་སྐྱོབ། སྙིང་རྗེ་ལྡན་པའི་བྱ་བ་བཅས་ཀྱི་ལྟེ་གནས་ཤིག་ཏུ་འཕེལ་རྒྱས་འགྲོ་བཞིན་ཡོད།',
        p2: 'མཆོག་སྤྲུལ་བདེ་བཞུན་རིན་པོ་ཆེས་དམ་པའི་གསོ་བ་གནང་བ་དང་། ད་ལྟའི་འགོ་ཁྲིད་པའི་གཟིགས་སྐྱོང་གི་བརྒྱུད་ནས། དགོན་པས་ཉིན་རེར་ཤེས་ཡོན་དང་ཐུགས་སྒྲུབ་ཀྱི་བྱ་བ་སྒྲུབ་བཞིན་ཡོད། ཐར་ལམ་མཉཛུཤྲཱི་སྤྱི་ཚོགས་སློབ་གྲྭར་སྒྲུབ་པ་པོ་དང་སློབ་མ་གཞོན་ནུ་གཉིས་ཀ་གསོ་སྐྱོང་བྱེད་པའི་སྒོ་ནས། ང་ཚོས་གནའ་བོའི་རྩ་བར་གུས་བཀུར་ཞུ་བ་དང་ཆབས་ཅིག་མ་འོངས་པའི་མི་རབས་ལ་ཤེས་རབ་དང་རེ་བའི་མཐའ་ཁོངས་གསར་པ་ཁ་ཕྱེ་བཞིན་ཡོད།',
      },
    ],
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): AboutRootsOverride {
  const result: AboutRootsOverride = {};

  (['eyebrow', 'title1', 'title2', 'imageLabel', 'imageCaption'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });

  if (Array.isArray(value.milestones)) {
    result.milestones = value.milestones.map((entry) => {
      const item = isRecord(entry) ? entry : {};
      const milestone: MilestoneOverride = {};
      (['year', 'title', 'p1', 'p2'] as const).forEach((field) => {
        const text = asString(item[field]);
        if (text !== undefined) milestone[field] = text;
      });
      return milestone;
    });
  }

  return result;
}

export function getAboutRootsOverrides(): AboutRootsOverrides {
  const stored = readSiteContent().aboutRoots;
  if (!isRecord(stored)) return {};

  const overrides: AboutRootsOverrides = {};
  ABOUT_ROOTS_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getAboutRootsText(lang: ContentLang): AboutRootsText {
  const defaults = aboutRootsDefaults[lang];
  const override = getAboutRootsOverrides()[lang];
  if (!override) return defaults;

  return {
    eyebrow: override.eyebrow ?? defaults.eyebrow,
    title1: override.title1 ?? defaults.title1,
    title2: override.title2 ?? defaults.title2,
    imageLabel: override.imageLabel ?? defaults.imageLabel,
    imageCaption: override.imageCaption ?? defaults.imageCaption,
    milestones: Array.from({ length: MILESTONE_COUNT }, (_, index) => {
      const saved = override.milestones?.[index];
      const fallback = defaults.milestones[index];
      return {
        year: saved?.year ?? fallback.year,
        title: saved?.title ?? fallback.title,
        p1: saved?.p1 ?? fallback.p1,
        p2: saved?.p2 ?? fallback.p2,
      };
    }),
  };
}

export function hasAboutRootsOverride(lang: ContentLang): boolean {
  return Object.keys(getAboutRootsOverrides()[lang] ?? {}).length > 0;
}

export function saveAboutRootsText(lang: ContentLang, text: AboutRootsText): boolean {
  const overrides = getAboutRootsOverrides();
  overrides[lang] = {
    eyebrow: text.eyebrow,
    title1: text.title1,
    title2: text.title2,
    imageLabel: text.imageLabel,
    imageCaption: text.imageCaption,
    milestones: text.milestones.map((m) => ({ ...m })),
  };
  return writeSiteContent({ ...readSiteContent(), aboutRoots: overrides });
}

export function resetAboutRootsText(lang: ContentLang): boolean {
  const overrides = getAboutRootsOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.aboutRoots;
  else siteContent.aboutRoots = overrides;
  return writeSiteContent(siteContent);
}