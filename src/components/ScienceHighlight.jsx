import { Link } from "react-router-dom";
import "./ScienceHighlight.css";

const SCIENCE_POINTS = [
  {
    title: "Powerful Antioxidants",
    text: "Butterfly pea flowers contain anthocyanins which help protect cells from oxidative stress."
  },
  {
    title: "Supports Fat Metabolism",
    text: "Studies indicate improved fat breakdown and reduced fat cell development when paired with active lifestyle."
  },
  {
    title: "Cognitive & Mood Support",
    text: "Traditionally used for mental clarity, focus & calming properties for emotional balance."
  }
];

function ScienceHighlight() {
  return (
    <section className="science-section">
      <h2 className="science-title">The Science Behind B-Tea</h2>
      <p className="science-subtitle">
        Research and traditional wellness both highlight the strong biological benefits of
        butterfly pea flowers and their impact on metabolic, cellular and cognitive functions.
      </p>

      <div className="science-grid">
        {SCIENCE_POINTS.map((point, index) => (
          <div key={index} className="science-card fade-up">
            <div className="science-icon-placeholder">Img</div>
            <h3>{point.title}</h3>
            <p>{point.text}</p>
          </div>
        ))}
      </div>

      <div className="science-cta">
        <Link to="/the-science" className="btn-outline">
          Learn More About the Research
        </Link>
      </div>
    </section>
  );
}

export default ScienceHighlight;
