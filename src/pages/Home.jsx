// src/pages/Home.jsx
import Hero from "../components/Hero.jsx";
import BenefitsGrid from "../components/BenefitsGrid.jsx";
import ScienceHighlight from "../components/ScienceHighlight.jsx";
import WhyTeaSection from "../components/WhyTeaSection.jsx";
import StatsSection from "../components/StatsSection.jsx";
import ContactForm from "../components/ContactForm.jsx";

function Home() {
  return (
    <>
      <Hero />
      <BenefitsGrid />
      <ScienceHighlight />
      <WhyTeaSection />
      <StatsSection />
      <ContactForm title="Connect with B-Tea" />
    </>
  );
}

export default Home;
