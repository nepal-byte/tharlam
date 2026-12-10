import { lazy, Suspense, useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';

// Editors are lazy-loaded: only the selected section's editor is downloaded,
// instead of bundling all 28 editors into the initial admin payload.
const HomeHeroEditor = lazy(() => import('../components/content/HomeHeroEditor'));
const HomeHeroTextEditor = lazy(() => import('../components/content/HomeHeroTextEditor'));
const HomeIntroEditor = lazy(() => import('../components/content/HomeIntroEditor'));
const HomeFoundationEditor = lazy(() => import('../components/content/HomeFoundationEditor'));
const HomeGraduatesEditor = lazy(() => import('../components/content/HomeGraduatesEditor'));
const HomeLeadershipEditor = lazy(() => import('../components/content/HomeLeadershipEditor'));
const HomeCtaEditor = lazy(() => import('../components/content/HomeCtaEditor'));
const AboutRootsEditor = lazy(() => import('../components/content/AboutRootsEditor'));
const AboutWhoWeAreEditor = lazy(() => import('../components/content/AboutWhoWeAreEditor'));
const AboutHeroEditor = lazy(() => import('../components/content/AboutHeroEditor'));
const AboutGuidanceEditor = lazy(() => import('../components/content/AboutGuidanceEditor'));
const AboutWhatWeDoEditor = lazy(() => import('../components/content/AboutWhatWeDoEditor'));
const AboutCtaEditor = lazy(() => import('../components/content/AboutCtaEditor'));
const ProgramsAcademicsEditor = lazy(() => import('../components/content/ProgramsAcademicsEditor'));
const ProgramsGradeLevelsEditor = lazy(() => import('../components/content/ProgramsGradeLevelsEditor'));
const ProgramsHeroEditor = lazy(() => import('../components/content/ProgramsHeroEditor'));
const StudentsHeroEditor = lazy(() => import('../components/content/StudentsHeroEditor'));
const StudentsDistrictsEditor = lazy(() => import('../components/content/StudentsDistrictsEditor'));
const GalleryEditor = lazy(() => import('../components/content/GalleryEditor'));
const AdmissionHeroEditor = lazy(() => import('../components/content/AdmissionHeroEditor'));
const AdmissionFormEditor = lazy(() => import('../components/content/AdmissionFormEditor'));
const DonateHeroEditor = lazy(() => import('../components/content/DonateHeroEditor'));
const DonateWhyEditor = lazy(() => import('../components/content/DonateWhyEditor'));
const ExpensesEditor = lazy(() => import('../components/content/ExpensesEditor'));
const DonateBankEditor = lazy(() => import('../components/content/DonateBankEditor'));
const DonateCtaEditor = lazy(() => import('../components/content/DonateCtaEditor'));
const ContactHeroEditor = lazy(() => import('../components/content/ContactHeroEditor'));
const ContactInfoAndFormEditor = lazy(() => import('../components/content/ContactInfoAndFormEditor'));
import { 
  Award, 
  Home, 
  Image as ImageIcon, 
  Mail, 
  Megaphone, 
  Shield, 
  Users,
  BookOpen,
  GraduationCap,
  HeartHandshake,
  Phone,
  FileText,
  CreditCard
} from 'lucide-react';

type PageId = 
  | 'home' 
  | 'about'
  | 'programs'
  | 'our-students'
  | 'gallery'
  | 'admission'
  | 'donate'
  | 'contact';

type SectionId =
  // Home
  | 'home-hero'
  | 'home-hero-text'
  | 'home-intro'
  | 'home-foundation'
  | 'home-graduates'
  | 'home-leadership'
  | 'home-cta'
  // About page sections
  | 'about-hero-main'
  | 'about-cta-main'
  | 'story-main'
  | 'who-we-are-main'
  | 'guidance-main'
  | 'what-we-do-main'
  // Programs
  | 'academics-main'
  | 'grade-levels-main'
  | 'programs-hero-main'
  // Our Students
  | 'districts-main'
  | 'students-hero-main'
  // Gallery
  | 'gallery-main'
  // Admission
  | 'admission-form-main'
  | 'admission-hero-main'

  | 'donate-why-main'
  | 'expenses-main'
   | 'donate-bank-main'
  | 'donate-hero-main'
  | 'donate-cta-main'

  | 'contact-hero-main'
  | 'contact-form-main';
  
  

const pages: { id: PageId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: BookOpen },
  { id: 'programs', label: 'Programs', icon: Award },
  { id: 'our-students', label: 'Our Students', icon: Users },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  { id: 'admission', label: 'Admission', icon: GraduationCap },
  { id: 'donate', label: 'Donate', icon: HeartHandshake },
  { id: 'contact', label: 'Contact', icon: Phone },
];

const sections: {
  page: PageId;
  id: SectionId;
  label: string;
  description: string;
  icon: typeof Home;
}[] = [
  // --- HOME PAGE SECTIONS ---
  { page: 'home', id: 'home-hero', label: 'Home Hero', description: 'Big photo at the top of the home page', icon: ImageIcon },
  { page: 'home', id: 'home-hero-text', label: 'Home Hero Text', description: 'Hero buttons and stat counters', icon: Megaphone },
  { page: 'home', id: 'home-intro', label: 'Home Intro', description: 'Intro section on the home page', icon: Home },
  { page: 'home', id: 'home-foundation', label: 'Home Foundation', description: 'Mission, vision & core values', icon: Shield },
  { page: 'home', id: 'home-graduates', label: 'Home Graduates', description: 'Graduate stats and community quote', icon: Award },
  { page: 'home', id: 'home-leadership', label: 'Home Leadership', description: 'Messages from our leaders', icon: Users },
  { page: 'home', id: 'home-cta', label: 'Home CTA', description: 'Call to action section on the home page', icon: Mail },

  // --- ABOUT PAGE SECTIONS ---
  { page: 'about', id: 'about-hero-main', label: 'About Hero', description: 'Top banner of the About page', icon: ImageIcon },
  { page: 'about', id: 'about-cta-main', label: 'About CTA', description: 'Call to action banner at page bottom', icon: Mail },
  { page: 'about', id: 'who-we-are-main', label: 'Who We Are', description: 'Intro section on the About page', icon: Users },
  { page: 'about', id: 'guidance-main', label: 'Our Guidance', description: 'What guides our practice', icon: Shield },
  { page: 'about', id: 'story-main', label: 'Our Story', description: 'History and background of the school', icon: BookOpen },
  { page: 'about', id: 'what-we-do-main', label: 'What We Do', description: 'Holistic education for the whole child', icon: Award },

  // --- PROGRAMS SECTIONS ---
  { page: 'programs', id: 'programs-hero-main', label: 'Programs Hero', description: 'Top banner of the Programs page', icon: ImageIcon },
  { page: 'programs', id: 'grade-levels-main', label: 'Grade Levels', description: 'Education for every stage', icon: Users },
  { page: 'programs', id: 'academics-main', label: 'Academics', description: 'Academic excellence and curriculum', icon: BookOpen },

  // --- OUR STUDENTS SECTIONS ---
  { page: 'our-students', id: 'districts-main', label: 'District Stories', description: 'Accordion of the 25 districts', icon: BookOpen },
  { page: 'our-students', id: 'students-hero-main', label: 'Students Hero', description: 'Top banner of the Students page', icon: ImageIcon },

  // --- GALLERY SECTIONS ---
  { page: 'gallery', id: 'gallery-main', label: 'Gallery Content', description: 'Photos, categories and hero banner', icon: ImageIcon },

  // --- ADMISSION PAGE SECTIONS ---
  { page: 'admission', id: 'admission-hero-main', label: 'Admission Hero', description: 'Top banner of the Admission page', icon: ImageIcon },
  { page: 'admission', id: 'admission-form-main', label: 'Form & FAQ', description: 'Application form and FAQ section', icon: FileText },

  { page: 'donate', id: 'donate-hero-main', label: 'Donate Hero', description: 'Top banner of the Donate page', icon: ImageIcon }, 
  { page: 'donate', id: 'donate-why-main', label: 'Why Donate', description: 'Reasons to support the school', icon: HeartHandshake },
  { page: 'donate', id: 'expenses-main', label: 'Financial Transparency', description: 'Where every rupee goes', icon: CreditCard },
  { page: 'donate', id: 'donate-bank-main', label: 'Bank Details', description: 'How to donate locally and internationally', icon: CreditCard },
   { page: 'donate', id: 'donate-cta-main', label: 'Donate CTA', description: 'WhatsApp call-to-action banner', icon: Mail },

   { page: 'contact', id: 'contact-hero-main', label: 'Contact Hero', description: 'Top banner of the Contact page', icon: Phone },
   { page: 'contact', id: 'contact-form-main', label: 'Contact Info & Form', description: 'Contact details and message form', icon: Mail },
];

export default function ManageContent() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [activeSection, setActiveSection] = useState<SectionId>('home-hero');

  const handlePageChange = (pageId: PageId) => {
    setActivePage(pageId);
    const firstSection = sections.find((s) => s.page === pageId);
    if (firstSection) {
      setActiveSection(firstSection.id);
    }
  };

  const visibleSections = sections.filter((s) => s.page === activePage);

  return (
    <div>
      <Breadcrumb items={[{ label: 'Dashboard', path: '/' }, { label: 'Manage Content' }]} />

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="page-title">Manage Content</h1>
          <p className="page-subtitle">Choose a page and section of the website to edit</p>
        </div>
      </div>

      <div className="mb-8 border-b border-border dark:border-graydark">
        <ul className="flex flex-wrap -mb-px text-sm font-medium text-center" role="tablist">
          {pages.map((page) => {
            const isActive = page.id === activePage;
            const Icon = page.icon;
            return (
              <li key={page.id} className="mr-2" role="presentation">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handlePageChange(page.id)}
                  className={`inline-flex items-center gap-2 p-4 border-b-2 rounded-t-lg transition-colors ${
                    isActive
                      ? 'text-primary border-brand bg-brand/10 font-semibold'
                      : 'border-transparent text-neutral-500 dark:text-neutral-300 hover:text-black hover:border-gray-300 dark:hover:text-white dark:hover:border-neutral-500'
                  }`}
                >
                  <Icon size={18} />
                  {page.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="grid grid-cols-1 gap-4 mb-8 sm:grid-cols-2 lg:grid-cols-3">
        {visibleSections.map((section) => {
          const Icon = section.icon;
          const isActive = section.id === activeSection;

          return (
            <button
              key={section.id}
              type="button"
              onClick={() => setActiveSection(section.id)}
              className={`card flex items-start gap-3 p-4 text-left transition-shadow hover:shadow-md ${
                isActive ? 'ring-2 ring-brand/40' : ''
              }`}
            >
              <div className={`h-10 w-10 shrink-0 rounded-lg flex items-center justify-center ${
                isActive ? 'bg-brand/10 text-primary' : 'bg-gray dark:bg-boxdark-2 text-bodydark'
              }`}>
                <Icon size={20} strokeWidth={1.75} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-black dark:text-white">{section.label}</p>
                <p className="text-xs text-body mt-1">{section.description}</p>
              </div>
            </button>
          );
        })}
      </div>

      {visibleSections.some(s => s.id === activeSection) && (
        <div className="mt-6 border-t border-border pt-6 dark:border-graydark">
          <Suspense fallback={<p className="py-8 text-sm text-body" aria-busy="true">Loading editor…</p>}>

          {/* Home Editors */}
          {activeSection === 'home-hero' && <HomeHeroEditor />}
          {activeSection === 'home-hero-text' && <HomeHeroTextEditor />}
          {activeSection === 'home-intro' && <HomeIntroEditor />}
          {activeSection === 'home-foundation' && <HomeFoundationEditor />}
          {activeSection === 'home-graduates' && <HomeGraduatesEditor />}
          {activeSection === 'home-leadership' && <HomeLeadershipEditor />}
          {activeSection === 'home-cta' && <HomeCtaEditor />}
          
          {/* About Editors */}
          {activeSection === 'about-hero-main' && <AboutHeroEditor />}
          {activeSection === 'about-cta-main' && <AboutCtaEditor />}
          {activeSection === 'who-we-are-main' && <AboutWhoWeAreEditor />}
          {activeSection === 'guidance-main' && <AboutGuidanceEditor />}
          {activeSection === 'what-we-do-main' && <AboutWhatWeDoEditor />}
          {activeSection === 'story-main' && <AboutRootsEditor />}

          {/* Programs Editors */}
          {activeSection === 'academics-main' && <ProgramsAcademicsEditor />}
          {activeSection === 'grade-levels-main' && <ProgramsGradeLevelsEditor />}
          {activeSection === 'programs-hero-main' && <ProgramsHeroEditor />}

          {/* Students Editors */}
          {activeSection === 'districts-main' && <StudentsDistrictsEditor />}
          {activeSection === 'students-hero-main' && <StudentsHeroEditor />}

          {/* Gallery Editors */}
          {activeSection === 'gallery-main' && <GalleryEditor />}

          {/* Admission Editors */}
          {activeSection === 'admission-hero-main' && <AdmissionHeroEditor />}
          {activeSection === 'admission-form-main' && <AdmissionFormEditor />}

          {/* Donate Editors */}
          {activeSection === 'donate-hero-main' && <DonateHeroEditor />}
          {activeSection === 'donate-why-main' && <DonateWhyEditor />}
          {activeSection === 'expenses-main' && <ExpensesEditor />}
          {activeSection === 'donate-bank-main' && <DonateBankEditor />}

          {activeSection === 'donate-cta-main' && <DonateCtaEditor />}

          {activeSection === 'contact-hero-main' && <ContactHeroEditor />}
          {activeSection === 'contact-form-main' && <ContactInfoAndFormEditor />}
          </Suspense>
        </div>
      )}
    </div>
  );
}