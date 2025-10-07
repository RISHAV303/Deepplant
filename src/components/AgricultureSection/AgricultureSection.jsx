// IssuesSection.jsx
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./AgricultureSection.css";
import drylandVideo from "../../assets/Videos/agriculture.webm";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AgricultureSection = () => {
  useGSAP(() => {
    gsap.from(" .agriculture-content", {
      opacity: 0,
      y: 10,
      duration: 1,
      delay: 0.2,
      scrollTrigger: {
        trigger: ".agriculture-section",
        start: "top 90%",
        markers: false,
      },
    });
  }, []);

  return (
    <section className="agriculture-section py-5">
      <div className="agriculture-container">
        <div className="agriculture-content">
          {/* Left Text */}
          <div className="agriculture-title text-white">
            <h2 className="title mb-3">Impact on agriculture</h2>
            <p className="lead">
              Our deep learning models empower precision agriculture,{" "}
              <span>
                enabling farmers to identify stress, pests, and nutrient
                deficiencies, optimizing resource use and enhancing yields.
              </span>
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

export default AgricultureSection;
