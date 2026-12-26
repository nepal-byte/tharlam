import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export type { ContentLang };

export const STUDENTS_DISTRICTS_LANGUAGES = HOME_INTRO_LANGUAGES;

// We store the image counts statically based on your frontend code
export const DISTRICT_IMAGE_COUNTS = [3, 3, 4, 4, 4, 3, 4, 2, 2, 4, 2, 2, 2, 3, 3, 1, 2, 2, 3, 3, 2, 3, 3, 2, 2];

export interface DistrictItem {
  name: string;
  content: string;
}

export interface StudentsDistrictsText {
  title: string;
  items: DistrictItem[];
}

export interface DistrictItemOverride {
  name?: string;
  content?: string;
}

export interface StudentsDistrictsOverride {
  title?: string;
  items?: DistrictItemOverride[];
}

export type StudentsDistrictsOverrides = Partial<Record<ContentLang, StudentsDistrictsOverride>>;

export const studentsDistrictsDefaults: Record<ContentLang, StudentsDistrictsText> = {
  en: {
    title: 'Stories of the Villages of Our Young Monks',
    items: Array.from({ length: 25 }, (_, i) => ({
      name: `District ${i + 1} Name`,
      content: `This is the story of District ${i + 1}. Here we talk about the villages, the students' backgrounds, and the unique culture they bring to the monastery.\n\nThis is a second paragraph for District ${i + 1} to show how the text splits nicely.`
    })),
  },
  ne: {
    title: 'हाम्रा युवा भिक्षुहरूका गाउँहरूको कथा',
    items: Array.from({ length: 25 }, (_, i) => ({
      name: `जिल्ला ${i + 1} को नाम`,
      content: `यो जिल्ला ${i + 1} को कथा हो। यहाँ हामी गाउँहरू, विद्यार्थीहरूको पृष्ठभूमि र उनीहरूले गुम्बामा ल्याउने अद्वितीय संस्कृतिको बारेमा कुरा गर्छौं।\n\nयो जिल्ला ${i + 1} को लागि दोस्रो अनुच्छेद हो।`
    })),
  },
  bo: {
    title: 'ང་ཚོའི་གཞོན་ནུའི་དགོན་པའི་སློབ་མ་ཚོའི་གྲོང་ཚོའི་སྒྲུང་།',
    items: Array.from({ length: 25 }, (_, i) => ({
      name: `རྫོང་ཁག ${i + 1} གི་མིང་།`,
      content: `འདི་ནི་རྫོང་ཁག ${i + 1} གི་སྒྲུང་ཡིན། འདིར་ང་ཚོས་གྲོང་ཚོ་དང་། སློབ་མ་ཚོའི་རྒྱབ་ལྗོངས། དགོན་པར་ཁྱེར་ཡོང་བའི་རིག་གནས་ཁྱད་པར་བ་བཅས་ཀྱི་སྐོར་ལ་བཤད་པ་ཡིན།\n\nའདི་ནི་རྫོང་ཁག ${i + 1} གི་ཚིག་སྡེ་གཉིས་པ་ཡིན།`
    })),
  },
};







// ─────────────────────────────────────────────────────────────────────────────
// District Images (Shared across languages)
// ─────────────────────────────────────────────────────────────────────────────
