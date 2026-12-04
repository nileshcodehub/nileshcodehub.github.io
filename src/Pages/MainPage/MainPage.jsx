import { useEffect, Suspense, lazy } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import About from "../../Components/About/About";
import Experience from "../../Components/Experience/Experience";
import Certificates from "../../Components/Certificates/Certificates";
import DevInfo from "../../Components/Info/DevInfo";
import { scrollToSection } from "../../utils";

const loadPortfolio = () => import("../../Components/Portfolio/Portfolio");
const loadBlogs = () => import("../../Components/Blogs/Blogs");
const loadContact = () => import("../../Components/ContactUs/ContactForm");

const PortfolioGrid = lazy(loadPortfolio);
const DevToBlogFeed = lazy(loadBlogs);
const ContactForm = lazy(loadContact);

function SectionPlaceholder({ id }) {
  return <div id={id} className="min-h-64 bg-bg" aria-hidden="true" />;
}

function MainPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // Warm below-the-fold chunks during browser idle time so anchor jumps land immediately
  useEffect(() => {
    const preload = () => {
      loadPortfolio();
      loadBlogs();
      loadContact();
    };

    if (typeof window.requestIdleCallback === "function") {
      const idleId = window.requestIdleCallback(preload, { timeout: 1500 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timer = setTimeout(preload, 400);
    return () => clearTimeout(timer);
  }, []);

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
    <div className="overflow-x-clip scroll-smooth">
      <title>Nilesh Kumar | Senior Frontend &amp; Full-Stack Engineer</title>
      <DevInfo />
      <About />
      <Experience />
      <Certificates />
      <Suspense fallback={<SectionPlaceholder id="Portfolio" />}>
        <PortfolioGrid />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder id="Blogs" />}>
        <DevToBlogFeed />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder id="ContactMe" />}>
        <ContactForm />
      </Suspense>
    </div>
  );
}

export default MainPage;
