// src/pages/Science.jsx
import ScienceHighlight from "../components/ScienceHighlight.jsx";
import StatsSection from "../components/StatsSection.jsx";

function Science() {
  return (
    <>
      <section className="section">
        <h1 className="section-title">The Science of Butterfly Pea</h1>
        <p className="section-subtitle">
          This page can summarize key findings from peer-reviewed research on butterfly pea,
          including antioxidant capacity, metabolic support, and cellular studies.
        </p>
      </section>
      <ScienceHighlight />
      <StatsSection />
    </>
  );
}

export default Science;
