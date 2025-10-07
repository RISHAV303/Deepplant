// IssuesSection.jsx
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./IssueSection.css";
import drylandVideo from "../../assets/Videos/desert.webm";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);


const IssuesSection = () => {
  useGSAP(() => {
    gsap.from(" .issue-content", {
      opacity: 0,
      y: 10,
      duration: 1,
      delay: 0.15,
      scrollTrigger: {
        trigger: ".issues-section",
        start: "top 90%",
        markers: false,
      },
    });
  }, []);

  return (
    <section className="issues-section py-5">
      <div className="issue-container">
        <div className="issue-content">
          {/* Left Text */}
          <div className="issue-title text-white">
            <h2 className="title mb-3">Issues</h2>
            <p className="lead">
              Climate fluctuations impact crop production, leading to reduced
              yields and disrupted supply chains, affecting vulnerable
              communities worldwide.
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

export default IssuesSection;
