import {
  ArrowUpRight,
  Braces,
  DatabaseZap,
  FileText,
  Globe2,
  Layers3,
  MonitorCog,
  Network,
  ShieldCheck,
  TerminalSquare,
} from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import userProfile from "../../constant/constant.jsx";
import { handleNavigate } from "../../utils";

function About() {
  const {
    profileImage2,
    personalDetail,
    services,
    skills,
    aboutDescription,
    mainJobRole,
  } = userProfile;

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const reveal = {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      id="About"
      className="relative overflow-hidden bg-[#f3f3f3] px-4 py-14 text-[#111] sm:px-6 lg:px-10 lg:py-20 xl:px-16"
      initial="visible"
      whileInView="visible"
      viewport={{ once: true, amount: 0.01 }}
      variants={container}
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-30">
        <div className="h-full bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.65)_0_2px,transparent_2px_34px)]" />
      </div>

      <motion.div
        className="relative z-10 border-b border-[#111] pb-10"
        variants={reveal}
      >
        <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-end">
          <div>
            <h2 className="font-headline-lg text-headline-lg-mobile uppercase leading-none lg:text-headline-lg">
              About Me.
            </h2>
            <p className="mt-5 max-w-4xl text-lg leading-relaxed text-[#444]">
              I’m a{" "}
              <span className="font-semibold text-[#111]">{mainJobRole}</span>{" "}
              {aboutDescription}
            </p>
          </div>

          {profileImage2 && (
            <div className="border-2 border-[#111] bg-white p-2 shadow-[6px_6px_0_#111]">
              <img
                src={profileImage2}
                alt="Nilesh Kumar"
                className="aspect-square w-full object-cover noir-image"
              />
            </div>
          )}
        </div>
      </motion.div>

      <motion.div
        className="relative z-10 grid gap-8 border-b border-[#111] py-12 lg:grid-cols-12"
        variants={container}
      >
        <motion.div className="lg:col-span-4" variants={reveal}>
          <h3 className="label-mono inline-block border-b-2 border-[#111] text-2xl font-bold uppercase">
            Classified Record
          </h3>
          <p className="mt-5 max-w-sm leading-relaxed text-[#555]">
            A compact operating profile with availability, role, location, and
            contact channels kept visible for fast review.
          </p>
        </motion.div>

        <motion.div
          className="grid gap-0 border border-[#111] bg-white lg:col-span-8 sm:grid-cols-2"
          variants={reveal}
        >
          {personalDetail.map((item) => (
            <div
              key={item.title}
              className="border-b border-[#111] p-4 last:border-b-0 sm:border-r sm:nth-even:border-r-0"
            >
              <p className="label-mono text-label-mono mb-2 text-[#666]">
                {item.title}
              </p>
              <p className="font-semibold leading-snug">{item.value}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {services.length > 0 && (
        <motion.section className="relative z-10 py-14" variants={container}>
          <div className="mb-8 flex items-center gap-4">
            <h3 className="font-headline-md text-headline-md whitespace-nowrap uppercase">
              Service Protocols
            </h3>
            <span className="h-px w-full bg-[#111]" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                service={service}
                index={index}
                variants={reveal}
              />
            ))}
          </div>
        </motion.section>
      )}

      {skills?.length > 0 && (
        <motion.section className="relative z-10 py-8" variants={container}>
          <div className="mb-8 flex items-center gap-4">
            <h3 className="font-headline-md text-headline-md whitespace-nowrap uppercase">
              Core Arsenal
            </h3>
            <span className="h-px w-full bg-[#111]" />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {skills.map((skill, index) => (
              <SkillCard
                key={skill.name}
                skill={skill}
                index={index}
                variants={reveal}
              />
            ))}
          </div>
        </motion.section>
      )}

      <motion.section
        className="relative z-10 mt-10 grid gap-10 border-t border-[#111] pt-12 lg:grid-cols-2 lg:items-center"
        variants={container}
      >
        <motion.div className="space-y-6" variants={reveal}>
          <DossierNote
            title="Strict_Protocol: State_Integrity"
            description="Building predictable flows with Redux Toolkit, React Query, form validation, and clear separation between server state, UI state, and user intent."
          />
          <DossierNote
            title="Operational_Theory: Ship_With_Clarity"
            description="Interfaces should stay legible under pressure: responsive layouts, accessible controls, direct feedback, and code that future teams can maintain without ceremony."
          />
        </motion.div>

        <motion.div variants={reveal}>
          <div className="relative">
            <div className="absolute inset-0 translate-x-4 translate-y-4 border-2 border-[#111]" />
            <div className="relative border-2 border-[#111] bg-[#111] p-5 text-white">
              <div className="mb-5 flex items-center gap-3 border-b border-white pb-3">
                <TerminalSquare className="h-5 w-5" />
                <span className="label-mono text-label-mono">
                  About_Command_Center
                </span>
              </div>
              <div className="label-mono text-label-mono space-y-3 text-[#d9d9d9]">
                <p>&gt; Role: {mainJobRole}</p>
                <p>&gt; Service modules: {services.length}</p>
                <p>&gt; Skill records indexed: {skills.length}</p>
                <p>&gt; Availability: {getDetail(personalDetail, "Availability")}</p>
                <p>&gt; Location: {getDetail(personalDetail, "Location")}</p>
                <p>&gt; Status: ready_for_collaboration</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.section>
    </motion.section>
  );
}

export default About;

const ServiceCard = ({ service, index, variants }) => {
  const Icon = serviceIcons[index % serviceIcons.length];

  return (
    <motion.article
      className="group flex h-full flex-col border border-[#111] bg-white p-6 shadow-[4px_4px_0_#111] transition-all hover:-translate-y-1 hover:bg-[#111] hover:text-white"
      variants={variants}
    >
      <div className="mb-8 flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center border border-current">
          {service.type === "image" ? (
            <img
              src={service.icon}
              alt=""
              className="h-7 w-7 object-contain grayscale group-hover:invert"
            />
          ) : (
            <Icon className="h-6 w-6" />
          )}
        </div>
        <span className="label-mono text-label-mono text-current opacity-50">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h4 className="label-mono mb-3 text-lg font-bold uppercase">
        {service.title}
      </h4>
      <p className="leading-relaxed text-[#555] group-hover:text-primary">
        {service.description}
      </p>
    </motion.article>
  );
};

const SkillCard = ({ skill, index, variants }) => (
  <motion.button
    type="button"
    onClick={() => handleNavigate(skill.link)}
    className="group min-h-44 border border-[#111] bg-white p-5 text-left shadow-[4px_4px_0_#111] transition-all hover:-translate-y-1 hover:bg-[#111] hover:text-white"
    variants={variants}
  >
    <div className="mb-8 flex items-start justify-between">
      <span className="text-3xl text-[#111] group-hover:text-white">
        {skill.icon}
      </span>
      <span className="label-mono text-label-mono opacity-50">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
    <h4 className="label-mono mb-3 text-lg font-bold uppercase">
      {skill.name}
    </h4>
    <div className="flex items-center justify-between border-t border-current pt-3">
      <span className="label-mono text-label-mono">
        Rating: {skill.rating || "4"}/5
      </span>
      <ArrowUpRight className="h-4 w-4" />
    </div>
  </motion.button>
);

const DossierNote = ({ title, description }) => (
  <div className="border-l-4 border-[#111] bg-[#e5e5e5] p-6">
    <h4 className="label-mono mb-3 font-bold uppercase">{title}</h4>
    <p className="leading-relaxed text-[#555]">{description}</p>
  </div>
);

const getDetail = (details, title) =>
  details.find((item) => item.title === title)?.value || "Classified";

const serviceIcons = [
  MonitorCog,
  Layers3,
  Braces,
  DatabaseZap,
  Network,
  Globe2,
  ShieldCheck,
  FileText,
];
