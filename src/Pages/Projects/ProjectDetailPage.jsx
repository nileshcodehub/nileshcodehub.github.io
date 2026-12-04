import React, { useMemo, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import { portfolioItems } from "../../constant/projectsData.js";
import ProjectCarousel from "../../Components/Portfolio/ProjectCarousel.jsx";
import { handleNavigate } from "../../utils.jsx";
import {
  LuArrowLeft,
  LuExternalLink,
  LuCircleCheck,
  LuCpu,
  LuAward,
  LuChevronLeft,
  LuChevronRight,
  LuShieldCheck,
  LuZap,
  LuTarget,
  LuUsers,
  LuLock,
  LuGauge,
  LuRocket,
} from "react-icons/lu";

const ProjectDetailPage = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  // Find project matching projectId (by id or title slug)
  const { project, prevProject, nextProject } = useMemo(() => {
    if (!portfolioItems || portfolioItems.length === 0) {
      return { project: null, prevProject: null, nextProject: null };
    }

    const index = portfolioItems.findIndex(
      (item) =>
        (item.id || "").toLowerCase() === (projectId || "").toLowerCase() ||
        (item.title || "").toLowerCase().replace(/\s+/g, "-") === (projectId || "").toLowerCase()
    );

    if (index === -1) {
      return { project: null, prevProject: null, nextProject: null };
    }

    const prevIdx = (index - 1 + portfolioItems.length) % portfolioItems.length;
    const nextIdx = (index + 1) % portfolioItems.length;

    return {
      project: portfolioItems[index],
      prevProject: portfolioItems[prevIdx],
      nextProject: portfolioItems[nextIdx],
    };
  }, [projectId]);

  if (!project) {
    return (
      <div className="min-h-screen bg-bg text-text-primary flex flex-col items-center justify-center p-6 sm:p-8 pt-24 text-center">
        <h2 className="text-2xl font-bold mb-2">Project Not Found</h2>
        <p className="text-sm text-text-secondary mb-6 max-w-md">
          The requested project case study does not exist or may have moved.
        </p>
        <button
          type="button"
          onClick={() => navigate("/projects")}
          className="bg-accent text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-accent-hover transition-colors cursor-pointer"
        >
          Back to Projects List
        </button>
      </div>
    );
  }

  const data = project.projectData || project;
  const alias = project.aliasName || data.aliasName;
  const title = project.title || data.name;

  return (
    <div className="min-h-screen bg-bg text-text-primary pt-24 pb-20 px-4 sm:px-6 md:px-12 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={() => navigate("/projects")}
            className="inline-flex items-center gap-2 text-text-secondary hover:text-accent font-semibold text-sm transition-colors cursor-pointer"
          >
            <LuArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </button>

          <span className="text-xs text-text-secondary font-medium">Technical Case Study</span>
        </div>

        {/* Header Title & Badges */}
        <Motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-3">
            {project.status && (
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full border shadow-2xs ${
                  project.status === "Live"
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                    : "bg-accent/10 text-accent border-accent/20"
                }`}
              >
                ● {project.status}
              </span>
            )}

            {project.category && (
              <span className="bg-card-bg text-text-secondary border border-border-custom text-xs font-semibold px-3 py-1 rounded-full">
                {project.category}
              </span>
            )}

            {alias && (
              <span className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 text-xs font-semibold px-3 py-1 rounded-full italic">
                Also known as: <span className="font-extrabold not-italic">{alias}</span>
              </span>
            )}
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-text-primary tracking-tight mb-4">
            {title}
          </h1>

          <p className="text-text-secondary text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl mb-6">
            {data.description || project.description}
          </p>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 md:p-6 bg-card-bg/80 border border-border-custom rounded-3xl shadow-xs mb-8">
            <div>
              <span className="text-[11px] text-text-secondary block font-medium uppercase tracking-wider">
                Role
              </span>
              <span className="text-xs md:text-sm font-bold text-accent">
                {data.role || "Developer"}
              </span>
            </div>

            <div>
              <span className="text-[11px] text-text-secondary block font-medium uppercase tracking-wider">
                Timeline
              </span>
              <span className="text-xs md:text-sm font-bold text-text-primary">
                {data.duration || "Production"}
              </span>
            </div>

            <div>
              <span className="text-[11px] text-text-secondary block font-medium uppercase tracking-wider">
                Domain
              </span>
              <span className="text-xs md:text-sm font-bold text-text-primary">
                {project.category || "Software"}
              </span>
            </div>

            <div>
              <span className="text-[11px] text-text-secondary block font-medium uppercase tracking-wider">
                Live Link
              </span>
              {project.link ? (
                <button
                  type="button"
                  onClick={() => handleNavigate(project.link)}
                  className="text-xs md:text-sm font-bold text-emerald-500 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Visit Application</span>
                  <LuExternalLink className="w-3 h-3" />
                </button>
              ) : (
                <span className="text-xs md:text-sm font-bold text-text-secondary">
                  Enterprise / Internal
                </span>
              )}
            </div>
          </div>
        </Motion.div>

        {/* Screenshot Carousel Component */}
        <Motion.div
          className="mb-12 sm:mb-14"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <ProjectCarousel
            screenshots={
              data.screenshots || (project.image ? [{ url: project.image, caption: title }] : [])
            }
            projectTitle={title}
          />
        </Motion.div>

        {/* Technical Breakdown Content */}
        <div className="space-y-8 sm:space-y-12">
          {/* Section 1: Business Problem Solved */}
          {data.businessProblem && (
            <Motion.section
              className="bg-card-bg/60 border border-border-custom rounded-3xl p-5 sm:p-6 md:p-8 shadow-xs"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center border border-rose-500/20 shrink-0">
                  <LuTarget className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-text-primary">
                    Business Problem Solved
                  </h3>
                  <p className="text-xs text-text-secondary">
                    Core industry pain points and domain challenges addressed
                  </p>
                </div>
              </div>
              <p className="text-xs md:text-sm text-text-secondary leading-relaxed bg-bg/60 border border-border-custom/50 p-4 rounded-2xl">
                {data.businessProblem}
              </p>
            </Motion.section>
          )}

          {/* Section 2: User Roles & Target Workflow */}
          {data.userRoles && data.userRoles.length > 0 && (
            <Motion.section
              className="bg-card-bg/60 border border-border-custom rounded-3xl p-5 sm:p-6 md:p-8 shadow-xs"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center border border-blue-500/20 shrink-0">
                  <LuUsers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-text-primary">
                    User Roles & Access Workflows
                  </h3>
                  <p className="text-xs text-text-secondary">
                    Target personas and role-based operational permissions
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.userRoles.map((roleText, i) => (
                  <div
                    key={i}
                    className="bg-bg/60 border border-border-custom/50 p-4 rounded-2xl text-xs md:text-sm text-text-primary leading-relaxed"
                  >
                    <span className="text-accent font-bold block mb-1">User Role 0{i + 1}</span>
                    <span className="text-text-secondary">{roleText}</span>
                  </div>
                ))}
              </div>
            </Motion.section>
          )}

          {/* Section 3: System Capabilities & Core Features */}
          {data.capabilities && data.capabilities.length > 0 && (
            <Motion.section
              className="bg-card-bg/60 border border-border-custom rounded-3xl p-5 sm:p-6 md:p-8 shadow-xs"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-accent/10 text-accent flex items-center justify-center border border-accent/20 shrink-0">
                  <LuZap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-text-primary">
                    System Capabilities & Features
                  </h3>
                  <p className="text-xs text-text-secondary">
                    Core architectural features and platform deliverables
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.capabilities.map((cap, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 bg-bg/60 border border-border-custom/50 p-4 rounded-2xl"
                  >
                    <LuCircleCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-xs md:text-sm text-text-primary leading-relaxed">
                      {cap}
                    </span>
                  </div>
                ))}
              </div>
            </Motion.section>
          )}

          {/* Section 4: Tech Stack Grid */}
          <Motion.section
            className="bg-card-bg/60 border border-border-custom rounded-3xl p-5 sm:p-6 md:p-8 shadow-xs"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-500 flex items-center justify-center border border-purple-500/20 shrink-0">
                <LuCpu className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-text-primary">
                  Technologies & Tools Used
                </h3>
                <p className="text-xs text-text-secondary">
                  Complete technology stack utilized in this project
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {(data.tech || []).map((t, idx) => (
                <span
                  key={idx}
                  className="bg-bg text-text-primary font-bold text-xs md:text-sm px-3.5 sm:px-4 py-2 rounded-xl border border-border-custom/80 shadow-2xs flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-accent"></span>
                  <span>{t}</span>
                </span>
              ))}
            </div>
          </Motion.section>

          {/* Section 5: My Key Responsibilities */}
          {data.responsibilities && data.responsibilities.length > 0 && (
            <Motion.section
              className="bg-card-bg/60 border border-border-custom rounded-3xl p-5 sm:p-6 md:p-8 shadow-xs"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/20 shrink-0">
                  <LuShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-text-primary">
                    Key Contributions & Engineering Impact
                  </h3>
                  <p className="text-xs text-text-secondary">
                    Specific modules written and core tasks delivered
                  </p>
                </div>
              </div>

              <ul className="space-y-3">
                {data.responsibilities.map((resp, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 bg-bg/50 border border-border-custom/50 p-4 rounded-2xl text-xs md:text-sm text-text-primary leading-relaxed"
                  >
                    <span className="w-6 h-6 rounded-full bg-accent/10 text-accent font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </Motion.section>
          )}

          {/* Section 6: Security & Compliance */}
          {data.security && data.security.length > 0 && (
            <Motion.section
              className="bg-card-bg/60 border border-border-custom rounded-3xl p-5 sm:p-6 md:p-8 shadow-xs"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center border border-indigo-500/20 shrink-0">
                  <LuLock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-text-primary">
                    Security & Compliance Architecture
                  </h3>
                  <p className="text-xs text-text-secondary">
                    Authentication, authorization, and data privacy safeguards
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.security.map((sec, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 bg-bg/60 border border-border-custom/50 p-4 rounded-2xl text-xs md:text-sm text-text-secondary"
                  >
                    <span className="text-indigo-500 font-bold text-base">•</span>
                    <span>{sec}</span>
                  </div>
                ))}
              </div>
            </Motion.section>
          )}

          {/* Section 7: Performance Optimizations */}
          {data.performanceHits && data.performanceHits.length > 0 && (
            <Motion.section
              className="bg-card-bg/60 border border-border-custom rounded-3xl p-5 sm:p-6 md:p-8 shadow-xs"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-teal-500/10 text-teal-500 flex items-center justify-center border border-teal-500/20 shrink-0">
                  <LuGauge className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-text-primary">
                    Performance Optimizations & Metrics
                  </h3>
                  <p className="text-xs text-text-secondary">
                    Latency reduction, bundle optimizations, and DOM rendering benchmarks
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {data.performanceHits.map((perf, i) => (
                  <div
                    key={i}
                    className="bg-bg/60 border border-border-custom/50 p-4 rounded-2xl text-xs md:text-sm text-text-primary flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3"
                  >
                    <span className="px-2.5 py-1 rounded-full bg-teal-500/10 text-teal-500 font-extrabold text-xs w-fit shrink-0">
                      Metrics
                    </span>
                    <span className="text-text-secondary">{perf}</span>
                  </div>
                ))}
              </div>
            </Motion.section>
          )}

          {/* Section 8: Key Learnings & Takeaways */}
          {data.learnings && data.learnings.length > 0 && (
            <Motion.section
              className="bg-card-bg/60 border border-border-custom rounded-3xl p-5 sm:p-6 md:p-8 shadow-xs"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center border border-amber-500/20 shrink-0">
                  <LuAward className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-text-primary">
                    Key Learnings & Takeaways
                  </h3>
                  <p className="text-xs text-text-secondary">
                    Engineering insights gained during design and implementation
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {data.learnings.map((learn, i) => (
                  <div
                    key={i}
                    className="bg-bg/60 border border-border-custom/60 p-5 rounded-2xl flex flex-col justify-between"
                  >
                    <div className="text-accent font-extrabold text-lg mb-2">0{i + 1}.</div>
                    <p className="text-xs md:text-sm text-text-secondary leading-relaxed font-medium">
                      {learn}
                    </p>
                  </div>
                ))}
              </div>
            </Motion.section>
          )}

          {/* Section 9: Future Roadmap */}
          {data.futureRoadmap && data.futureRoadmap.length > 0 && (
            <Motion.section
              className="bg-card-bg/60 border border-border-custom rounded-3xl p-5 sm:p-6 md:p-8 shadow-xs"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center border border-cyan-500/20 shrink-0">
                  <LuRocket className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-text-primary">
                    Future Roadmap & Improvements
                  </h3>
                  <p className="text-xs text-text-secondary">
                    Planned technical enhancements and next-phase roadmap
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.futureRoadmap.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 bg-bg/60 border border-border-custom/50 p-4 rounded-2xl text-xs md:text-sm text-text-secondary"
                  >
                    <span className="text-cyan-500 font-bold text-base">→</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </Motion.section>
          )}
        </div>

        {/* Footer Project Navigation */}
        <div className="mt-16 pt-8 border-t border-border-custom flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate(`/project/${prevProject.id}`)}
            className="flex items-center gap-3 bg-card-bg hover:bg-accent text-text-primary hover:text-white px-5 py-3 rounded-2xl border border-border-custom transition-all duration-300 w-full sm:w-auto justify-center cursor-pointer group"
          >
            <LuChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <div className="text-left">
              <span className="text-[10px] text-text-secondary group-hover:text-white/80 block uppercase">
                Previous Project
              </span>
              <span className="text-xs font-bold">
                {prevProject.title || prevProject.projectData?.name}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate("/projects")}
            className="bg-accent/10 hover:bg-accent text-accent hover:text-white px-6 py-3 rounded-2xl font-bold text-xs transition-all cursor-pointer w-full sm:w-auto"
          >
            All Projects ({portfolioItems.length})
          </button>

          <button
            type="button"
            onClick={() => navigate(`/project/${nextProject.id}`)}
            className="flex items-center gap-3 bg-card-bg hover:bg-accent text-text-primary hover:text-white px-5 py-3 rounded-2xl border border-border-custom transition-all duration-300 w-full sm:w-auto justify-center cursor-pointer group"
          >
            <div className="text-right">
              <span className="text-[10px] text-text-secondary group-hover:text-white/80 block uppercase">
                Next Project
              </span>
              <span className="text-xs font-bold">
                {nextProject.title || nextProject.projectData?.name}
              </span>
            </div>
            <LuChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;
