import { AvailabilitySection } from "@/components/AvailabilitySection";
import { CaseStudySection } from "@/components/CaseStudySection";
import { ContactSection } from "@/components/ContactSection";
import { CreditsSection } from "@/components/CreditsSection";
import { EditSuiteHero } from "@/components/EditSuiteHero";
import { Footer } from "@/components/Footer";
import { GradeComparisonSection } from "@/components/GradeComparisonSection";
import { KindWordsSection } from "@/components/KindWordsSection";
import { Navbar } from "@/components/Navbar";
import { PortfolioShell } from "@/components/PortfolioShell";
import { RatesSection } from "@/components/RatesSection";
import { SelectedWorkSection } from "@/components/SelectedWorkSection";

export default function HomePage() {
  return (
    <PortfolioShell>
      <div className="min-h-screen text-[var(--ink)]">
        <Navbar />
        <main>
          <EditSuiteHero />
          <CreditsSection />
          <SelectedWorkSection />
          <CaseStudySection />
          <GradeComparisonSection />
          <RatesSection />
          <KindWordsSection />
          <AvailabilitySection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </PortfolioShell>
  );
}
