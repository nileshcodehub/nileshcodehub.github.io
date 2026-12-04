import Heading from "../../SharedComponent/Heading/Heading";
import userProfile from "../../constant/constant.jsx";
import { m as Motion } from "framer-motion";

function About() {
  const {
    profileImage2,
    engineeringHighlights,
    engineeringPillars,
    engineeringStack,
    aboutDescription,
    mainJobRole,
  } = userProfile;

  return (
    <div id="About" className="text-text-primary px-4 py-8 sm:px-6 md:p-8 font-sans bg-bg">
      <div className="max-w-7xl mx-auto">
        {/* About Me Section */}
        <section className="mb-14 sm:mb-16">
          <Heading text="About Me" borderHeight={"h-9"} />

          <div className="flex flex-col lg:flex-row mb-4 gap-8 items-center">
            {/* Profile Image */}
            <div className="hidden md:block rounded-[2.5rem] mx-auto max-w-xs lg:max-w-sm overflow-hidden border-2 border-border-custom shadow-xs shrink-0">
              <img
                src={profileImage2}
                alt="Nilesh Kumar"
                loading="lazy"
                decoding="async"
                className="rounded-[2.5rem] relative object-cover w-full h-auto"
              />
            </div>

            {/* Text and Details */}
            <div className="flex-1 w-full flex flex-col justify-center min-w-0">
              {mainJobRole && (
                <div className="flex items-start">
                  <div className="w-1.5 h-16 bg-accent mr-3 sm:mr-4 shrink-0 rounded-full" />
                  <p className="text-text-secondary leading-relaxed text-base sm:text-lg">
                    I’m a <span className="text-accent font-bold"> {mainJobRole} </span>
                    {aboutDescription}
                  </p>
                </div>
              )}

              {engineeringHighlights?.length > 0 && (
                <div className="text-text-primary p-4 sm:p-6 bg-card-bg/50 border border-border-custom rounded-2xl mt-6 shadow-2xs">
                  <ul className="space-y-3">
                    {engineeringHighlights.map((item) => (
                      <li key={item.title} className="flex text-sm gap-2">
                        <span className="min-w-24 sm:min-w-32 md:min-w-40 font-semibold text-text-secondary shrink-0">
                          {item.title}
                        </span>
                        <span className="min-w-0 break-words">: {item.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Core Engineering Pillars */}
        {engineeringPillars?.length > 0 && (
          <section className="mb-14 sm:mb-16">
            <Heading text="What I Build" borderHeight={"h-9"} />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {engineeringPillars.map((pillar, index) => (
                <Motion.div
                  key={pillar.id}
                  className={`bg-card-bg p-6 rounded-3xl flex flex-col gap-3 border border-border-custom shadow-xs hover:border-accent/40 transition-colors duration-300 ${
                    index === 2 && engineeringPillars.length === 3 ? "md:col-span-2 lg:col-span-1" : ""
                  }`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-lg font-bold text-text-primary">{pillar.title}</h3>
                  <p className="text-sm text-text-secondary text-left leading-relaxed">
                    {pillar.description}
                  </p>
                </Motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Categorized Engineering Stack — Clean text layout without chip clutter */}
        {engineeringStack?.length > 0 && (
          <section className="mb-8">
            <Heading text="Engineering Stack" borderHeight={"h-9"} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {engineeringStack.map((group) => (
                <div
                  key={group.category}
                  className="bg-card-bg/60 border border-border-custom rounded-2xl p-5 sm:p-6"
                >
                  <h3 className="text-base font-bold text-accent mb-2">
                    {group.category}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {group.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default About;
