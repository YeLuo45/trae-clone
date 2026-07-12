import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { WorkSection } from "./sections/WorkSection";
import { PossibilitiesSection } from "./sections/PossibilitiesSection";
import { IdeSection } from "./sections/IdeSection";
import { AgentSection } from "./sections/AgentSection";
import { PrivacySection } from "./sections/PrivacySection";
import { FinalCTA } from "./sections/FinalCTA";
import { Footer } from "./sections/Footer";

function App() {
  return (
    <div className="min-h-screen bg-background-dark">
      <Header />
      <main>
        <Hero />
        <WorkSection />
        <PossibilitiesSection />
        <IdeSection />
        <AgentSection />
        <PrivacySection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;