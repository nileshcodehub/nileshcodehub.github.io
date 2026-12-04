import React, { useMemo, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { m as Motion } from "framer-motion";
import { portfolioItems } from "../../constant/projectsData.js";
import ProjectCarousel from "../../Components/Portfolio/ProjectCarousel.jsx";
import { handleNavigate } from "../../utils.jsx";
import {
  LuArrowLeft,
  LuExternalLink,
  LuCircleCheck,
  LuChevronLeft,
  LuChevronRight,
} from "react-icons/lu";

function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-5 pb-3 border-b border-border-custom flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
      <h2 className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight">
        {title}
      </h2>
      {subtitle && <span className="text-xs text-text-secondary">{subtitle}</span>}
    </div>
  );
}

const ProjectDetailPage = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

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
        <title>Project Not Found | Nilesh Kumar</title>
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
      <title>{`${title} — Case Study | Nilesh Kumar`}</title>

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

          <span className="text-xs text-text-secondary font-medium">Case Study</span>
        </div>

        {/* Header Title & Metadata */}
        <Motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-text-secondary mb-3">
            {project.status && (
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                ● {project.status}
              </span>
            )}
            {project.status && project.category && <span>·</span>}
            {project.category && <span>{project.category}</span>}
            {alias && <span>· {alias}</span>}
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-text-primary tracking-tight mb-4">
            {title}
          </h1>

          <p className="text-text-secondary text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl mb-6">
            {data.description || project.description}
          </p>

          {/* Key Metadata Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 md:p-5 bg-card-bg/70 border border-border-custom rounded-2xl mb-8">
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
                Deployment
              </span>
              {project.link ? (
                <button
                  type="button"
                  onClick={() => handleNavigate(project.link)}
                  className="text-xs md:text-sm font-bold text-accent hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Visit Live App</span>
                  <LuExternalLink className="w-3.5 h-3.5" />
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
        <div className="mb-14">
          <ProjectCarousel
            screenshots={
              data.screenshots || (project.image ? [{ url: project.image, caption: title }] : [])
            }
            projectTitle={title}
          />
        </div>

        {/* Case Study Sections */}
        <div className="space-y-12">
          {data.businessProblem && (
            <section>
              <SectionHeader
                title="Problem & Context"
                subtitle="Domain challenges and product requirements"
              />
              <p className="text-sm md:text-base text-text-secondary leading-relaxed border-l-2 border-accent pl-4 sm:pl-5">
                {data.businessProblem}
              </p>

              {data.userRoles && data.userRoles.length > 0 && (
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-6">
                  {data.userRoles.map((roleText, i) => (
                    <li
                      key={i}
                      className="bg-card-bg/60 border border-border-custom p-4 rounded-xl text-xs sm:text-sm text-text-secondary leading-relaxed"
                    >
                      {roleText}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {data.capabilities && data.capabilities.length > 0 && (
            <section>
              <SectionHeader
                title="System Capabilities"
                subtitle="Delivered workflows & platform features"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {data.capabilities.map((cap, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 bg-card-bg/50 border border-border-custom/80 p-4 rounded-xl"
                  >
                    <LuCircleCheck className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-text-primary leading-relaxed">
                      {cap}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.responsibilities && data.responsibilities.length > 0 && (
            <section>
              <SectionHeader
                title="Engineering Ownership"
                subtitle="Modules implemented & technical contributions"
              />
              <ul className="space-y-2.5">
                {data.responsibilities.map((resp, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 bg-card-bg/50 border border-border-custom/80 p-4 rounded-xl text-xs sm:text-sm text-text-primary leading-relaxed"
                  >
                    <span className="text-accent font-bold">•</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {((data.performanceHits && data.performanceHits.length > 0) ||
            (data.security && data.security.length > 0)) && (
            <section>
              <SectionHeader
                title="Performance & Security"
                subtitle="Runtime optimizations and safeguards"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.performanceHits && data.performanceHits.length > 0 && (
                  <div className="bg-card-bg/60 border border-border-custom rounded-2xl p-5 space-y-3">
                    <h3 className="text-sm font-bold text-accent">Performance Benchmarks</h3>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-text-secondary">
                      {data.performanceHits.map((perf, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-accent font-bold">•</span>
                          <span>{perf}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {data.security && data.security.length > 0 && (
                  <div className="bg-card-bg/60 border border-border-custom rounded-2xl p-5 space-y-3">
                    <h3 className="text-sm font-bold text-accent">Security &amp; Auth</h3>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-text-secondary">
                      {data.security.map((sec, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-accent font-bold">•</span>
                          <span>{sec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}

          <section>
            <SectionHeader title="Tech Stack & Takeaways" />

            <p className="text-sm sm:text-base text-text-primary bg-card-bg/60 border border-border-custom rounded-2xl p-5 mb-6 leading-relaxed">
              {(data.tech || []).join(" · ")}
            </p>

            {data.learnings && data.learnings.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {data.learnings.map((learn, i) => (
                  <div
                    key={i}
                    className="bg-card-bg/50 border border-border-custom p-4 rounded-xl"
                  >
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {learn}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {data.futureRoadmap && data.futureRoadmap.length > 0 && (
              <div className="bg-card-bg/40 border border-border-custom rounded-2xl p-5">
                <h3 className="text-sm font-bold text-text-primary mb-3">
                  Next-Phase Roadmap
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm text-text-secondary">
                  {data.futureRoadmap.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-accent">→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        </div>

        {/* Footer Project Navigation */}
        <div className="mt-16 pt-8 border-t border-border-custom flex flex-col md:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate(`/project/${prevProject.id}`)}
            className="flex items-center gap-3 bg-card-bg hover:bg-accent text-text-primary hover:text-white px-5 py-3 rounded-2xl border border-border-custom transition-all duration-300 w-full md:w-auto justify-center cursor-pointer group min-w-0"
          >
            <LuChevronLeft className="w-4 h-4 shrink-0 group-hover:-translate-x-1 transition-transform" />
            <div className="text-left min-w-0">
              <span className="text-[10px] text-text-secondary group-hover:text-white/80 block uppercase">
                Previous Project
              </span>
              <span className="text-xs font-bold truncate block">
                {prevProject.title || prevProject.projectData?.name}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate("/projects")}
            className="bg-accent/10 hover:bg-accent text-accent hover:text-white px-6 py-3 rounded-2xl font-bold text-xs transition-all cursor-pointer w-full md:w-auto shrink-0"
          >
            All Projects ({portfolioItems.length})
          </button>

          <button
            type="button"
            onClick={() => navigate(`/project/${nextProject.id}`)}
            className="flex items-center gap-3 bg-card-bg hover:bg-accent text-text-primary hover:text-white px-5 py-3 rounded-2xl border border-border-custom transition-all duration-300 w-full md:w-auto justify-center cursor-pointer group min-w-0"
          >
            <div className="text-right min-w-0">
              <span className="text-[10px] text-text-secondary group-hover:text-white/80 block uppercase">
                Next Project
              </span>
              <span className="text-xs font-bold truncate block">
                {nextProject.title || nextProject.projectData?.name}
              </span>
            </div>
            <LuChevronRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;
