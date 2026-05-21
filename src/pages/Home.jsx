import HeroSection from '../components/HeroSection';
import TrustedBy from '../components/TrustedBy';
import FeaturesSection from '../components/FeaturesSection';
import DashboardPreview from '../components/DashboardPreview';
import PricingSection from '../components/PricingSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FAQAccordion from '../components/FAQAccordion';
import CTASection from '../components/CTASection';

const Home = () => {
  return (
    <main style={{ flexGrow: 1, position: 'relative', width: '100%' }}>
      <HeroSection />
      <TrustedBy />
      <FeaturesSection />
      <DashboardPreview />
      <PricingSection />
      <TestimonialsSection />
      <FAQAccordion />
      <CTASection />
    </main>
  );
};

export default Home;
