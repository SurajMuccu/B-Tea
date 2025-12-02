import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import HealthBenefits from "./pages/HealthBenefits";
import Science from "./pages/Science";
import WhyBTea from "./pages/WhyBTea";
import Partnership from "./pages/Partnership";
import useScrollAnimation from "./hooks/useScrollAnimation";
function App() {
  useScrollAnimation();
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/health-benefits" element={<HealthBenefits />} />
          <Route path="/the-science" element={<Science />} />
          <Route path="/why-b-tea" element={<WhyBTea />} />
          <Route path="/partnership" element={<Partnership />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
