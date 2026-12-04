import { m as Motion } from "framer-motion";
import userProfile from "../../constant/constant.jsx";
import Heading from "../../SharedComponent/Heading/Heading";
import { EachItem } from "./EachItem";

const Experience = () => {
  const { education, experience } = userProfile;

  return (
    <section className="bg-bg text-text-primary">
      {experience.length > 0 && (
        <Motion.div
          id="Experience"
          className="max-w-7xl mx-auto py-10 px-4 sm:py-12 sm:px-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <Heading text="Experience" borderHeight={"h-9"} />
          <div className="ml-2 sm:ml-6 space-y-8 sm:space-y-10">
            {experience.map((exp, index) => (
              <EachItem
                key={index}
                title={exp.title}
                institution={exp.company}
                duration={exp.duration}
                description={exp.description}
                highlights={exp.highlights}
                linkedProjects={exp.linkedProjects}
                image={exp.image || ""}
              />
            ))}
          </div>
        </Motion.div>
      )}

      {education.length > 0 && (
        <Motion.div
          className="max-w-7xl mx-auto py-10 px-4 sm:py-12 sm:px-8 pb-14 sm:pb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <Heading text="Education" borderHeight={"h-9"} />
          <div className="ml-2 sm:ml-6 space-y-8 sm:space-y-10">
            {education.map((edu, index) => (
              <EachItem
                key={index}
                title={edu.title}
                institution={edu.institution}
                duration={edu.duration}
                description={edu.description}
                image={edu.image || ""}
              />
            ))}
          </div>
        </Motion.div>
      )}
    </section>
  );
};

export default Experience;
