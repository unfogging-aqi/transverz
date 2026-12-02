import { useEffect, useState } from "react";

import CapabilitiesSection from "./components/CapabilitiesSection";
import ComparisonSection from "./components/ComparisonSection";
import DemoSection from "./components/DemoSection";
import Footer from "./components/Footer";
import FounderSection from "./components/FounderSection";
import HeroProductStage from "./components/HeroProductStage";
import Navbar from "./components/Navbar";
import PrivacyTrustSection from "./components/PrivacyTrustSection";
import SecondBrainAndDeployment from "./components/SecondBrainAndDeployment";
import VerticalsSection from "./components/VerticalsSection";

const THEME_STORAGE_KEY = "transverz-website-theme";

export default function App() {
  const [dark, setDark] = useState(() => {
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light");
    } catch {
      // Ignore private-mode storage limits.
    }
  }, [dark]);

  return (
    <div className="min-h-screen bg-bg-page text-text-primary">
      <Navbar dark={dark} onToggleTheme={() => setDark((prev) => !prev)} />
      <main>
        <HeroProductStage />
        <ComparisonSection />
        <CapabilitiesSection />
        <SecondBrainAndDeployment />
        <PrivacyTrustSection />
        <VerticalsSection />
        <FounderSection />
        <DemoSection />
      </main>
      <Footer />
    </div>
  );
}
