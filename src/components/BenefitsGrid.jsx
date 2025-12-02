import "./BenefitsGrid.css";

const BENEFITS = [
  {
    img: "/images/image1.png",
    title: "Fat Reduction Support",
    text: "Helps improve metabolism and burn fat more efficiently."
  },
  {
    img: "/images/image2.jpg",
    title: "Cellular Protection",
    text: "Antioxidants help protect cells and reduce inflammation."
  },
  {
    img: "/images/image4.jpeg",
    title: "Caffeine-Free Focus",
    text: "Mental clarity without caffeine crash or jitters."
  },
  {
    img: "/images/image5.png",
    title: "Beauty & Glow",
    text: "Promotes natural skin glow and hair health."
  },
  {
    img: "/images/image6.jpg",
    title: "Stress Relief",
    text: "Helps calm the mind and support emotional balance."
  },
  {
    img: "/images/image7.jpeg",
    title: "Color-Changing Magic",
    text: "Turns purple with lemon for a visual experience."
  }
];

function BenefitsGrid() {
  return (
    <section className="benefits-section fade-up">
      <h2 className="benefits-title">Health Benefits</h2>
      <p className="benefits-subtitle">
        Butterfly pea flower tea delivers a holistic blend of wellness, beauty, mindfulness & flavor.
      </p>

      <div className="benefits-grid">
        {BENEFITS.map((b, i) => (
          <div key={i} className="benefit-card fade-up">
            <img src={b.img} alt={b.title} className="benefit-icon" />
            <h3 className="benefit-title">{b.title}</h3>
            <p className="benefit-text">{b.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BenefitsGrid;
