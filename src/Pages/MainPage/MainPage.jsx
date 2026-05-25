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
    <main className="pt-20 lg:pt-0 lg:pl-64 min-h-screen overflow-x-hidden scroll-smooth snap-y snap-mandatory">
      <ScrollRouteSync />

      <section id="Home" className="min-h-screen snap-start">
        <DevInfo />
      </section>

      <section id="About" className="min-h-screen snap-start">
        <About />
      </section>

      <section id="Experience" className="min-h-screen snap-start">
        <Experience />
      </section>

      <section id="Certificates" className="min-h-screen snap-start">
        <Certificates />
      </section>

      <section id="Portfolio" className="min-h-screen snap-start">
        <PortfolioGrid />
      </section>

      <section id="Blogs" className="min-h-screen snap-start">
        <div className="h-full">
          <DevToBlogFeed />
        </div>
      </section>

      <section id="ContactMe" className="min-h-screen snap-start">
        <ContactForm />
      </section>
    </main>
  );
}

export default MainPage;
