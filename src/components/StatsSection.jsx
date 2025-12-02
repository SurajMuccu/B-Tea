import "./StatsSection.css";

function StatsSection() {
  return (
    <section className="stats-section fade-section">
      <h2 className="section-title">Backed by Research & Tradition</h2>
      <p className="section-subtitle">
        Scientific exploration of butterfly pea highlights antioxidant, cognitive and metabolic support properties.
      </p>

      <div className="stats-grid">
        <div className="stats-card fade-up">
          <div className="stats-value">40%</div>
          <div className="stats-label">Reduction in fat cell accumulation</div>
        </div>

        <div className="stats-card fade-up">
          <div className="stats-value">75%</div>
          <div className="stats-label">Decrease in oxidative stress in studies</div>
        </div>

        <div className="stats-card fade-up">
          <div className="stats-value">100%</div>
          <div className="stats-label">Caffeine-free natural botanical tea</div>
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
