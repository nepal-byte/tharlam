import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const HOME_LEADERSHIP_LANGUAGES = HOME_INTRO_LANGUAGES;

/** The section has 3 leaders, each with 3 message paragraphs. */
export const LEADER_COUNT = 3;
export const MESSAGE_PARAGRAPHS = 3;

export interface LeaderText {
  name: string;
  role: string;
  imageLabel: string;
  message: string[];
  inspiration: string;
}

export interface HomeLeadershipText {
  eyebrow: string;
  title1: string;
  title2: string;
  leaders: LeaderText[];
}

export interface LeaderOverride {
  name?: string;
  role?: string;
  imageLabel?: string;
  message?: (string | undefined)[];
  inspiration?: string;
}

export interface HomeLeadershipOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  leaders?: LeaderOverride[];
}

export type HomeLeadershipOverrides = Partial<Record<ContentLang, HomeLeadershipOverride>>;

export const homeLeadershipDefaults: Record<ContentLang, HomeLeadershipText> = {
  en: {
    eyebrow: 'Leadership',
    title1: 'Messages from',
    title2: 'our leaders.',
    leaders: [
      {
        name: 'H.E. Dezhun Rinpoche',
        role: 'Head of Tharlam Monastery',
        imageLabel: 'H.E. Dezhun Rinpoche',
        message: [
          "To nourish a child's heart with the Sakya tradition is to keep the flame of dharma burning brightly for generations to come. In establishing a sacred haven for learning, we pass down not only ancient wisdom, but also the eternal virtues of peace, patience, and altruism.",
          "Education rooted in spiritual integrity serves as a protective light for young minds, guiding them through life's complexities with grace and clarity. When our children learn to act with selfless intention and moral awareness, their knowledge becomes a tool for healing and harmony across society.",
          "May your support bring peace, wisdom, and boundless merit to all. We offer our heartfelt blessings to every teacher, student, and benefactor who walks alongside us in this noble effort.",
        ],
        inspiration:
          "Just as a single raindrop contributes to a vast ocean, every act of generosity creates waves of benefit across the world.",
      },
      {
        name: 'Tenpa Gyaltsen',
        role: 'Principal',
        imageLabel: 'Principal Tenpa Gyaltsen',
        message: [
          "Supporting a child's education is like planting the seed of wisdom in this world. At Tharlam Manjushree Community School, we nurture every child with great care, ensuring that their intellectual growth is deeply rooted in loving-kindness, discipline, and moral integrity.",
          "In an ever-changing world, our goal is to provide a balanced learning environment where traditional Sakya Buddhist values walk hand-in-hand with modern academic excellence. By fostering both academic curiosity and spiritual grounding, we empower our students to walk through life with confidence, clarity, and genuine compassion for others.",
          "We warmly invite you to walk this path with us—gently, generously, and with joy. Together, as a dedicated community of teachers, parents, and supporters, we can light the way for the next generation to make a positive impact on the world around them.",
        ],
        inspiration:
          "As a lamp lights another lamp, thousands of lamps can be lit from one. So too, wisdom shared spreads boundless benefit.",
      },
      {
        name: 'Yanze Sherpa',
        role: 'Vice Principal',
        imageLabel: 'Vice Principal Yanze Sherpa',
        message: [
          "True education is not merely about gaining knowledge, but about cultivating a compassionate heart and a grounded mind. Our daily commitment is to create a welcoming and encouraging space where every student feels seen, valued, and inspired to reach their fullest potential.",
          "We work closely with our dedicated faculty to ensure that our secular subjects are taught with rigor, creativity, and modern methodology. By harmonizing academic discipline with mindful self-reflection, we guide our young learners to develop strong critical thinking skills while remaining deeply anchored in their cultural values.",
          "Together, we guide our students to grow with confidence and kindness. It is a true honor to partner with our families and local community to shape strong, resilient, and caring future leaders.",
        ],
        inspiration:
          "When compassion guides our actions, every small deed becomes a stepping stone toward peace for all beings.",
      },
    ],
  },
  ne: {
    eyebrow: 'नेतृत्व',
    title1: 'हाम्रा अगुवाहरूको',
    title2: 'सन्देश।',
    leaders: [
      {
        name: 'महामहिम देझुन रिन्पोछे',
        role: 'थार्लम गुम्बाका प्रमुख',
        imageLabel: 'महामहिम देझुन रिन्पोछे',
        message: [
          "साक्य परम्परासँगै बालबालिकाको हृदयलाई पोषण गर्नु भनेको आगामी पुस्ताका लागि धर्मको ज्योतिलाई चम्किलो रूपमा ज्वलन्त राख्नु हो। शिक्षाको लागि एक पवित्र स्थानको स्थापना गर्दा, हामी केवल प्राचीन ज्ञान मात्र होइन, शान्ति, धैर्य र परोपकारका शाश्वत गुणहरू पनि हस्तान्तरण गर्छौं।",
          "आध्यात्मिक अखण्डतामा जरा गाडेको शिक्षाले युवा मनहरूको लागि एक रक्षामय प्रकाशको रूपमा काम गर्दछ, जसले उनीहरूलाई जीवनका जटिलताहरू बीच सौन्दर्य र स्पष्टताका साथ डोर्याउँछ। जब हाम्रा बालबालिकाले निस्वार्थ भावना र नैतिक चेतनाका साथ कार्य गर्न सिक्छन्, उनीहरूको ज्ञान समाजभरि उपचार र सद्भावको साधन बन्छ।",
          "तपाईंहरूको समर्थनले सबैलाई शान्ति, ज्ञान र असीम पुण्य प्रदान गरोस्। यस महान् प्रयासमा हामीसँगै हिँड्ने हरेक शिक्षक, विद्यार्थी र शुभचिन्तकलाई हामी हार्दिक आशीर्वाद प्रदान गर्दछौं।",
        ],
        inspiration:
          "जसरी एउटा सानो वर्षाको थोपाले विशाल महासागरमा योगदान पुर्‍याउँछ, त्यसैगरी उदारताको हरेक कार्यले संसारभरि फाइदाको लहर सिर्जना गर्दछ।",
      },
      {
        name: 'तेन्पा ग्याल्त्सेन',
        role: 'प्रधानाध्यापक',
        imageLabel: 'प्रधानाध्यापक तेन्पा ग्याल्त्सेन',
        message: [
          "बालबालिकाको शिक्षामा समर्थन गर्नु भनेको यस संसारमा ज्ञानको बीउ रोप्नु जस्तै हो। थार्लम मञ्जुश्री सामुदायिक विद्यालयमा, हामी प्रत्येक बालबालिकालाई ठूलो हेरचाहका साथ हुर्काउँछौं, यो सुनिश्चित गर्दै कि उनीहरूको बौद्धिक विकास प्रेम, अनुशासन र नैतिक अखण्डतामा गहिरो रूपमा जरा गाडेको छ।",
          "सधैं परिवर्तन भइरहने संसारमा, हाम्रो लक्ष्य एउटा सन्तुलित सिकाइ वातावरण प्रदान गर्नु हो जहाँ परम्परागत साक्य बौद्ध मूल्यमान्यताहरू आधुनिक शैक्षिक उत्कृष्टतासँग हातेमालो गरेर अघि बढ्छन्। शैक्षिक जिज्ञासा र आध्यात्मिक जग दुवैलाई प्रवर्द्धन गरेर, हामी आफ्ना विद्यार्थीहरूलाई आत्मविश्वास, स्पष्टता र अरू प्रति वास्तविक करुणाका साथ जीवनयापन गर्न सक्षम बनाउँछौं।",
          "हामी तपाईंहरूलाई यो बाटोमा हामीसँगै हिँड्न—मृदु, उदार र खुशीका साथ—हार्दिक आमन्त्रण गर्दछौं। शिक्षक, अभिभावक र समर्थकहरूको समर्पित समुदायको रूपमा, हामी मिलेर आगामी पुस्ताले आफ्नो वरिपरिको संसारमा सकारात्मक प्रभाव पार्न बाटो देखाउन सक्छौं।",
        ],
        inspiration:
          "जसरी एउटा दियोले अर्को दियो बाल्छ, एउटाबाट हजारौं दियो बाल्न सकिन्छ। त्यसैगरी, बाँडिएको ज्ञानले असीम फाइदा फैलाउँछ।",
      },
      {
        name: 'यान्जे शेर्पा',
        role: 'उप-प्रधानाध्यापक',
        imageLabel: 'उप-प्रधानाध्यापक यान्जे शेर्पा',
        message: [
          "वास्तविक शिक्षा केवल ज्ञान आर्जन गर्नु मात्र होइन, यो करुणामय हृदय र स्थिर मनको खेती गर्नु हो। हाम्रो दैनिक प्रतिबद्धता एउटा यस्तो स्वागतयोग्य र प्रोत्साहनपूर्ण वातावरण सिर्जना गर्नु हो जहाँ प्रत्येक विद्यार्थीले आफूलाई देखिएको, मूल्यवान र आफ्नो पूर्ण क्षमतासम्म पुग्न प्रेरित भएको महसुस गर्छन्।",
          "हामी हाम्रो समर्पित शिक्षक समूहसँग मिलेर काम गर्छौं ताकि हाम्रा धर्मनिरपेक्ष विषयहरू कडाई, रचनात्मकता र आधुनिक पद्धतिका साथ सिकाइयोस् भनी सुनिश्चित गरौं। शैक्षिक अनुशासनलाई सचेत आत्म-चिन्तनसँग मिलाएर, हामी आफ्ना युवा सिकाइकर्ताहरूलाई उनीहरूको सांस्कृतिक मूल्यमान्यतामा गहिरो रूपमा जरा गाड्दै बलियो आलोचनात्मक सोच सीप विकास गर्न मार्गदर्शन गर्छौं।",
          "सँगै मिलेर, हामी आफ्ना विद्यार्थीहरूलाई आत्मविश्वास र दयालुताका साथ बढ्न मार्गदर्शन गर्छौं। बलिया, लचिला र हेरचाह गर्ने भविष्यका नेताहरूको आकार दिन हाम्रा परिवार र स्थानीय समुदायसँग साझेदारी गर्नु वास्तवमै गौरवको कुरा हो।",
        ],
        inspiration:
          "जब करुणाले हाम्रा कार्यहरूलाई मार्गदर्शन गर्छ, हरेक सानो काम सबै प्राणीहरूको शान्तितर्फको एउटा सिँढी बन्छ।",
      },
    ],
  },
  bo: {
    eyebrow: 'འགོ་ཁྲིད།',
    title1: 'ང་ཚོའི་འགོ་ཁྲིད་པའི་',
    title2: 'བརྡ་འཕྲིན།',
    leaders: [
      {
        name: 'མཆོག་སྤྲུལ་བདེ་བཞུན་རིན་པོ་ཆེ།',
        role: 'ཐར་ལམ་དགོན་པའི་འགོ་ཁྲིད།',
        imageLabel: 'མཆོག་སྤྲུལ་བདེ་བཞུན་རིན་པོ་ཆེ།',
        message: [
          "བྱིས་པའི་སྙིང་ལ་ས་སྐྱའི་སྲོལ་རྒྱུན་གྱིས་གསོ་སྐྱོང་བྱེད་པ་ནི་མི་རབས་ནས་མི་རབས་བར་ཆོས་ཀྱི་མེ་ཏོག་གསལ་པོར་འབར་བར་བྱེད་པ་ཡིན། ཤེས་ཡོན་གྱི་གནས་དམ་པ་ཞིག་བཙུགས་པའི་ཐོག་ནས་ང་ཚོས་གནའ་བོའི་ཤེས་རབ་ཁོ་ན་མིན་པར། ཞི་བདེ་དང་། བཟོད་པ། རང་དོན་མི་འདོད་པ་བཅས་ཀྱི་རྟག་ཏུ་གནས་པའི་དགེ་བ་ཡང་བརྒྱུད་དེ་སྤྲོད་བཞིན་ཡོད།",
          "ཐུགས་ཀྱི་དྲང་བདེན་ལ་རྨང་གཞི་བཅོལ་བའི་ཤེས་ཡོན་དེ་ནི་གཞོན་ནུའི་བློ་ལ་སྲུང་སྐྱོབ་ཀྱི་འོད་ཟེར་ཞིག་ཡིན་ཏེ། མི་ཚེའི་འཐབ་རྩོད་ཀྱི་བར་ནས་ཁོང་ཚོ་གཟི་བརྗིད་དང་གསལ་བའི་སྒོ་ནས་ཁྲིད་པར་བྱེད། ང་ཚོའི་བྱིས་པ་ཚོས་རང་དོན་མི་འདོད་པའི་བསམ་པ་དང་ཚུལ་ཁྲིམས་ཀྱི་ཤེས་པ་ལྡན་པའི་སྒོ་ནས་བྱ་བ་སྒྲུབ་པར་སྦྱོང་བ་ན། ཁོང་ཚོའི་ཤེས་ཡོན་དེ་སྤྱི་ཚོགས་ཡོངས་ལ་བསིལ་འདུག་དང་མཐུན་སྒྲིལ་གྱི་ཡོ་བྱད་དུ་འགྱུར་བར་བྱེད།",
          "ཁྱེད་ཀྱི་རྒྱབ་སྐྱོར་གྱིས་ཞི་བདེ་དང་། ཤེས་རབ། ཚད་མེད་པའི་བསོད་ནམས་བཅས་ཐམས་ཅད་ལ་འབྱུང་བར་ཤོག ང་ཚོ་དང་མཉམ་དུ་འགྲོ་བའི་དགེ་རྒན་དང་། སློབ་མ། སྦྱིན་བདག་ཚང་མར་ང་ཚོས་སྙིང་ནས་བཀྲ་ཤིས་བདེ་ལེགས་ཀྱི་སྨོན་ལམ་འདེབས།",
        ],
        inspiration:
          "ཆུ་ཐིག་གཅིག་གིས་རྒྱ་མཚོ་ཆེན་པོར་ཕན་པ་བཞིན། སྦྱིན་པའི་བྱ་བ་རེ་རེས་འཛམ་གླིང་ཡོངས་ལ་ཕན་བདེའི་རྦ་རླབས་བཟོ་བར་བྱེད།",
      },
      {
        name: 'བསྟན་པ་རྒྱལ་མཚན།',
        role: 'སློབ་དཔོན་ཆེན་པོ།',
        imageLabel: 'སློབ་དཔོན་ཆེན་པོ་བསྟན་པ་རྒྱལ་མཚན།',
        message: [
          "བྱིས་པའི་ཤེས་ཡོན་ལ་རྒྱབ་སྐྱོར་བྱེད་པ་ནི་འཛམ་གླིང་འདིར་ཤེས་རབ་ཀྱི་ས་བོན་འཛུགས་པ་དང་འདྲ། ཐར་ལམ་མཉཛུཤྲཱི་སྤྱི་ཚོགས་སློབ་གྲྭར་ང་ཚོས་བྱིས་པ་རེ་རེ་ལ་བརྩེ་བ་ཆེན་པོས་གསོ་སྐྱོང་བྱེད་པ་དང་། ཁོང་ཚོའི་བློ་གྲོས་ཀྱི་འཕེལ་རྒྱས་དེ་བྱམས་པ་དང་། ཁྲིམས་ལུགས། ཐུགས་ཀྱི་དྲང་བདེན་བཅས་ཀྱི་རྨང་གཞིའི་སྟེང་དུ་གཏིང་ཟབ་པོར་བཅོལ་བར་བྱེད།",
          "འགྱུར་བ་རྒྱུན་མི་ཆད་པའི་འཛམ་གླིང་ཞིག་ན། ང་ཚོའི་དམིགས་ཡུལ་ནི་ས་སྐྱའི་བོད་བརྒྱུད་ནང་བསྟན་གྱི་རིན་ཐང་དང་དེང་རབས་ཀྱི་སློབ་གཉེར་ཕུལ་དུ་བྱུང་བ་ཟུང་འབྲེལ་བྱས་པའི་སློབ་སྦྱོང་གི་ཁོར་ཡུག་སྙོམས་པོ་ཞིག་མཁོ་སྤྲོད་བྱེད་པ་ཡིན། སློབ་གཉེར་གྱི་དོ་སྣང་དང་ཐུགས་ཀྱི་རྨང་གཞི་གཉིས་ཀ་གསོ་སྐྱོང་བྱེད་པའི་སྒོ་ནས། ང་ཚོས་ང་ཚོའི་སློབ་མ་ཚོ་ལ་ཡིད་ཆེས་དང་། གསལ་བ། གཞན་ལ་སྙིང་རྗེ་བཅས་ཀྱི་སྒོ་ནས་མི་ཚེའི་བར་ནས་འགྲོ་བར་ནུས་པ་སྤྲོད་བཞིན་ཡོད།",
          "ང་ཚོ་དང་མཉམ་དུ་ལམ་འདིར་འགྲོ་བར་ང་ཚོས་ཁྱེད་ལ་བརྩེ་བས་མཉམ་ཞུགས་གནང་བར་ཞུ།—ལྷིང་པོ། དགྱེས་པོ། དགའ་བ་བཅས་ཀྱི་སྒོ་ནས། དགེ་རྒན་དང་། ཕ་མ། རྒྱབ་སྐྱོར་བ་བཅས་ཀྱི་སྤྱི་ཚོགས་ཞིག་ཏུ་མཉམ་དུ་ང་ཚོས་མི་རབས་རྗེས་མ་ལ་ཕན་པའི་ཤུགས་རྐྱེན་བཟོ་ཐུབ་པའི་ཆེད་དུ་ལམ་གསལ་པོར་བཟོ་ཐུབ།",
        ],
        inspiration:
          "མར་མེ་གཅིག་གིས་མར་མེ་གཞན་ཞིག་བརྟེན་ནས་མར་མེ་སྟོང་ཕྲག་བརྟེན་ཐུབ་པ་བཞིན། ཤེས་རབ་བརྒྱུད་དེ་སྤྲོད་པས་ཚད་མེད་པའི་ཕན་བདེ་ཁྱབ་པར་བྱེད།",
      },
      {
        name: 'ཡན་ཟེ་ཤར་པ།',
        role: 'སློབ་དཔོན་གཞོན་པ།',
        imageLabel: 'སློབ་དཔོན་གཞོན་པ་ཡན་ཟེ་ཤར་པ།',
        message: [
          "ཤེས་ཡོན་གྱི་དོན་དངོས་ནི་ཤེས་བྱ་ཁོ་ན་ཐོབ་པ་མིན་པར། སྙིང་རྗེ་ལྡན་པའི་སྙིང་དང་རྨང་གཞི་ལྡན་པའི་བློ་གསོ་སྐྱོང་བྱེད་པ་ཡིན། ང་ཚོའི་ཉིན་རེའི་ཁས་ལེན་ནི་སློབ་མ་རེ་རེ་ལ་མཐོང་བ། རིན་ཐང་ལྡན་པ། ཁོང་ཚོའི་ནུས་པའི་ཚད་མཐོ་ཤོས་ལ་སླེབས་པར་སྐུལ་འདེད་བྱེད་པའི་སེམས་ཤུགས་སྤྲོད་པའི་བརྟན་པོ་དང་སྤྲོ་སྣང་ལྡན་པའི་སྤྱི་ཚོགས་ཤིག་བཟོ་བ་ཡིན།",
          "ང་ཚོས་ང་ཚོའི་དགེ་རྒན་རྣམས་དང་མཉམ་དུ་ཉེ་བར་ལས་ཀ་བྱས་ཏེ། ང་ཚོའི་འཇིག་རྟེན་གྱི་སློབ་གཞི་དེ་དག་ཚད་ལྡན་དང་། གསར་གཏོད། དེང་རབས་ཀྱི་ཐབས་ལམ་བཅས་ཀྱིས་ཁྲིད་པར་བྱེད། སློབ་གཉེར་གྱི་ཁྲིམས་ལུགས་དང་དྲན་པ་ལྡན་པའི་རང་ཉིད་ལ་དཔྱད་པ་གཉིས་མཐུན་སྒྲིག་བྱེད་པའི་སྒོ་ནས། ང་ཚོས་ང་ཚོའི་སློབ་མ་གཞོན་ནུ་ཚོ་ལ་བསམ་བློ་གསལ་པོའི་ནུས་པ་བརྟན་པོར་འཕེལ་རྒྱས་གཏོང་བ་དང་ཆབས་ཅིག་ཁོང་ཚོའི་རིག་གནས་ཀྱི་རིན་ཐང་ནང་གཏིང་ཟབ་པོར་གནས་པར་ཁྲིད་བཞིན་ཡོད།",
          "མཉམ་དུ་ང་ཚོས་ང་ཚོའི་སློབ་མ་ཚོ་ལ་ཡིད་ཆེས་དང་བྱམས་པ་བཅས་ཀྱིས་འཚར་ལོངས་བྱེད་པར་ཁྲིད་བཞིན་ཡོད། ང་ཚོའི་ཁྱིམ་ཚང་དང་ས་གནས་ཀྱི་སྤྱི་ཚོགས་དང་མཉམ་དུ་བརྟན་པོ་དང་། སྙིང་རྗེ་ལྡན་པའི་མ་འོངས་པའི་འགོ་ཁྲིད་པ་བཟོ་བར་མཉམ་ལས་བྱེད་པ་ནི་གཟི་བརྗིད་ཀྱི་དོན་ཡིན།",
        ],
        inspiration:
          "སྙིང་རྗེས་ང་ཚོའི་བྱ་བ་ཁྲིད་པ་ན། བྱ་བ་ཆུང་བ་རེ་རེ་ནི་སེམས་ཅན་ཐམས་ཅད་ཀྱི་ཞི་བདེའི་ཕྱོགས་སུ་བསྐྱོད་པའི་གོམ་པ་ཞིག་ཏུ་འགྱུར་བར་བྱེད།",
      },
    ],
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): HomeLeadershipOverride {
  const result: HomeLeadershipOverride = {};

  (['eyebrow', 'title1', 'title2'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });

  if (Array.isArray(value.leaders)) {
    result.leaders = value.leaders.map((entry) => {
      const item = isRecord(entry) ? entry : {};
      const leader: LeaderOverride = {};
      (['name', 'role', 'imageLabel', 'inspiration'] as const).forEach((field) => {
        const text = asString(item[field]);
        if (text !== undefined) leader[field] = text;
      });
      if (Array.isArray(item.message)) leader.message = item.message.map(asString);
      return leader;
    });
  }

  return result;
}

export function getHomeLeadershipOverrides(): HomeLeadershipOverrides {
  const stored = readSiteContent().homeLeadership;
  if (!isRecord(stored)) return {};

  const overrides: HomeLeadershipOverrides = {};
  HOME_LEADERSHIP_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getHomeLeadershipText(lang: ContentLang): HomeLeadershipText {
  const defaults = homeLeadershipDefaults[lang];
  const override = getHomeLeadershipOverrides()[lang];
  if (!override) return defaults;

  return {
    eyebrow: override.eyebrow ?? defaults.eyebrow,
    title1: override.title1 ?? defaults.title1,
    title2: override.title2 ?? defaults.title2,
    leaders: defaults.leaders.map((leader, index) => {
      const saved = override.leaders?.[index];
      return {
        name: saved?.name ?? leader.name,
        role: saved?.role ?? leader.role,
        imageLabel: saved?.imageLabel ?? leader.imageLabel,
        message: leader.message.map((paragraph, i) => saved?.message?.[i] ?? paragraph),
        inspiration: saved?.inspiration ?? leader.inspiration,
      };
    }),
  };
}

export function hasHomeLeadershipOverride(lang: ContentLang): boolean {
  return Object.keys(getHomeLeadershipOverrides()[lang] ?? {}).length > 0;
}

export function saveHomeLeadershipText(lang: ContentLang, text: HomeLeadershipText): boolean {
  const overrides = getHomeLeadershipOverrides();
  overrides[lang] = {
    eyebrow: text.eyebrow,
    title1: text.title1,
    title2: text.title2,
    leaders: text.leaders.map((leader) => ({ ...leader, message: [...leader.message] })),
  };
  return writeSiteContent({ ...readSiteContent(), homeLeadership: overrides });
}

export function resetHomeLeadershipText(lang: ContentLang): boolean {
  const overrides = getHomeLeadershipOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.homeLeadership;
  else siteContent.homeLeadership = overrides;
  return writeSiteContent(siteContent);
}

// ─────────────────────────────────────────────────────────────────────────────
// Leader photos — one per leader, shared by all languages
// ─────────────────────────────────────────────────────────────────────────────

const IMAGE_DATA_URL = /^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+/=]+$/;

export function getHomeLeadershipImages(): (string | null)[] {
  const stored = readSiteContent().homeLeadershipImages;
  return Array.from({ length: LEADER_COUNT }, (_, index) => {
    const value = isRecord(stored) ? stored[String(index)] : null;
    return typeof value === 'string' && IMAGE_DATA_URL.test(value) ? value : null;
  });
}

export function saveHomeLeadershipImage(index: number, dataUrl: string): boolean {
  if (!IMAGE_DATA_URL.test(dataUrl)) return false;
  const stored = readSiteContent().homeLeadershipImages;
  const next: Record<string, unknown> = isRecord(stored) ? { ...stored } : {};
  next[String(index)] = dataUrl;
  return writeSiteContent({ ...readSiteContent(), homeLeadershipImages: next });
}

export function resetHomeLeadershipImage(index: number): boolean {
  const siteContent = readSiteContent();
  const stored = siteContent.homeLeadershipImages;
  if (isRecord(stored)) {
    const next: Record<string, unknown> = { ...stored };
    delete next[String(index)];
    if (Object.keys(next).length === 0) delete siteContent.homeLeadershipImages;
    else siteContent.homeLeadershipImages = next;
  }
  return writeSiteContent(siteContent);
}