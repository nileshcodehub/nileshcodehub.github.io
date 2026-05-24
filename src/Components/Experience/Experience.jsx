import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  CalendarDays,
  GraduationCap,
  ShieldCheck,
  TerminalSquare,
} from "lucide-react";
import userProfile from "../../constant/constant.jsx";

const Experience = () => {
  const { education, experience } = userProfile;

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.16 } },
  };

  const item = {
    hidden: { opacity: 0, y: 34 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      id="Experience"
      className="bg-[#f3f3f3] px-4 py-16 text-[#111] md:px-16 md:py-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={container}
    >
      <motion.div
        className="mb-14 border-b border-[#111] pb-10"
        variants={item}
      >
        <p className="label-mono text-label-mono mb-3 text-[#555]">
          File_No: 1954-XP-01
        </p>
        <h2 className="font-headline-lg text-headline-lg-mobile uppercase leading-none md:text-headline-lg">
          Professional Trajectory.
        </h2>
        <p className="mt-5 max-w-4xl text-lg leading-relaxed text-[#444]">
          A classified record of engineering practice, production delivery,
          technical learning, and applied software architecture across real
          product environments.
        </p>
      </motion.div>

      <motion.div className="grid gap-8 lg:grid-cols-2" variants={container}>
        <RecordColumn
          title="Experience"
          code="XP"
          icon={BriefcaseBusiness}
          entries={experience.map((entry) => ({
            title: entry.company,
            role: entry.title,
            duration: entry.duration,
            description: entry.description,
            tags: getTags(entry),
          }))}
          variants={item}
        />

        <RecordColumn
          title="Education"
          code="ED"
          icon={GraduationCap}
          entries={education.map((entry) => ({
            title: entry.institution,
            role: entry.title,
            duration: entry.duration,
            description: entry.description,
            tags: ["Computer_Science", "Web_Technologies", "Database"],
          }))}
          variants={item}
        />
      </motion.div>

      <motion.div
        className="mt-10 border-2 border-[#111] bg-white p-6 shadow-[6px_6px_0_#111]"
        variants={item}
      >
        <div className="mb-4 flex items-center gap-3 border-b border-[#111] pb-3">
          <TerminalSquare className="h-5 w-5" />
          <span className="label-mono text-label-mono">
            Trajectory_Index
          </span>
        </div>
        <div className="label-mono text-label-mono grid gap-2 text-[#555] md:grid-cols-3">
          <p>&gt; Experience records: {experience.length}</p>
          <p>&gt; Education records: {education.length}</p>
          <p>&gt; Status: authenticated</p>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Experience;

const RecordColumn = ({ title, code, icon: Icon, entries, variants }) => (
  <motion.div
    className="border-2 border-[#111] bg-white p-5 shadow-[6px_6px_0_#111]"
    variants={variants}
  >
    <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#111] pb-4">
      <div>
        <p className="label-mono text-label-mono mb-2 text-[#666]">
          Record_Type: {code}
        </p>
        <h3 className="font-headline-md text-headline-md uppercase leading-none">
          {title}
        </h3>
      </div>
      <div className="flex h-12 w-12 items-center justify-center border border-[#111]">
        <Icon className="h-6 w-6" />
      </div>
    </div>

    <div className="space-y-6">
      {entries.map((entry, index) => (
        <RecordCard
          key={`${entry.title}-${index}`}
          entry={entry}
          index={index}
          prefix={code}
        />
      ))}
    </div>
  </motion.div>
);

const RecordCard = ({ entry, index, prefix }) => {
  return (
    <article className="border border-[#111] bg-[#f3f3f3] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span className="label-mono text-label-mono bg-[#111] px-2 py-1 text-white">
          {String(index + 1).padStart(2, "0")} // {prefix}_FILE
        </span>
        <span className="label-mono text-label-mono flex items-center gap-2 text-[#666]">
          <CalendarDays className="h-4 w-4" />
          {entry.duration}
        </span>
      </div>

      <h4 className="font-headline-md text-headline-md uppercase leading-tight">
        {entry.title}
      </h4>
      <p className="label-mono mt-2 font-bold uppercase">{entry.role}</p>
      <p className="mt-5 leading-relaxed text-[#555]">{entry.description}</p>

      <div className="mt-5 flex flex-wrap gap-2 border-t border-[#111] pt-4">
        {entry.tags.map((tag) => (
          <span
            key={tag}
            className="label-mono text-label-mono border border-[#111] bg-white px-2 py-1"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="label-mono text-label-mono mt-5 flex items-center gap-2 text-[#555]">
        <ShieldCheck className="h-4 w-4" />
        <span>Record authenticated</span>
      </div>
    </article>
  );
};

const getTags = (entry) => {
  const description = entry.description.toLowerCase();
  const tags = [];

  if (description.includes("react")) tags.push("React");
  if (description.includes("redux")) tags.push("State_Management");
  if (description.includes("api")) tags.push("API_Integration");
  if (description.includes("ui")) tags.push("Interface_Systems");
  if (description.includes("project")) tags.push("Product_Delivery");

  return tags.length ? tags : ["Engineering", "Delivery", "Architecture"];
};
