import HomeHero from '../components/home/HomeHero';
import HomeHeroText from '../components/home/HomeHeroText'; 
import HomeIntro from '../components/home/HomeIntro';
import HomeFoundation from '../components/home/HomeFoundation';
import HomeGraduates from '../components/home/HomeGraduates'; // <-- New Import
import HomeLeadership from '../components/home/HomeLeadership'; 
import HomeCTA from '../components/home/HomeCTA';

export default function HomePage() {
  return (
    <div>
      <HomeHero />
      <HomeHeroText /> 
      <HomeIntro />
      <HomeFoundation />
      <HomeGraduates /> {/* <-- Added here */}
      <HomeLeadership />
      <HomeCTA />
    </div>
  );
}