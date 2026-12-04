import Heading from "../../SharedComponent/Heading/Heading";
import { handleNavigate } from "../../utils";
import userProfile from "../../constant/constant.jsx";
import { m as Motion } from "framer-motion";

function About() {
  const {
    profileImage2,
    personalDetail,
    services,
    skills,
    aboutDescription,
    mainJobRole,
  } = userProfile;

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerList = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 },
    },
  };

  const listItem = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  const cardVariant = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: { delay: i * 0.2, type: "spring", stiffness: 120 },
    }),
    hover: { scale: 1.05, rotate: 1, transition: { duration: 0.3 } },
  };

  return (
    <div id="About" className="text-text-primary px-4 py-8 sm:px-6 md:p-8 font-sans bg-bg">
      {/* About Me Section */}
      <section className="mb-12 sm:mb-16">
        <Motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Heading text="About Me" borderHeight={"h-9"} />
        </Motion.div>

        <div className="flex mb-4 gap-8 flex-wrap lg:flex-nowrap items-center">
          {/* Profile Image */}
          <Motion.div
            className="hidden md:block rounded-[2.5rem] mx-auto max-w-sm overflow-hidden border-2 border-border-custom shadow-xs shrink-0"
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            whileInView={{ clipPath: "inset(0 0% 0 0)" }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03, rotate: 1 }}
          >
            <img
              src={profileImage2}
              alt="Nilesh Kumar"
              loading="lazy"
              decoding="async"
              className="rounded-[2.5rem] relative object-cover w-full h-auto"
            />
          </Motion.div>

          {/* Text and Details */}
          <div className="flex-1 flex flex-col justify-center min-w-0">
            {mainJobRole && (
              <Motion.div
                className="flex items-start"
                initial="hidden"
                whileInView="visible"
                variants={fadeUp}
                viewport={{ once: true }}
              >
                <div className="w-1.5 h-16 bg-accent mr-3 sm:mr-4 shrink-0 rounded-full"></div>
                <p className="text-text-secondary leading-relaxed text-base sm:text-lg">
                  I’m a <span className="text-accent font-bold"> {mainJobRole} </span>
                  {aboutDescription}
                </p>
              </Motion.div>
            )}

            {personalDetail.length > 0 && (
              <Motion.div
                className="text-text-primary p-4 sm:p-6 bg-card-bg/50 border border-border-custom rounded-2xl mt-6 shadow-2xs"
                variants={staggerList}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <ul className="space-y-3">
                  {personalDetail.map((item, index) => (
                    <Motion.li key={index} className="flex text-sm gap-2" variants={listItem}>
                      <span className="min-w-24 sm:min-w-32 md:min-w-40 font-semibold text-text-secondary shrink-0">
                        {item.title}
                      </span>
                      <span className="min-w-0 break-words">: {item.value}</span>
                    </Motion.li>
                  ))}
                </ul>
              </Motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Services Section */}
      {services.length > 0 && (
        <section className="mb-16">
          <Motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Heading text="Services" borderHeight={"h-9"} />
          </Motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
            {services.map((service, index) => (
              <Motion.div
                key={index}
                className="bg-card-bg p-6 rounded-3xl flex flex-col gap-3 items-center text-center border border-border-custom shadow-xs hover:shadow-md transition-all duration-300"
                custom={index}
                variants={cardVariant}
                initial="hidden"
                whileInView="visible"
                whileHover="hover"
                viewport={{ once: true }}
              >
                <div
                  className="text-4xl mb-2 text-accent bg-bg/50 rounded-2xl p-3"
                >
                  {service.type === "image" ? (
                    <img
                      src={service.icon}
                      alt={service.title}
                      loading="lazy"
                      decoding="async"
                      className="h-12 w-12 object-contain"
                    />
                  ) : (
                    service.icon
                  )}
                </div>
                <h3 className="text-lg font-bold text-text-primary">{service.title}</h3>
                <p className="text-sm text-text-secondary text-left leading-relaxed">
                  {service.description}
                </p>
              </Motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Skills Section */}
      {skills?.length > 0 && (
        <section className="mb-8">
          <Motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Heading text="My Skills" borderHeight={"h-9"} />
          </Motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {skills.map((skill, index) => (
              <Motion.button
                type="button"
                key={index}
                onClick={() => handleNavigate(skill.link)}
                className="group cursor-pointer bg-card-bg p-3.5 sm:p-4 rounded-2xl flex flex-col items-center justify-center border border-border-custom shadow-xs hover:shadow-md hover:border-accent/40 transition-all duration-300 text-center"
                custom={index}
                variants={cardVariant}
                initial="hidden"
                whileInView="visible"
                whileHover="hover"
                viewport={{ once: true }}
              >
                <div
                  className="text-4xl mb-2 text-accent bg-bg/50 rounded-full p-2.5"
                >
                  {skill.type === "image" ? (
                    <img src={skill.icon} alt={skill.name} className="h-7 w-7 object-contain" />
                  ) : (
                    skill.icon
                  )}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-text-secondary group-hover:text-accent transition-colors duration-200">
                  {skill.name}
                </div>
              </Motion.button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default About;
