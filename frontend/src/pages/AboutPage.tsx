import AboutHero from '../components/about/AboutHero';
import AboutRoots from '../components/about/AboutRoots';
import AboutWhoWeAre from '../components/about/AboutWhoWeAre';
import WhatGuidesSection from '../components/about/WhatGuidesSection';
import WhatWeDoSection from '../components/about/WhatWeDoSection';
import AboutCTA from '../components/about/AboutCTA';

export default function AboutPage() {
  return (
    <div>
      <AboutHero />
      <AboutRoots />
      <AboutWhoWeAre />
      <WhatGuidesSection />
      <WhatWeDoSection />
      <AboutCTA />
    </div>
  );
}