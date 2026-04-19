import {HeroHorizontalScroll } from "../components/HeroHorizontalScroll";
import { AboutMissionAISection } from "../components/AboutMissionAISection";
import { AIMentor } from "../components/AIMentor";
import { MissionSection } from "../components/MissionSection";
import FeaturesSection from "../components/FeaturesSection";
import { Leaderboard } from "../components/Leaderboard";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <main>
      <HeroHorizontalScroll />
       {/* <AboutMissionAISection /> */}
      <AIMentor />
      <MissionSection />
      <FeaturesSection />
      <Leaderboard />
      <Footer />
    </main>
  );
}