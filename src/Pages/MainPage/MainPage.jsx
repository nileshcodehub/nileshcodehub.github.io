import About from "../../Components/About/About";
import DevToBlogFeed from "../../Components/Blogs/Blogs";
import ContactForm from "../../Components/ContactUs/ContactForm";
// import ContactMe from "../../Components/ContactUs/ContactUs";
import Experience from "../../Components/Experience/Experience";
import Certificates from "../../Components/Certificates/Certificates";
import DevInfo from "../../Components/Info/DevInfo";
import PortfolioGrid from "../../Components/Portfolio/Portfolio";
import ScrollRouteSync from "../../SharedComponent/ScrollRouteSync";

function MainPage() {
  return (
    <main className="pt-20 md:pt-0 md:pl-64 min-h-screen overflow-x-hidden scroll-smooth">
      <ScrollRouteSync />
      <DevInfo />
      <About />
      <Experience />
      <Certificates />
      <PortfolioGrid />
      <div className="mt-6">
        <DevToBlogFeed />
      </div>
      <ContactForm />
    </main>
  );
}

export default MainPage;
