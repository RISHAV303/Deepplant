import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./SolutionSection.css"
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
  

gsap.registerPlugin(ScrollTrigger);

const SolutionSection = () => {
  useGSAP(() => {
    gsap.from(".solution-content", {
      opacity: 0,
      y: 10,
      duration: 1,
      delay: 0.15,
      scrollTrigger: {
        trigger: ".solution-section",
        start: "top 90%",
        markers: false,
      },
    });
  }, []);






  return (
    <div className="solution-section">
      <div className="solution-container">
        <div className="solution-content">
        

        {/* Left Column */}
        <h2 className="solution-title mb-4 mb-md-0">Solution</h2>

        {/* Right Column */}
        <div className="solution-text col-md-8">
          <p>
            Our accessible algorithms cover a wide spectrum of applications, including <span>forecasting models,</span> causal analysis, identification of <span>plant stresses,</span> soil analysis, and innovative techniques that integrate low-cost sensors with <span>unsupervised learning.</span> These tools are essential for high-quality food production.
          </p>
          <button className="btn btn-success mt-3 solution-btn">
            View our blog
          </button>
        </div>

      </div>
      </div>

    </div>
  );
};

export default SolutionSection;
