import "./App.css";
import Header from "./Components/Header/Header";
import Sidebar from "./SharedComponent/Sidebar/Sidebar";
import Home from "./Pages/Home/Home";
import AboutPage from "./Pages/About/About";
import ExperiencePage from "./Pages/Experience/Experience";
import CertificatesPage from "./Pages/Certificates/Certificates";
import PortfolioPage from "./Pages/Portfolio/Portfolio";
import Blogs from "./Pages/Blogs";
import Contact from "./Pages/Contact/Contact";
import Resume from "./Pages/Resume/Resume";
import ScrollToTop from "./SharedComponent/ScrollToTop";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="">
      {/* Grain overlay for subtle film-noir texture (Scope A) */}
      <div className="grain-overlay" aria-hidden="true" />
      <ScrollToTop />
      <Header />
      <Sidebar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/certificates" element={<CertificatesPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/resume" element={<Resume />} />
      </Routes>
    </div>
  );
}

export default App;
