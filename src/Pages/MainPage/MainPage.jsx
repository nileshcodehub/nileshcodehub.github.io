import { useEffect, Suspense, lazy } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import About from "../../Components/About/About";
import Experience from "../../Components/Experience/Experience";
import Certificates from "../../Components/Certificates/Certificates";
import DevInfo from "../../Components/Info/DevInfo";
import { scrollToSection } from "../../utils";

const PortfolioGrid = lazy(() => import("../../Components/Portfolio/Portfolio"));
const DevToBlogFeed = lazy(() => import("../../Components/Blogs/Blogs"));
const ContactForm = lazy(() => import("../../Components/ContactUs/ContactForm"));

function SectionPlaceholder({ id }) {
  return <div id={id} className="min-h-64 bg-bg" aria-hidden="true" />;
}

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
