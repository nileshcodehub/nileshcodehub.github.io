// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Box,
  BrainCircuit,
  BriefcaseBusiness,
  ExternalLink,
  FolderOpen,
  HeartPulse,
  MessageSquareText,
  MonitorCog,
  ScanSearch,
  Share2,
  Terminal,
} from "lucide-react";
import userProfile from "../../constant/constant.jsx";
import { handleNavigate } from "../../utils";

const ProjectIcon = ({ projectName, className }) => {
  const normalized = projectName.toLowerCase();

  if (normalized.includes("mise")) return <FolderOpen className={className} />;
  if (normalized.includes("future")) return <BrainCircuit className={className} />;
  if (normalized.includes("caregrowth")) return <MessageSquareText className={className} />;
  if (normalized.includes("chat")) return <ArrowUpRight className={className} />;
  if (normalized.includes("kaboodle")) return <Box className={className} />;
  if (normalized.includes("engage")) return <BriefcaseBusiness className={className} />;
  if (normalized.includes("heartbeat")) return <HeartPulse className={className} />;
  if (normalized.includes("pv")) return <ScanSearch className={className} />;
  if (normalized.includes("reblding")) return <MonitorCog className={className} />;

  return <Terminal className={className} />;
};

const PortfolioGrid = () => {
  const { portfolioItems } = userProfile;

  if (!portfolioItems || portfolioItems.length === 0) return null;

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 34 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      id="Portfolio"
      className="relative min-h-screen overflow-hidden bg-background px-4 py-14 text-[#f1f1f1] sm:px-6 lg:px-10 lg:py-20 xl:px-16"
      initial="visible"
      whileInView="visible"
      viewport={{ once: true, amount: 0.01 }}
      variants={container}
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 opacity-25">
        <div className="h-full bg-[radial-gradient(ellipse_at_bottom,#f1f1f1_0%,transparent_38%),repeating-linear-gradient(135deg,rgba(255,255,255,0.15)_0_1px,transparent_1px_18px)]" />
      </div>

      <motion.div
        className="relative z-10 mb-16 border-l-4 border-[#f1f1f1] py-3 pl-7"
        variants={itemVariant}
      >
        <span className="label-mono text-label-mono text-secondary">
          [ Status: Unclassified ]
        </span>
        <h2 className="mt-5 font-headline-lg text-headline-lg-mobile uppercase italic leading-none lg:text-headline-lg">
          Code Narratives
          <br />
          &amp; Architectures.
        </h2>
        <p className="label-mono mt-6 max-w-3xl text-sm leading-relaxed text-secondry">
          A clinical catalog of technical achievements and digital
          infrastructure built under the NOIR_DEV banner. Every file carries
          implementation detail, stack evidence, and deployment intent.
        </p>
      </motion.div>

      <motion.div
        className="relative z-10 grid grid-cols-1 gap-10 xl:grid-cols-2"
        variants={container}
      >
        {portfolioItems.filter(item => item.status==="active").map((project, index) => (
          <ProjectCard
            key={`${project.title}-${index}`}
            project={project}
            index={index}
            variants={itemVariant}
          />
        ))}
      </motion.div>

      <motion.section
        className="relative z-10 mt-16 border-2 border-[#f1f1f1] bg-[#f7f7f7] p-6 text-background shadow-[8px_8px_0_rgba(255,255,255,0.8)] md:p-8"
        variants={itemVariant}
      >
        <div className="mb-4 flex items-center gap-3 border-b border-background pb-3">
          <span className="h-3 w-3 bg-background" />
          <span className="label-mono text-label-mono">
            Terminal_Command_Center
          </span>
        </div>
        <div className="label-mono text-label-mono space-y-2 text-[#555]">
          <p>&gt; Loading project logs...</p>
          <p>&gt; Project modules active: {portfolioItems.length}</p>
          <p>&gt; Primary stack: React, Redux Toolkit, Tailwind, REST APIs.</p>
          <p>&gt; User status: Authorized visitor.</p>
          <p>&gt; Deployment status: Operational.</p>
          <p>&gt; <span className="animate-pulse">_</span></p>
        </div>
      </motion.section>
    </motion.section>
  );
};

export default PortfolioGrid;

const ProjectCard = ({ project, index, variants }) => {
  const data = project.projectData || {};
  const projectName = data.name || project.title;
  const tech = data.tech || [];
  const responsibilities = data.responsibilities || [];
  const code = getProjectCode(projectName);

  return (
    <motion.article
      className="group flex h-full flex-col border-2 border-[#f1f1f1] bg-[#f7f7f7] p-5 text-background transition-all duration-200 hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0_#f1f1f1]"
      variants={variants}
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <span className="label-mono text-label-mono break-all text-[#555]">
          {String(index + 1).padStart(2, "0")} / PROJECT_{code}
        </span>
        <ProjectIcon projectName={projectName} className="h-5 w-5 shrink-0" />
      </div>

      <button
        type="button"
        onClick={() => project.image && handleNavigate(project.image)}
        className="mb-6 block w-full border border-[#9d9d9d] bg-white text-left"
        aria-label={`Open ${projectName} preview`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.alt || projectName}
            className="aspect-video w-full object-cover grayscale contrast-125 transition duration-300 group-hover:grayscale-0 group-hover:contrast-100"
          />
        ) : (
          <div className="label-mono flex aspect-video w-full items-center justify-center bg-[#ececec] text-center text-label-mono text-[#777]">
            Preview Classified
          </div>
        )}
      </button>

      <h3 className="font-headline-md text-headline-md uppercase leading-none">
        {projectName}
      </h3>

      <div className="label-mono text-label-mono mt-4 space-y-2 leading-relaxed text-[#555]">
        <p>
          Objective:{" "}
          <span className="text-background">
            {data.description || project.description}
          </span>
        </p>
        {data.role && (
          <p>
            Role: <span className="text-background">{data.role}</span>
          </p>
        )}
        {data.duration && (
          <p>
            Duration: <span className="text-background">{data.duration}</span>
          </p>
        )}
      </div>

      {tech.length > 0 && (
        <div className="mt-5 border-t border-background pt-4">
          <p className="label-mono text-label-mono mb-3 text-[#555]">
            Tech_Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {tech.slice(0, 8).map((item) => (
              <span
                key={item}
                className="label-mono text-label-mono border border-background px-2 py-1"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      {responsibilities.length > 0 && (
        <div className="mt-5 border-t border-background pt-4">
          <p className="label-mono text-label-mono mb-3 text-[#555]">
            Implementation_Notes
          </p>
          <ul className="space-y-2 text-sm leading-relaxed text-[#444]">
            {responsibilities.slice(0, 3).map((task) => (
              <li key={task} className="flex gap-2">
                <span className="label-mono text-label-mono mt-1 shrink-0">
                  &gt;
                </span>
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-auto flex gap-3 pt-6">
        {project.link ? (
          <button
            type="button"
            onClick={() => handleNavigate(project.link)}
            className="label-mono text-label-mono flex-1 border-2 border-background px-4 py-2 uppercase transition-colors hover:bg-background hover:text-white"
          >
            View_File
          </button>
        ) : (
          <div className="label-mono text-label-mono flex-1 border-2 border-background px-4 py-2 text-center uppercase text-[#777]">
            File_Archived
          </div>
        )}

        {project.link && (
          <button
            type="button"
            onClick={() => handleNavigate(project.link)}
            className="flex items-center justify-center border-2 border-background p-2 transition-colors hover:bg-background hover:text-white"
            aria-label={`Open ${projectName}`}
          >
            <ExternalLink className="h-5 w-5" />
          </button>
        )}

        <button
          type="button"
          onClick={() => project.image && handleNavigate(project.image)}
          className="flex items-center justify-center border-2 border-background p-2 transition-colors hover:bg-background hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          aria-label={`Open ${projectName} image`}
          disabled={!project.image}
        >
          <Share2 className="h-5 w-5" />
        </button>
      </div>
    </motion.article>
  );
};

const getProjectCode = (name = "") =>
  name
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
