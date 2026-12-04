import React from "react";
import { m as Motion } from "framer-motion";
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
    <section id="Portfolio" className="text-text-primary px-4 py-8 sm:px-6 md:px-8 md:py-12 bg-bg relative">
      <div className="max-w-7xl mx-auto">
        <Heading text="Featured Projects" borderHeight={"h-9"} />

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 md:mb-10 gap-4">
          <p className="text-text-secondary text-sm max-w-xl">
            Selected live enterprise applications and AI systems engineered for production deployment.
          </p>

          <button
            type="button"
            onClick={() => navigate("/projects")}
            className="flex items-center gap-2 bg-card-bg hover:bg-accent text-accent hover:text-white px-5 py-2.5 rounded-full font-bold border border-border-custom transition-all duration-300 shadow-xs cursor-pointer group text-sm shrink-0"
          >
            <LuLayers className="w-4 h-4" />
            <span>View All Projects ({totalProjectsCount})</span>
            <LuArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="flex flex-col gap-8 md:gap-12">
          {featuredProjects.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <Motion.article
                key={item.id || index}
                className="bg-card-bg/70 border border-border-custom rounded-3xl p-4 sm:p-6 md:p-8 shadow-xs hover:border-accent/40 transition-colors duration-300"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.25) }}
                viewport={{ once: true }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8 items-center">
                  <div className={`lg:col-span-2 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                    <ProjectImageDetail item={item} navigate={navigate} />
                  </div>
                  <div className={`lg:col-span-3 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                    <ProjectDetail item={item.projectData || item} navigate={navigate} />
                  </div>
                </div>
              </Motion.article>
            );
          })}
        </div>

        {/* Bottom Archive Callout */}
        <div className="mt-10 md:mt-14 bg-card-bg/60 border border-border-custom rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-text-primary">
              Browse All {totalProjectsCount} Projects &amp; Case Studies
            </h3>
            <p className="text-sm text-text-secondary mt-1 max-w-2xl">
              Explore healthcare ERPs, pharmacy systems, voice AI tools, and mobile apps with architecture notes and screenshots.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/projects")}
            className="bg-accent text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-accent-hover transition-colors flex items-center gap-2 cursor-pointer shrink-0"
          >
            <LuBookOpen className="w-4 h-4" />
            <span>View All {totalProjectsCount} Projects</span>
            <LuArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioGrid;

const ProjectDetail = ({ item, navigate }) => {
  if (!item) return null;

  return (
    <div className="w-full text-left">
      <div className="flex items-center gap-3 text-xs font-medium text-text-secondary mb-2">
        {item.status && (
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
            ● {item.status}
          </span>
        )}
        {item.status && item.category && <span>·</span>}
        {item.category && <span>{item.category}</span>}
      </div>

      <h3
        className="text-2xl md:text-3xl font-extrabold text-accent mb-2 tracking-tight cursor-pointer hover:underline"
        onClick={() => navigate(`/project/${item.id}`)}
      >
        {item?.name}
      </h3>

      {item?.role && (
        <p className="text-xs md:text-sm italic text-text-secondary mb-3">
          Role: <span className="text-accent font-semibold">{item.role}</span>
          {item.duration && <span className="not-italic"> • {item.duration}</span>}
        </p>
      )}

      <p className="text-text-secondary text-sm md:text-base mb-4 leading-relaxed line-clamp-3">
        {item?.description}
      </p>

      {/* Clean inline tech list instead of chip overload */}
      {item?.tech && item.tech.length > 0 && (
        <p className="text-xs sm:text-sm text-text-secondary mb-5">
          <span className="font-semibold text-text-primary">Stack: </span>
          {item.tech.slice(0, 7).join(" · ")}
          {item.tech.length > 7 && ` · +${item.tech.length - 7} more`}
        </p>
      )}

      {/* Key Responsibilities Highlights */}
      {item?.responsibilities && item.responsibilities.length > 0 && (
        <ul className="space-y-1.5 text-xs md:text-sm text-text-secondary mb-6">
          {item.responsibilities.slice(0, 2).map((task, i) => (
            <li key={i} className="flex items-start gap-2 line-clamp-2">
              <span className="text-accent font-bold">•</span>
              <span>{task}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Action Buttons */}
      <div className="flex justify-start items-center gap-3 flex-wrap">
        <button
          type="button"
          onClick={() => navigate(`/project/${item.id}`)}
          className="bg-accent text-white px-5 py-2.5 rounded-full font-bold text-xs md:text-sm hover:bg-accent-hover transition-colors cursor-pointer flex items-center gap-2"
        >
          <LuBookOpen className="w-4 h-4" />
          <span>Explore Case Study</span>
        </button>

        {item.link && (
          <button
            type="button"
            onClick={() => handleNavigate(item.link)}
            className="bg-card-bg border border-border-custom text-text-primary hover:border-accent hover:text-accent px-5 py-2.5 rounded-full font-bold text-xs md:text-sm transition-colors cursor-pointer flex items-center gap-2"
          >
            <LuExternalLink className="w-4 h-4" />
            <span>Live App</span>
          </button>
        )}
      </div>
    </div>
  );
};

const ProjectImageDetail = ({ item, navigate }) => {
  const cardImage =
    item.image ||
    item.projectData?.image ||
    item.projectData?.screenshots?.[0]?.url ||
    item.projectData?.screenshots?.[0];

  return (
    <div
      className="relative group overflow-hidden rounded-2xl shadow-md border border-border-custom aspect-16/10 bg-card-bg cursor-pointer"
      onClick={() => navigate(`/project/${item.id}`)}
    >
      {cardImage ? (
        <img
          src={cardImage}
          alt={item.alt || item.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full bg-linear-to-br from-accent/20 via-card-bg to-accent/40 flex items-center justify-center p-6 text-center">
          <h4 className="text-lg font-bold text-accent">{item.title}</h4>
        </div>
      )}

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-6">
        <span className="bg-accent text-white px-5 py-2 rounded-full text-xs font-bold flex items-center gap-2 shadow-lg">
          <LuBookOpen className="w-4 h-4" />
          <span>View Technical Details</span>
        </span>
      </div>
    </div>
  );
};
