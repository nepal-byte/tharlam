import ProgramsHero from '../components/programs/ProgramsHero';
import ProgramsAcademics from '../components/programs/ProgramsAcademics';
import ProgramsGradeLevels from '../components/programs/ProgramsGradeLevels';

export default function ProgramsPage() {
  return (
    <div>
      <ProgramsHero />
      <ProgramsAcademics />
      <ProgramsGradeLevels />
    </div>
  );
}