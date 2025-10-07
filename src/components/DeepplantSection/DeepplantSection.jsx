import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./DeepplantSection.css";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const DeepplantSection = () => {
  useGSAP(() => {
    gsap.from(".deepplant-content", {
      opacity: 0,
      y: 10,
      duration: 1,
      delay: 0.15,
      scrollTrigger: {
        trigger: ".deepplant-section",
        start: "top 90%",
        markers: false,
      },
    });
  }, []);

  return (
    <div className="deepplant-section">
      <div className="deepplant-container">
        <div className="deepplant-content">
          {/* Left Column */}
          <h2 className="deepplant-title mb-4 mb-md-0">DeepPlant</h2>

          {/* Right Column */}
          <div className="deepplant-text col-md-8">
            <p>
              By seamlessly merging datasets on energy consumption and employing region-based target area detection, <span>our advanced deep-learning models deliver predictive insights essential for strategic and resource-efficient decision-making.</span>
            </p>
            <button className="btn btn-success mt-3 deepplant-btn">
              Work with us
            </button>
            {" "}
            <button className="btn btn-success mt-3 deepplant-btn">
              About us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeepplantSection;
