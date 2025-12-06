#!/bin/bash

if [ "$1" == "demo" ]; then
  echo "Switching to DEMO mode (showing all variants)..."
  cp /app/src/components/App.backup.tsx /app/src/components/App.tsx
  echo "✓ Demo mode activated! All variants will be visible."
elif [ "$1" == "production" ]; then
  echo "Switching to PRODUCTION mode (showing selected variants)..."
  # Create a clean production version
  cat > /app/src/components/App.tsx << 'EOF'
import { useState, useEffect } from "react";

// Featured Properties Options
import FeaturedPropertiesOption1 from "./FeaturedPropertiesOption1";
// import FeaturedPropertiesOption2 from "./FeaturedPropertiesOption2";
// import FeaturedPropertiesOption3 from "./FeaturedPropertiesOption3";

// Trust & Social Proof Options
import TrustProofOption1 from "./TrustProofOption1";
// import TrustProofOption2 from "./TrustProofOption2";
// import TrustProofOption3 from "./TrustProofOption3";

// Why Choose Us Options
import WhyChooseUsOption1 from "./WhyChooseUsOption1";
// import WhyChooseUsOption2 from "./WhyChooseUsOption2";
// import WhyChooseUsOption3 from "./WhyChooseUsOption3";

// How It Works Options
import HowItWorksOption1 from "./HowItWorksOption1";
// import HowItWorksOption2 from "./HowItWorksOption2";
// import HowItWorksOption3 from "./HowItWorksOption3";

// Location Highlights Options
import LocationHighlightsOption1 from "./LocationHighlightsOption1";
// import LocationHighlightsOption2 from "./LocationHighlightsOption2";
// import LocationHighlightsOption3 from "./LocationHighlightsOption3";

// Stats & Achievements Options
import StatsAchievementsOption1 from "./StatsAchievementsOption1";
// import StatsAchievementsOption2 from "./StatsAchievementsOption2";
// import StatsAchievementsOption3 from "./StatsAchievementsOption3";

// FAQ Options
import FAQOption1 from "./FAQOption1";
// import FAQOption2 from "./FAQOption2";
// import FAQOption3 from "./FAQOption3";

// Final CTA Options
import FinalCTAOption1 from "./FinalCTAOption1";
// import FinalCTAOption2 from "./FinalCTAOption2";
// import FinalCTAOption3 from "./FinalCTAOption3";

// Footer
import Footer from "./Footer";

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
      <FeaturedPropertiesOption1 />
      <TrustProofOption1 />
      <WhyChooseUsOption1 />
      <HowItWorksOption1 />
      <LocationHighlightsOption1 />
      <StatsAchievementsOption1 />
      <FAQOption1 />
      <FinalCTAOption1 />
      <Footer />
    </div>
  );
}

export default App;
EOF
  echo "✓ Production mode activated! Only Option 1 variants visible."
else
  echo "Usage: ./switch-mode.sh [demo|production]"
  echo ""
  echo "  demo        - Show all variants with labels"
  echo "  production  - Show selected variants only"
fi
