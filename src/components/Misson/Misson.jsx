import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Misson.css"
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);




const ApproachSection = () => {

   useGSAP(() => {
    

    gsap.from(" .mission-content", {
      opacity: 0,
      y: 10,
      duration: 1,
      delay: 0.2,
      scrollTrigger: {
        trigger: ".mission-section",
        start: "top 90%",
        markers: false,
        
      }

    });
    }, []);





  return (
    <div className="mission-section">
      <div className="mission-container">
        <div className="mission-content">

        {/* Left Column */}
        <h2 className="mission-title mb-4 mb-md-0">Our mission</h2>

        {/* Right Column */}
        <div className="mission-text col-md-8">
          <p>
            As unexpected events happen more often, <span>being ready depends</span> on <span>how well we can predict and plan for solutions.</span>
          </p>
          <button className="btn btn-success mt-3 mission-btn">
            View our main topics
          </button>
        </div>

      </div>
    </div>
  </div>
  );
};

export default ApproachSection;
