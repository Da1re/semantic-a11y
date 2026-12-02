import { CliSection } from './cli';
import { CompareSection } from './compare';
import { CtaSection } from './cta';
import { HeroSection } from './hero';
import { ReportPreviewSection } from './report-preview';
import { TeamSection } from './team';

export function LandingPage() {
  return (
    <>
      <HeroSection />
      <CompareSection />
      <TeamSection />
      <ReportPreviewSection />
      <CliSection />
      <CtaSection />
    </>
  );
}
