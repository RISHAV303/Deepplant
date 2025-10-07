import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Hero.css";
import bgvideo from "../../assets/Videos/Video.mp4";
import logo from "../../assets/Images/Logo.webp";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const HeroSection = () => {
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);

  useGSAP(() => {
    gsap.from(".hero-text h1", {
      opacity: 0,
      y: 10,
      duration: 2.5,
      delay: 0.5
    });

    gsap.from(".hero-text p", {
      opacity: 0,
      y: 10,
      duration: 2.5,
      delay: 0.5
    });

    gsap.from(".hero-text button", {
      opacity: 0,
      y: 50,
      duration: 2,
      delay: 0.1
    });

    
  }, []);

  return (
    <div className="hero-container">
      <video autoPlay muted loop playsInline className="hero-video">
        <source src={bgvideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="hero-overlay">
        {/* Bootstrap Navbar */}
        <nav className="navbar navbar-expand-lg navbar-dark">
          <div className="container-fluid p-0">
            <a className="navbar-brand" href="#">
              <img src={logo} alt="Logo" />
            </a>
            <button
              className="navbar-toggler"
              type="button"
              aria-controls="heroNavbar"
              aria-expanded={!isNavCollapsed}
              aria-label="Toggle navigation"
              onClick={() => setIsNavCollapsed(!isNavCollapsed)}
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            {/* Collapsible Content */}
            <div
              className={`collapse navbar-collapse ${
                !isNavCollapsed ? "show" : ""
              }`}
              id="heroNavbar"
            >
              <div className="navbar-nav ms-auto">
                <button className="btn btn-dark me-2">About us</button>
                <button className="btn btn-dark me-2">News</button>
                <button className="btn btn-dark me-2">Blog</button>
                <button className="btn btn-success me-2">Research</button>
                <button className="btn btn-success">Work with us</button>
              </div>
            </div>
          </div>
        </nav>
        <div className="container text-white hero-text">
          <div className="hero-content">
          <h1 className="display-4 ">
            Secure Tomorrow, Innovate <br /> Today: Advancing Resilience <br />{" "}
            for a Climate-Positive Future
          </h1>
          <p className=" fs-5">
            We develop algorithms for <br /> global warming resilience, <br />{" "}
            <span>making them </span>
            accessible to <br /> everyone.
          </p>
          <button className="btn btn-success mt-3 ">Learn more</button>
        </div>
      </div>
    </div>
  </div>
);
};

export default HeroSection;
