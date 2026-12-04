import { motion as Motion } from "framer-motion";
import userProfile from "../../constant/constant.jsx";
import Heading from "../../SharedComponent/Heading/Heading";
import { EachItem } from "./EachItem";

const Experience = () => {
  const { education, experience } = userProfile;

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
      {experience.length > 0 && (
        <Motion.div
          id="Experience"
          className="bg-bg text-text-primary py-10 px-4 sm:py-12 sm:px-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={container}
        >
          <Heading text="Experience" borderHeight={"h-9"} />
          <div className="ml-2 sm:ml-6 space-y-8 sm:space-y-10">
            {experience.map((exp, index) => (
              <Motion.div key={index} variants={fadeInUp}>
                <EachItem
                  title={exp.title}
                  institution={exp.company}
                  duration={exp.duration}
                  description={exp.description}
                  image={exp.image || ""}
                />
              </Motion.div>
            ))}
          </div>
        </Motion.div>
      )}

      {education.length > 0 && (
        <Motion.div
          className="bg-bg text-text-primary py-10 px-4 sm:py-12 sm:px-8 pb-14 sm:pb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={container}
        >
          <Heading text="Education" borderHeight={"h-9"} />
          <div className="ml-2 sm:ml-6 space-y-8 sm:space-y-10">
            {education.map((edu, index) => (
              <Motion.div key={index} variants={fadeInUp}>
                <EachItem
                  title={edu.title}
                  institution={edu.institution}
                  duration={edu.duration}
                  description={edu.description}
                  image={edu.image || ""}
                />
              </Motion.div>
            ))}
          </div>
        </Motion.div>
      )}
    </section>
  );
};

export default Experience;

