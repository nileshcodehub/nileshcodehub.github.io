import { motion as Motion } from "framer-motion";
import userProfile from "../../constant/constant.jsx";
import Heading from "../../SharedComponent/Heading/Heading";
import { EachItem } from "../Experience/EachItem";

const Certificates = () => {
  const { certificates } = userProfile;

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.25 },
    },
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section>
      {certificates && certificates.length > 0 && (
        <Motion.div
          id="Certificates"
          className="bg-bg text-text-primary py-10 px-4 sm:py-12 sm:px-8 pb-14 sm:pb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={container}
        >
          <Heading text="Certificates" borderHeight={"h-9"} />
          <div className="ml-2 sm:ml-6 space-y-8 sm:space-y-10">
            {certificates.map((cert, index) => (
              <Motion.div key={index} variants={fadeInUp}>
                <EachItem
                  title={cert.title}
                  institution={cert.institution}
                  duration={cert.duration}
                  description={cert.description}
                  image={cert.image || ""}
                />
              </Motion.div>
            ))}
          </div>
        </Motion.div>
      )}
    </section>
  );
};

export default Certificates;

