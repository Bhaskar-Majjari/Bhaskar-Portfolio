
import "./Footer.css";
import { RESUME_VIEW_URL } from "../../constants/links";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-socials">
          <a href={RESUME_VIEW_URL} target="_blank" rel="noopener noreferrer">RESUME</a>
          <a href="mailto:majjaribhaskar@gmail.com">EMAIL</a>
          <a href="https://linkedin.com/in/bhaskar-majjari/" target="_blank" rel="noreferrer">LINKEDIN</a>
          <a href="https://github.com/Bhaskar-Majjari" target="_blank" rel="noreferrer">GITHUB</a>
        </div>

        <a href="#home" className="footer-logo">
          BHASKAR MAJJARI
        </a>

        <a href="#home" className="back-to-top">
          BACK TO TOP <span>↑</span>
        </a>

      </div>
    </footer>
  );
}

export default Footer;
