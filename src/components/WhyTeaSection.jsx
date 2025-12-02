import "./WhyTeaSection.css";

const WHY_POINTS = [
  {
    number: "01",
    title: "Caffeine-Free Wellness",
    text: "A soothing everyday drink without hyperactivity, jitters or sleep disruption."
  },
  {
    number: "02",
    title: "Beauty & Glow",
    text: "Helps support natural glow, brightness & hair strength."
  },
  {
    number: "03",
    title: "Color-Changing Experience",
    text: "Turns deep blue to purple with lemon — transforms wellness into a ritual."
  },
  {
    number: "04",
    title: "Stress & Mood Balance",
    text: "Traditionally believed to promote calmness & clarity."
  },
  {
    number: "05",
    title: "Simple Natural Ingredients",
    text: "Pure butterfly pea flowers with no artificial fillers."
  },
  {
    number: "06",
    title: "Super Antioxidant",
    text: "Rich in anthocyanins known for cellular repair and anti-inflammatory support."
  }
];

function WhyTeaSection() {
  return (
    <section className="why-section fade-section">
      <h2 className="section-title">Why Choose B-Tea?</h2>
      <p className="section-subtitle">
        A functional botanical tea designed to support wellness, beauty, clarity and mindful living.
      </p>

      <div className="why-grid">
        {WHY_POINTS.map((item, index) => (
          <div key={index} className="why-card fade-up">
            <div className="why-number">{item.number}</div>
            <h3 className="why-title">{item.title}</h3>
            <p className="why-text">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyTeaSection;
