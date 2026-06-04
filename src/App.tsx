import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ValueProps from "./components/ValueProps";
import ProgramMatrix from "./components/ProgramMatrix";
import SocialProof from "./components/SocialProof";
import LeadCapture from "./components/LeadCapture";
import Footer from "./components/Footer";

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 selection:bg-electric-amber/30 selection:text-deep-trust-blue">
      <Navbar />
      <main>
        <Hero />
        <ValueProps />
        <ProgramMatrix />
        <SocialProof />
        <LeadCapture />
      </main>
      <Footer />
    </div>
  );
};

export default App;
