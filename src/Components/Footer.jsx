import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <hr></hr>
      <div className="footer-download">
        <h3>Download Our App</h3>
        <div className="download-buttons">
          <a href="https://play.google.com/store" target="_blank" rel="noreferrer">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
            />
          </a>
          <a href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/2560px-Download_on_the_App_Store_Badge.svg.png"
              alt="App Store"
            />
          </a>
        </div>
      </div>

     
      <div className="footer-social">
        <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg"
            alt="Facebook"
          />
        </a>
        <a href="https://twitter.com/" target="_blank" rel="noreferrer">
          <img
            src="https://cdn.mos.cms.futurecdn.net/z3bn6deaxmrjmQHNEkpcZE-1000-80.jpg"
          />
        </a>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg"
            alt="Instagram"
          />
        </a>
        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png"
            alt="LinkedIn"
          />
        </a>
      </div>

      
      <div className="footer-legal">
        <a href="#">Terms & Conditions</a>
        <span>|</span>
        <a href="#">Cookie Policy</a>
        <span>|</span>
        <a href="#">Privacy Policy</a>
        <span>|</span>
        <a href="#">Investor Relations</a>
      </div>

      <div className="footer-copy">
        &copy; 2025 Your Company Name. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
