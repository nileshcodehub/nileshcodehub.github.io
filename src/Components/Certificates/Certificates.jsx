import { motion } from "framer-motion";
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
        <motion.div
          id="Certificates"
          className="bg-neutral-900 text-white py-8 px-8 pb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={container}
        >
          <Heading text="Certificates" borderHeight={"h-9"} />
          <div className="ml-6 space-y-10">
              {certificates.map((cert) => (
                <div key={cert.id} className="border border-primary p-4">
                  <div className="w-full h-40 flex items-center justify-center overflow-hidden">
                    <img src={cert.image} alt={cert.title} className="max-w-full max-h-full object-contain noir-image" />
                  </div>
                  <h4 className="mt-2 font-headline-sm">{cert.title}</h4>
                  <p className="text-sm text-primary label-mono">{cert.institution}</p>
                </div>
              ))}
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default Certificates;

