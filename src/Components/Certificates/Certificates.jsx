import { m as Motion } from "framer-motion";
import userProfile from "../../constant/constant.jsx";
import Heading from "../../SharedComponent/Heading/Heading";
import { EachItem } from "../Experience/EachItem";

const Certificates = () => {
  const { certificates } = userProfile;

  return (
    <section className="bg-bg text-text-primary">
      {certificates && certificates.length > 0 && (
        <Motion.div
          id="Certificates"
          className="max-w-7xl mx-auto py-10 px-4 sm:py-12 sm:px-8 pb-14 sm:pb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <Heading text="Certificates" borderHeight={"h-9"} />
          <div className="ml-2 sm:ml-6 space-y-8 sm:space-y-10">
            {certificates.map((cert, index) => (
              <EachItem
                key={index}
                title={cert.title}
                institution={cert.institution}
                duration={cert.duration}
                description={cert.description}
                image={cert.image || ""}
              />
            ))}
          </div>
        </Motion.div>
      )}
    </section>
  );
};

export default Certificates;
