import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2 className="footer-logo">B-Tea</h2>
          <p className="footer-tagline">
            Ancient Botanical Wellness for Modern Living.
          </p>
        </div>

        <div className="footer-links">
          <Link to="/" className="footer-link">Home</Link>
          <Link to="/the-science" className="footer-link">The Science</Link>
          <Link to="/partnership" className="footer-link">Partnership</Link>
          <Link to="/contact" className="footer-link">Contact</Link>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© 2025 B-Tea. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
