import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProblemSection from "./components/ProblemSection";
import ArchitectureDiagram from "./components/ArchitectureDiagram";
import Features from "./components/Features";
import Roadmap from "./components/Roadmap";
import Safety from "./components/Safety";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-ink text-white">
      <div className="noise" />
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <ArchitectureDiagram />
        <Features />
        <Roadmap />
        <Safety />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
