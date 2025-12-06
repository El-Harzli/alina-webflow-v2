import { useState, useEffect } from "react";

// Featured Properties Options
import FeaturedPropertiesOption1 from "./FeaturedPropertiesOption1";
import FeaturedPropertiesOption2 from "./FeaturedPropertiesOption2";
import FeaturedPropertiesOption3 from "./FeaturedPropertiesOption3";

// Trust & Social Proof Options
import TrustProofOption1 from "./TrustProofOption1";
import TrustProofOption2 from "./TrustProofOption2";
import TrustProofOption3 from "./TrustProofOption3";

// Why Choose Us Options
import WhyChooseUsOption1 from "./WhyChooseUsOption1";
import WhyChooseUsOption2 from "./WhyChooseUsOption2";
import WhyChooseUsOption3 from "./WhyChooseUsOption3";

// How It Works Options
import HowItWorksOption1 from "./HowItWorksOption1";
import HowItWorksOption2 from "./HowItWorksOption2";
import HowItWorksOption3 from "./HowItWorksOption3";

// Location Highlights Options
import LocationHighlightsOption1 from "./LocationHighlightsOption1";
import LocationHighlightsOption2 from "./LocationHighlightsOption2";
import LocationHighlightsOption3 from "./LocationHighlightsOption3";

// Stats & Achievements Options
import StatsAchievementsOption1 from "./StatsAchievementsOption1";
import StatsAchievementsOption2 from "./StatsAchievementsOption2";
import StatsAchievementsOption3 from "./StatsAchievementsOption3";

// FAQ Options
import FAQOption1 from "./FAQOption1";
import FAQOption2 from "./FAQOption2";
import FAQOption3 from "./FAQOption3";

// Final CTA Options
import FinalCTAOption1 from "./FinalCTAOption1";
import FinalCTAOption2 from "./FinalCTAOption2";
import FinalCTAOption3 from "./FinalCTAOption3";

// Footer
import Footer from "./Footer";

// Section Label Component
const SectionLabel = ({ title }: { title: string }) => (
  <div className="bg-accent-500 text-white text-center py-3 sticky top-0 z-50 shadow-lg">
    <p className="text-[12px] font-bold tracking-widest">{title}</p>
  </div>
);

function App() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-primary-500 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-500 mx-auto mb-4"></div>
          <p className="text-secondary text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary-500">
      {/* Intro */}
      <div className="wrapper py-10 text-center">
        <h1 className="font-manrope text-[28px] font-bold text-accent-500 mb-3">
          All Section Variants
        </h1>
        <p className="text-[13px] text-secondary max-w-[320px] mx-auto leading-relaxed">
          Scroll through all design options. Uncomment your preferred variant in App.tsx
        </p>
      </div>

      {/* Featured Properties - All 3 Options */}
      <SectionLabel title="FEATURED PROPERTIES - OPTION 1" />
      <FeaturedPropertiesOption1 />

      <SectionLabel title="FEATURED PROPERTIES - OPTION 2" />
      <FeaturedPropertiesOption2 />

      <SectionLabel title="FEATURED PROPERTIES - OPTION 3" />
      <FeaturedPropertiesOption3 />

      {/* Trust & Social Proof - All 3 Options */}
      <SectionLabel title="TRUST & SOCIAL PROOF - OPTION 1" />
      <TrustProofOption1 />

      <SectionLabel title="TRUST & SOCIAL PROOF - OPTION 2" />
      <TrustProofOption2 />

      <SectionLabel title="TRUST & SOCIAL PROOF - OPTION 3" />
      <TrustProofOption3 />

      {/* Why Choose Us - All 3 Options */}
      <SectionLabel title="WHY CHOOSE US - OPTION 1" />
      <WhyChooseUsOption1 />

      <SectionLabel title="WHY CHOOSE US - OPTION 2" />
      <WhyChooseUsOption2 />

      <SectionLabel title="WHY CHOOSE US - OPTION 3" />
      <WhyChooseUsOption3 />

      {/* How It Works - All 3 Options */}
      <SectionLabel title="HOW IT WORKS - OPTION 1" />
      <HowItWorksOption1 />

      <SectionLabel title="HOW IT WORKS - OPTION 2" />
      <HowItWorksOption2 />

      <SectionLabel title="HOW IT WORKS - OPTION 3" />
      <HowItWorksOption3 />

      {/* Location Highlights - All 3 Options */}
      <SectionLabel title="LOCATION HIGHLIGHTS - OPTION 1" />
      <LocationHighlightsOption1 />

      <SectionLabel title="LOCATION HIGHLIGHTS - OPTION 2" />
      <LocationHighlightsOption2 />

      <SectionLabel title="LOCATION HIGHLIGHTS - OPTION 3" />
      <LocationHighlightsOption3 />

      {/* Stats & Achievements - All 3 Options */}
      <SectionLabel title="STATS & ACHIEVEMENTS - OPTION 1" />
      <StatsAchievementsOption1 />

      <SectionLabel title="STATS & ACHIEVEMENTS - OPTION 2" />
      <StatsAchievementsOption2 />

      <SectionLabel title="STATS & ACHIEVEMENTS - OPTION 3" />
      <StatsAchievementsOption3 />

      {/* FAQ - All 3 Options */}
      <SectionLabel title="FAQ - OPTION 1" />
      <FAQOption1 />

      <SectionLabel title="FAQ - OPTION 2" />
      <FAQOption2 />

      <SectionLabel title="FAQ - OPTION 3" />
      <FAQOption3 />

      {/* Final CTA - All 3 Options */}
      <SectionLabel title="FINAL CTA - OPTION 1" />
      <FinalCTAOption1 />

      <SectionLabel title="FINAL CTA - OPTION 2" />
      <FinalCTAOption2 />

      <SectionLabel title="FINAL CTA - OPTION 3" />
      <FinalCTAOption3 />

      {/* Footer */}
      <SectionLabel title="FOOTER" />
      <Footer />
    </div>
  );
}

export default App;
