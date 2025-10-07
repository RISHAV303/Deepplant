import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./ResearchSection.css";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);

const ResearchSection = () => {
  useGSAP(() => {
    gsap.from(".black-box-content", {
      opacity: 0,
      y: 10,
      duration: 1,
      delay: 0.15,
      scrollTrigger: {
        trigger: ".research-container",
        start: "top 90%",
        markers: false,
      },
    });
  }, []);

  return (
    <div className="research-container d-flex justify-content-between align-items-center ">
      <div
        className="black-box align-items-start">
          <div className="black-box-content">
        {/* Left Heading */}
        <div className="mb-4 mb-md-0 me-md-5">
          <h2 className="research-title">Want to learn<br />more?</h2>
        </div>

        {/* Right Text + Button */}
        <div className="col-md-5">
          <p className="text-box mb-4" style={{ maxWidth: "400px" }}>
            If you’re ready to leverage<br /> groundbreaking <br/> advancements, learn <br /> more
            about our research
          </p>
          <button
            className="btn"
            style={{
              backgroundColor: "#c8fdd0",
              color: "#1e1e1e",
              borderRadius: "8px",
              fontWeight: "500",
            }}
          >
            View our research
          </button>
        </div>
      </div>
    </div>
    </div>
  );
};

export default ResearchSection;
