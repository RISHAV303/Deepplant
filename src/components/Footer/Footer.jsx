import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Footer.css";
import FooterLogo from "../../assets/Images/footerlogo.webp";
import {
  FaXTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaGithub,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer  text-light">
      <div className="container-fluid">
        <div className="footer-top row mb-4 align-items-start">
          {/* Social icons */}
          <div className="col-12 mb-5">
            <div className="social-icons d-flex gap-4">
              <a href="#"><FaXTwitter /></a>
              <a href="#"><FaLinkedinIn /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaYoutube /></a>
              <a href="#"><FaGithub /></a>
            </div>
          </div>

          {/* Contact */}
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold mb-3">Contact</h6>
            <p className="mb-2">info@deepplants.com</p>
            <p className="mb-2">DeepPlants Srl</p>
            <p className="mb-2">Via Federico Cesi 72</p>
            <p className="mb-0">00193, Roma, IT.</p>
          </div>

          {/* Open Positions */}
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold mb-3">Open positions</h6>
            <p className="mb-2">Computer engineer</p>
            <p className="mb-0">Machine learning scientist</p>
          </div>

          {/* Main Menu */}
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold mb-3">Main menu</h6>
            <p className="mb-2">Home</p>
            <p className="mb-2">About us</p>
            <p className="mb-2">News</p>
            <p className="mb-2">Blog</p>
            <p className="mb-2">Research</p>
            <p className="mb-0">Work with us</p>
          </div>

          {/* Logo */}
          <div className="col-md-3 d-flex justify-content-md-end  mb-4">
            <img src={FooterLogo} alt="Logo" className="footer-logo" />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom d-flex flex-column-reverse flex-md-row justify-content-between pt-3">
          <p className="mb-2 mb-md-0">
            © 2024 DeepPlants. All rights reserved.
          </p>
          <div className=" gap-4 small">
            <a href="#">Cookie Policy</a>
            <a href="#">Privacy Statement</a>
            <a href="#">Imprint</a>
            <a href="#">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
