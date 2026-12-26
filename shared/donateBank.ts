import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export type { ContentLang };

export const DONATE_BANK_LANGUAGES = HOME_INTRO_LANGUAGES;

export interface DonateBankText {
  eyebrow: string;
  title: string;
  localTab: { title: string; subtitle: string };
  internationalTab: { title: string; subtitle: string };
  localTitle: string;
  internationalTitle: string;
  copyBtn: string;
  copiedBtn: string;
  labels: {
    bankName: string;
    accountName: string;
    accountNumber: string;
    branchName: string;
    swift: string;
  };
  localBank: {
    bankName: string;
    accountName: string;
    accountNumber: string;
    branchName: string;
  };
  internationalBank: {
    bankName: string;
    accountName: string;
    accountNumber: string;
    swift: string;
  };
}

export interface DonateBankOverride {
  eyebrow?: string;
  title?: string;
  localTab?: Partial<DonateBankText['localTab']>;
  internationalTab?: Partial<DonateBankText['internationalTab']>;
  localTitle?: string;
  internationalTitle?: string;
  copyBtn?: string;
  copiedBtn?: string;
  labels?: Partial<DonateBankText['labels']>;
  localBank?: Partial<DonateBankText['localBank']>;
  internationalBank?: Partial<DonateBankText['internationalBank']>;
}

export type DonateBankOverrides = Partial<Record<ContentLang, DonateBankOverride>>;

export const donateBankDefaults: Record<ContentLang, DonateBankText> = {
  en: {
    eyebrow: 'Bank Details',
    title: 'How to Donate',
    localTab: { title: 'Local', subtitle: 'Within Nepal' },
    internationalTab: { title: 'International', subtitle: 'Outside Nepal' },
    localTitle: 'Local Bank Transfer',
    internationalTitle: 'International Bank Transfer',
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    labels: {
      bankName: 'Bank Name',
      accountName: 'Account Name',
      accountNumber: 'Account Number',
      branchName: 'Branch Name',
      swift: 'SWIFT/BIC Code',
    },
    localBank: {
      bankName: 'Nepal Investment Mega Bank Ltd.',
      accountName: 'Tharlam Sakya Dharma Vihara',
      accountNumber: '02405020257510',
      branchName: 'Bouddha',
    },
    internationalBank: {
      bankName: 'Prabhu Bank Limited',
      accountName: 'THARLAM SANSAG NAMAGYAL LING SAKYA DHARMA BIHAR',
      accountNumber: '3260155862000019',
      swift: 'PRVUNPKA',
    },
  },
  ne: {
    eyebrow: 'बैंक विवरण',
    title: 'कसरी दान गर्ने',
    localTab: { title: 'स्थानीय', subtitle: 'नेपाल भित्र' },
    internationalTab: { title: 'अन्तर्राष्ट्रिय', subtitle: 'नेपाल बाहिर' },
    localTitle: 'स्थानीय बैंक ट्रान्सफर',
    internationalTitle: 'अन्तर्राष्ट्रिय बैंक ट्रान्सफर',
    copyBtn: 'प्रतिलिपि',
    copiedBtn: 'प्रतिलिपि भयो',
    labels: {
      bankName: 'बैंकको नाम',
      accountName: 'खाताको नाम',
      accountNumber: 'खाता नम्बर',
      branchName: 'शाखाको नाम',
      swift: 'स्विफ्ट कोड',
    },
    localBank: {
      bankName: 'नेपाल इन्भेष्टमेन्ट मेगा बैंक लि.',
      accountName: 'थार्लम साक्य धर्म विहार',
      accountNumber: '02405020257510',
      branchName: 'बौद्ध',
    },
    internationalBank: {
      bankName: 'प्रभु बैंक लिमिटेड',
      accountName: 'थार्लम सनसाग नमग्याल लिङ साक्य धर्म विहार',
      accountNumber: '3260155862000019',
      swift: 'PRVUNPKA',
    },
  },
  bo: {
    eyebrow: 'དངུལ་ཁང་གི་གནས་ཚུལ།',
    title: 'སྦྱིན་པ་གཏོང་སྟངས།',
    localTab: { title: 'ས་གནས།', subtitle: 'བལ་ཡུལ་ནང་།' },
    internationalTab: { title: 'རྒྱལ་སྤྱི།', subtitle: 'བལ་ཡུལ་ཕྱི་ལོགས།' },
    localTitle: 'ས་གནས་དངུལ་ཁང་བརྒྱུད་ནས་བསྒྱུར་བ།',
    internationalTitle: 'རྒྱལ་སྤྱི་དངུལ་ཁང་བརྒྱུད་ནས་བསྒྱུར་བ།',
    copyBtn: 'འདྲ་བཤུས།',
    copiedBtn: 'བཤུས་ཟིན།',
    labels: {
      bankName: 'དངུལ་ཁང་གི་མིང་།',
      accountName: 'དངུལ་ཁ་བྱང་གི་མིང་།',
      accountNumber: 'དངུལ་ཁ་བྱང་ཨང་ཀི།',
      branchName: 'ཡན་ལག་གི་མིང་།',
      swift: 'SWIFT ཨང་ཀི།',
    },
    localBank: {
      bankName: 'Nepal Investment Mega Bank Ltd.',
      accountName: 'ཐར་ལམ་ས་སྐྱ་དྷརྨ་བི་ཧར།',
      accountNumber: '02405020257510',
      branchName: 'བོད་ནཐ།',
    },
    internationalBank: {
      bankName: 'Prabhu Bank Limited',
      accountName: 'THARLAM SANSAG NAMAGYAL LING SAKYA DHARMA BIHAR',
      accountNumber: '3260155862000019',
      swift: 'PRVUNPKA',
    },
  },
};
