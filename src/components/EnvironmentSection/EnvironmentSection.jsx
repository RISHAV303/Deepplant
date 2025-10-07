// IssuesSection.jsx
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./EnvironmentSection.css";
import drylandVideo from "../../assets/Videos/snow.webm";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EnvironmentSection = () => {
     useGSAP(() => {
    

    gsap.from(" .environment-content", {
      opacity: 0,
      y: 10,
      duration: 1,
      delay: 0.15,
      scrollTrigger: {
        trigger: ".environment-section",
        start: "top 80%",
        markers: false,
        
      }

    });
    }, []);





  return (
    <section className="environment-section py-5">
      <div className="environment-container">
        <div className="environment-content">
          {/* Left Text */}
          <div className="environment-title text-white">
            <h2 className="title mb-3">Environmental impact</h2>
            <p className="lead">
              Accuracy in <span>retrieving CO2 average column density</span> is crucial for
              mitigation of CO2 emissions. Deep-learning based spectral analysis
              from space remote sensing significantly improves ppm (part per
              million) precision, and <span>limit the requirement of ground
              observations or simulations.</span>
            </p>
          </div>

          {/* Right Video */}
          <div className="col-md-8">
            <div className="video-wrapper">
              <video className="w100 rounded-4" autoPlay muted loop playsInline>
                <source src={drylandVideo} type="video/webm" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnvironmentSection;
