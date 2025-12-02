// src/pages/Partnership.jsx
import ContactForm from "../components/ContactForm.jsx";

function Partnership() {
  return (
    <>
      <section className="section">
        <h1 className="section-title">Partnership & Distribution</h1>
        <p className="section-subtitle">
          Interested in bringing B-Tea to your region, store, or wellness community? Share your
          details and we’ll get back to you.
        </p>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">Contact</div>
            <div className="stat-label">
              Email: info@b-tea.in
              <br />
              Phone: +91 9059910137
              <br />
              Location: Visakhapatnam, India
            </div>
          </div>
        </div>
      </section>

      <ContactForm />
    </>
  );
}

export default Partnership;
