import React from "react";
import Hero from "./components/Hero/hero";
import Misson from "./components/Misson/Misson";
import IssuesSection from "./components/IssueSection/IssueSection";
import ApproachSection from "./components/ApproachSection/ApproachSection";
import AgricultureSection from "./components/AgricultureSection/AgricultureSection";
import SolutionSection from "./components/SolutionSection/SolutionSection";
import EnvironmentSection from "./components/EnvironmentSection/EnvironmentSection";
import DeepplantSection from "./components/DeepplantSection/DeepplantSection";
import ResearchSection from "./components/ResearchSection/ResearchSection";
import Slider from "./components/Slider/Slider";
import Footer from "./components/Footer/Footer";

function App() {



  

  return (
    <>
      <Hero />
      <Misson />
      <IssuesSection />
      <ApproachSection />
      <AgricultureSection />
      <SolutionSection />
      <EnvironmentSection />
      <DeepplantSection />
      <Slider />
      <ResearchSection />
      <Footer />
    </>
  );
}

export default App;
