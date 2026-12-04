import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import About from "../../Components/About/About";
import DevToBlogFeed from "../../Components/Blogs/Blogs";
import ContactForm from "../../Components/ContactUs/ContactForm";
import Experience from "../../Components/Experience/Experience";
import Certificates from "../../Components/Certificates/Certificates";
import DevInfo from "../../Components/Info/DevInfo";
import PortfolioGrid from "../../Components/Portfolio/Portfolio";
import { scrollToSection } from "../../utils";

function MainPage() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (targetId) {
      const frame = requestAnimationFrame(() => {
        scrollToSection(targetId);
      });
      navigate(location.pathname, { replace: true, state: null });
      return () => cancelAnimationFrame(frame);
    }
  }, [location.pathname, location.state, navigate]);

  return (
    <div className="overflow-x-hidden scroll-smooth">
      <DevInfo />
      <About />
      <Experience />
      <Certificates />
      <PortfolioGrid />
      <DevToBlogFeed />
      <ContactForm />
    </div>
  );
}

export default MainPage;
