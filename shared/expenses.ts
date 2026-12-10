import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const EXPENSES_LANGUAGES = HOME_INTRO_LANGUAGES;
export const STAT_COUNT = 4;
export const COVERED_COUNT = 9;

export interface ExpenseStat {
  value: string;
  label: string;
}

export interface ExpensesText {
  eyebrow: string;
  title1: string;
  title2: string;
  intro: string;
  stats: ExpenseStat[];
  coveredTitle: string;
  coveredItems: string[];
}

export interface ExpenseStatOverride {
  value?: string;
  label?: string;
}

export interface ExpensesOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  intro?: string;
  stats?: ExpenseStatOverride[];
  coveredTitle?: string;
  coveredItems?: (string | undefined)[];
}

export type ExpensesOverrides = Partial<Record<ContentLang, ExpensesOverride>>;

export const expensesDefaults: Record<ContentLang, ExpensesText> = {
  en: {
    eyebrow: 'Financial Transparency',
    title1: 'Where Every',
    title2: 'Rupee Goes.',
    intro: 'All figures below are drawn from our last full year of operation. Nothing is estimated — every number reflects real expenditure.',
    stats: [
      { value: 'NPR 16,119,633', label: 'Total Annual Expenditure' },
      { value: '130', label: 'Monks Supported' },
      { value: 'NPR 123,994', label: 'Annual Cost per Monk' },
      { value: 'NPR 10,333', label: 'Monthly Cost per Monk' },
    ],
    coveredTitle: 'What Your Support Covers',
    coveredItems: [
      'Food and all ration supplies',
      'Milk',
      'Vegetables',
      'Electricity',
      'LPG gas',
      'Garbage management',
      "Teachers' salaries",
      'Staff salaries',
      'Miscellaneous and other school expenses',
    ],
  },
  ne: {
    eyebrow: 'वित्तीय पारदर्शिता',
    title1: 'हरेक रुपैयाँ',
    title2: 'कहाँ जान्छ।',
    intro: 'तलका सबै तथ्याङ्कहरू हाम्रो पछिल्लो पूर्ण वर्षको सञ्चालनबाट लिइएका हुन्। केही पनि अनुमान गरिएको छैन — प्रत्येक संख्याले वास्तविक खर्चलाई प्रतिबिम्बित गर्दछ।',
    stats: [
      { value: 'रु १,६१,१९,६३३', label: 'कुल वार्षिक खर्च' },
      { value: '१३०', label: 'समर्थित भिक्षुहरू' },
      { value: 'रु १,२३,९९४', label: 'प्रति भिक्षु वार्षिक लागत' },
      { value: 'रु १०,३३३', label: 'प्रति भिक्षु मासिक लागत' },
    ],
    coveredTitle: 'तपाईंको समर्थनले के समेट्छ',
    coveredItems: [
      'खाना र सबै रासन आपूर्ति',
      'दूध',
      'तरकारी',
      'बिजुली',
      'एलपीजी ग्यास',
      'फोहोर व्यवस्थापन',
      'शिक्षकहरूको तलब',
      'कर्मचारीहरूको तलब',
      'विविध र अन्य विद्यालय खर्चहरू',
    ],
  },
  bo: {
    eyebrow: 'དངུལ་རྩའི་དྭངས་གསལ།',
    title1: 'དངུལ་རེ་རེ་',
    title2: 'ག་པར་འགྲོ་བ།',
    intro: 'འོག་གི་ཨང་ཀི་ཚང་མ་ང་ཚོའི་སྔོན་མའི་ལོ་ཧྲིལ་པོའི་ལས་དོན་ནས་བཏོན་པ་ཡིན། གང་ཡང་བརྩམས་པ་མིན་པར་ཨང་ཀི་རེ་རེས་དངོས་སུ་བཏང་བའི་འགྲོ་སོང་མཚོན་ཡོད།',
    stats: [
      { value: 'NPR ༡༦,༡༡༩,༦༣༣', label: 'ལོ་འཁོར་གྱི་བཏང་དངུལ་ཁྱོན་བསྡོམས།' },
      { value: '༡༣༠', label: 'རྒྱབ་སྐྱོར་ཐོབ་པའི་བཙུན་པ།' },
      { value: 'NPR ༡༢༣,༩༩༤', label: 'བཙུན་པ་རེར་ལོ་འཁོར་གྱི་འགྲོ་སོང་།' },
      { value: 'NPR ༡༠,༣༣༣', label: 'བཙུན་པ་རེར་ཟླ་རེའི་འགྲོ་སོང་།' },
    ],
    coveredTitle: 'ཁྱེད་ཀྱི་རྒྱབ་སྐྱོར་གྱིས་ཅི་ཁྱབ་པ།',
    coveredItems: [
      'ཟས་དང་རྒྱུ་ཆ་ཚང་མ།',
      'འོ་མ།',
      'བཞིན་ཐོད།',
      'གློག་མེ།',
      'LPG སོལ་རླངས།',
      'གད་སྙིགས་དོ་དམ།',
      'དགེ་རྒན་གྱི་གླ་ཕོགས།',
      'ལས་བྱེད་པའི་གླ་ཕོགས།',
      'སྣ་ཚོགས་དང་སློབ་གྲྭའི་འགྲོ་སོང་གཞན།',
    ],
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): ExpensesOverride {
  const result: ExpensesOverride = {};

  (['eyebrow', 'title1', 'title2', 'intro', 'coveredTitle'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });

  if (Array.isArray(value.stats)) {
    result.stats = value.stats.map((entry) => {
      const item = isRecord(entry) ? entry : {};
      const stat: ExpenseStatOverride = {};
      (['value', 'label'] as const).forEach((field) => {
        const text = asString(item[field]);
        if (text !== undefined) stat[field] = text;
      });
      return stat;
    });
  }

  if (Array.isArray(value.coveredItems)) {
    result.coveredItems = value.coveredItems.map(asString);
  }

  return result;
}

export function getExpensesOverrides(): ExpensesOverrides {
  const stored = readSiteContent().expenses;
  if (!isRecord(stored)) return {};

  const overrides: ExpensesOverrides = {};
  EXPENSES_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getExpensesText(lang: ContentLang): ExpensesText {
  const defaults = expensesDefaults[lang];
  const override = getExpensesOverrides()[lang];
  if (!override) return defaults;

  return {
    eyebrow: override.eyebrow ?? defaults.eyebrow,
    title1: override.title1 ?? defaults.title1,
    title2: override.title2 ?? defaults.title2,
    intro: override.intro ?? defaults.intro,
    stats: Array.from({ length: STAT_COUNT }, (_, index) => {
      const saved = override.stats?.[index];
      const fallback = defaults.stats[index];
      return {
        value: saved?.value ?? fallback.value,
        label: saved?.label ?? fallback.label,
      };
    }),
    coveredTitle: override.coveredTitle ?? defaults.coveredTitle,
    coveredItems: Array.from({ length: COVERED_COUNT }, (_, index) => {
      return override.coveredItems?.[index] ?? defaults.coveredItems[index];
    }),
  };
}

export function hasExpensesOverride(lang: ContentLang): boolean {
  return Object.keys(getExpensesOverrides()[lang] ?? {}).length > 0;
}

export function saveExpensesText(lang: ContentLang, text: ExpensesText): boolean {
  const overrides = getExpensesOverrides();
  overrides[lang] = {
    eyebrow: text.eyebrow,
    title1: text.title1,
    title2: text.title2,
    intro: text.intro,
    stats: text.stats.map((stat) => ({ ...stat })),
    coveredTitle: text.coveredTitle,
    coveredItems: [...text.coveredItems],
  };
  return writeSiteContent({ ...readSiteContent(), expenses: overrides });
}

export function resetExpensesText(lang: ContentLang): boolean {
  const overrides = getExpensesOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.expenses;
  else siteContent.expenses = overrides;
  return writeSiteContent(siteContent);
}