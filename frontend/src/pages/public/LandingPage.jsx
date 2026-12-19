import HeroSection from '@/components/landing/HeroSection';
import MetricsStrip from '@/components/landing/MetricsStrip';
import FeatureCards from '@/components/landing/FeatureCards';
import ProcessPipeline from '@/components/landing/ProcessPipeline';
import RolesSection from '@/components/landing/RolesSection';
import AboutSection from '@/components/landing/AboutSection';

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <MetricsStrip />
      <FeatureCards />
      <ProcessPipeline />
      <RolesSection />
      <AboutSection />
    </>
  );
}