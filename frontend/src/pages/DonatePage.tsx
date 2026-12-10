import DonateHero from '../components/donate/DonateHero';
import DonateWhy from '../components/donate/DonateWhy';
import Expenses from '../components/donate/Expenses';
import DonateBankDetails from '../components/donate/DonateBankDetails';
import DonateCTA from '../components/donate/DonateCTA';

export default function DonatePage() {
  return (
    <div>
     <DonateHero />
<Expenses />
<DonateWhy />
<DonateBankDetails />
<DonateCTA />
    </div>
  );
}