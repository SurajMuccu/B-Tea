// src/components/ContactForm.jsx
import { useState } from "react";
import "./ContactForm.css"
function ContactForm({ title = "Partnership & Distribution Inquiry" }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: connect to backend or email service
    alert("Form submitted (demo). Connect this to your backend/email.");
    console.log(form);
  }

  return (
    <section className="section">
      <h2 className="section-title">{title}</h2>
      <p className="section-subtitle">
        Share details about your interest in B-Tea: distribution, retail, research collaboration,
        or private label projects.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label className="form-label" htmlFor="name">
            Name*
          </label>
          <input
            id="name"
            name="name"
            className="form-input"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Your full name"
          />
        </div>

        <div className="form-row">
          <label className="form-label" htmlFor="email">
            Email*
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="form-input"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="you@example.com"
          />
        </div>

        <div className="form-row">
          <label className="form-label" htmlFor="message">
            Message*
          </label>
          <textarea
            id="message"
            name="message"
            className="form-textarea"
            value={form.message}
            onChange={handleChange}
            required
            placeholder="Tell us about your interest in B-Tea..."
          />
        </div>

        <button type="submit" className="btn-primary">
          Send Message
        </button>
      </form>
    </section>
  );
}

export default ContactForm;
