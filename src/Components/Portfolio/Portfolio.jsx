import React from "react";
import { motion as Motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { portfolioItems } from "../../constant/projectsData.js";
import Heading from "../../SharedComponent/Heading/Heading";
import { handleNavigate } from "../../utils";
import { LuArrowRight, LuExternalLink, LuBookOpen, LuLayers } from "react-icons/lu";

const PortfolioGrid = () => {
  const navigate = useNavigate();

  if (!portfolioItems || portfolioItems.length === 0) return null;

  const totalProjectsCount = portfolioItems.length;
  const featuredProjects = portfolioItems.filter(
    (item) => item.isFeatured || item.projectData?.isFeatured
  );

  return (
    <Motion.div
      id="Portfolio"
      className="text-text-primary min-h-screen px-4 py-8 sm:px-6 md:p-12 bg-bg relative"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-10 gap-4">
        <div>
          <Heading text="Featured Projects" borderHeight={"h-9"} />
          <p className="text-text-secondary text-sm mt-2 max-w-xl">
            Selected live enterprise applications and AI systems engineered for production deployment.
          </p>
        </div>

        <Motion.button
          type="button"
          onClick={() => navigate("/projects")}
          className="flex items-center gap-2 bg-card-bg hover:bg-accent text-accent hover:text-white px-5 py-2.5 rounded-full font-bold border border-border-custom transition-all duration-300 shadow-xs cursor-pointer group text-sm"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <LuLayers className="w-4 h-4" />
          <span>View All Projects ({totalProjectsCount})</span>
          <LuArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Motion.button>
      </div>

      <div className="flex flex-col gap-8 md:gap-12">
        {featuredProjects.map((item, index) => {
          const isEven = index % 2 === 0;
          return (
            <Motion.div
              key={item.id || index}
              className="bg-card-bg/70 backdrop-blur-xs border border-border-custom rounded-3xl p-4 sm:p-6 md:p-8 shadow-xs hover:shadow-xl hover:border-accent/40 transition-all duration-500"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8 items-center">
                <div className={`lg:col-span-2 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                  <ProjectImageDetail item={item} navigate={navigate} />
                </div>
                <div className={`lg:col-span-3 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                  <ProjectDetail item={item.projectData || item} index={index} navigate={navigate} />
                </div>
              </div>
            </Motion.div>
          );
        })}
      </div>

      {/* Bottom Callout Banner */}
      <Motion.div
        className="mt-12 md:mt-16 bg-linear-to-r from-accent/15 via-card-bg to-accent/15 border border-accent/30 rounded-3xl p-6 sm:p-8 text-center flex flex-col items-center justify-center gap-4 shadow-lg"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h3 className="text-xl md:text-2xl font-bold text-text-primary">
          Want to explore the complete technical catalog?
        </h3>
        <p className="text-sm text-text-secondary max-w-2xl">
          Discover all {totalProjectsCount} projects—including pharmacy ERP systems, healthcare platforms, voice AI tools, and mobile apps—with full case studies, architecture notes, and technical breakdowns.
        </p>
        <Motion.button
          type="button"
          onClick={() => navigate("/projects")}
          className="mt-2 bg-accent text-white px-6 sm:px-8 py-3 rounded-full font-bold text-sm shadow-md hover:bg-accent-hover transition-all duration-300 flex items-center gap-2 cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <LuBookOpen className="w-4 h-4" />
          <span>Browse All {totalProjectsCount} Project Case Studies</span>
          <LuArrowRight className="w-4 h-4" />
        </Motion.button>
      </Motion.div>
    </Motion.div>
  );
};

export default PortfolioGrid;

/* ================= DETAIL COMPONENT ================= */
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const ProjectDetail = ({ item, index, navigate }) => {
  if (!item) return null;
  const even = index % 2 === 0;

  return (
    <Motion.div
      className={`w-full ${even ? "text-left" : "text-left lg:text-right"}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
    >
      {/* Badges row */}
      <Motion.div
        className={`flex ${even ? "justify-start" : "justify-start lg:justify-end"} items-center gap-2 flex-wrap mb-3`}
        variants={itemVariants}
      >
        {item.status && (
          <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-bold px-3 py-1 rounded-full">
            ● {item.status}
          </span>
        )}
        {item.category && (
          <span className="bg-accent/10 text-accent border border-accent/20 text-xs font-bold px-3 py-1 rounded-full">
            {item.category}
          </span>
        )}
        {item.aliasName && (
          <span className="bg-badge-bg text-text-secondary border border-border-custom text-xs font-medium px-3 py-1 rounded-full italic">
            Also known as: <span className="font-semibold text-text-primary">{item.aliasName}</span>
          </span>
        )}
      </Motion.div>

      <Motion.h3
        className="text-2xl md:text-3xl font-extrabold text-accent mb-2 tracking-tight cursor-pointer hover:underline"
        variants={itemVariants}
        onClick={() => navigate(`/project/${item.id}`)}
      >
        {item?.name}
      </Motion.h3>

      {item?.role && (
        <Motion.p
          className="text-xs md:text-sm italic text-text-secondary mb-3"
          variants={itemVariants}
        >
          Role: <span className="text-accent font-semibold">{item.role}</span>
          {item.duration && <span className="not-italic text-text-secondary"> • {item.duration}</span>}
        </Motion.p>
      )}

      <Motion.p
        className="text-text-secondary text-sm md:text-base mb-4 leading-relaxed line-clamp-3"
        variants={itemVariants}
      >
        {item?.description}
      </Motion.p>

      {/* Tech Badges */}
      <Motion.div
        className={`flex ${even ? "justify-start" : "justify-start lg:justify-end"} flex-wrap gap-2 mb-6`}
        variants={containerVariants}
      >
        {item?.tech?.slice(0, 6).map((tech, i) => (
          <Motion.span
            key={i}
            className="bg-badge-bg text-badge-text font-semibold text-xs px-3 py-1 rounded-full border border-border-custom/60 shadow-2xs"
            variants={itemVariants}
          >
            {tech}
          </Motion.span>
        ))}
        {item?.tech?.length > 6 && (
          <Motion.span
            className="bg-accent/10 text-accent font-bold text-xs px-2.5 py-1 rounded-full border border-accent/20"
            variants={itemVariants}
          >
            +{item.tech.length - 6} more
          </Motion.span>
        )}
      </Motion.div>

      {/* Key Responsibilities Highlights */}
      {item?.responsibilities && item.responsibilities.length > 0 && (
        <Motion.div className="mb-6" variants={itemVariants}>
          <ul className={`space-y-1.5 text-xs md:text-sm text-text-secondary ${!even ? "text-left lg:text-right" : ""}`}>
            {item.responsibilities.slice(0, 2).map((task, i) => (
              <li key={i} className="line-clamp-2">
                <span className="text-accent font-bold mr-1.5">•</span>
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </Motion.div>
      )}

      {/* Action Buttons */}
      <Motion.div
        className={`flex ${even ? "justify-start" : "justify-start lg:justify-end"} items-center gap-3 flex-wrap`}
        variants={itemVariants}
      >
        <Motion.button
          type="button"
          onClick={() => navigate(`/project/${item.id}`)}
          className="bg-accent text-white px-5 sm:px-6 py-2.5 rounded-full font-bold text-xs md:text-sm hover:bg-accent-hover transition-colors duration-300 shadow-sm cursor-pointer flex items-center gap-2"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <LuBookOpen className="w-4 h-4" />
          <span>Explore Case Study</span>
        </Motion.button>

        {item.link && (
          <Motion.button
            type="button"
            onClick={() => handleNavigate(item.link)}
            className="bg-card-bg border border-border-custom text-text-primary hover:border-accent hover:text-accent px-5 py-2.5 rounded-full font-bold text-xs md:text-sm transition-colors duration-300 cursor-pointer flex items-center gap-2"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <LuExternalLink className="w-4 h-4" />
            <span>Live App</span>
          </Motion.button>
        )}
      </Motion.div>
    </Motion.div>
  );
};

/* ================= IMAGE COMPONENT ================= */
const ProjectImageDetail = ({ item, navigate }) => {
  const cardImage = item.image || item.projectData?.image || (item.projectData?.screenshots?.[0]?.url || item.projectData?.screenshots?.[0]);

  return (
    <Motion.div
      className="relative group overflow-hidden rounded-2xl shadow-md border border-border-custom aspect-16/10 bg-card-bg cursor-pointer"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02 }}
      onClick={() => navigate(`/project/${item.id}`)}
    >
      {cardImage ? (
        <img
          src={cardImage}
          alt={item.alt || item.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full bg-linear-to-br from-accent/20 via-card-bg to-accent/40 flex items-center justify-center p-6 text-center">
          <h4 className="text-lg font-bold text-accent">{item.title}</h4>
        </div>
      )}

      {/* Hover Overlay */}
      <Motion.div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-6"
      >
        <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
        {item.aliasName && (
          <p className="text-xs text-white/80 italic mb-4">Also: {item.aliasName}</p>
        )}
        <span className="bg-accent text-white px-5 py-2 rounded-full text-xs font-bold flex items-center gap-2 shadow-lg">
          <LuBookOpen className="w-4 h-4" />
          <span>View Technical Details</span>
        </span>
      </Motion.div>
    </Motion.div>
  );
};
