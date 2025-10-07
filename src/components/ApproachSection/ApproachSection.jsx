import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./ApproachSection.css"
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);




const ApproachSection = () => {

   useGSAP(() => {
    

    gsap.from(" .approach-content", {
      opacity: 0,
      y: 10,
      duration: 1,
      delay: 0.2,
      scrollTrigger: {
        trigger: ".approach-section",
        start: "top 90%",
        markers: false,
        
      }

    });
    }, []);





  return (
    <div className="approach-section ">
      <div className="approach-container">
        <div className="approach-content">

        {/* Left Column */}
        <h2 className="approach-title mb-4 mb-md-0">Our approach</h2>

        {/* Right Column */}
        <div className="approach-text col-md-8">
          <p>
            We pioneer <span>innovative forecasting methods</span> that play a crucial role in diverse applications, ranging from <span>energy planning</span> to <span>predicting extreme events and monitoring energy consumption.</span>
          </p>
          <button className="btn btn-success mt-3 approach-btn">
            View our main topics
          </button>
        </div>

      </div>
    </div>
  </div>
  );
};

export default ApproachSection;
