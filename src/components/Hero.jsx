import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1 className="hero-heading">B-Tea</h1>
        <h2 className="hero-subtitle-main">Ancient Wisdom for Modern Wellness</h2>

        <p className="hero-description">
          Butterfly Pea Tea that supports fat metabolism, cellular repair,
          glowing skin and daily balance without caffeine.
        </p>

        <div className="hero-buttons">
          <Link to="/the-science" className="btn-primary">
            Explore the Science
          </Link>
          <Link to="/partnership" className="btn-outline">
            Partner with Us
          </Link>
        </div>

        <p className="hero-tagline">
          Caffeine-Free • Antioxidant-Rich • Color-Changing Blue-to-Purple Tea
        </p>
      </div>

      <div className="hero-right">
        <img
          src="/images/image1.png"
          alt="B-Tea Product"
          className="hero-image"
        />
      </div>
    </section>
  );
}

export default Hero;
