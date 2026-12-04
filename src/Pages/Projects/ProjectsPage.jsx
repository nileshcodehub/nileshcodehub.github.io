import React, { useMemo } from "react";
import { m as Motion, AnimatePresence } from "framer-motion";
import { useNavigate, useSearchParams } from "react-router-dom";
import { portfolioItems } from "../../constant/projectsData.js";
import Heading from "../../SharedComponent/Heading/Heading";
import { handleNavigate } from "../../utils";
import { getExperienceLabel } from "../../utils/career";
import {
  LuSearch,
  LuExternalLink,
  LuBookOpen,
  LuArrowLeft,
  LuFilter,
  LuSparkles,
  LuCpu,
  LuShieldCheck,
} from "react-icons/lu";

const CATEGORIES = [
  "All",
  "Featured",
  "AI Platforms",
  "Healthcare & ERP",
  "SaaS & Enterprise",
  "Mobile Apps",
];

const ProjectsPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const searchQuery = searchParams.get("q") || "";
  const rawCategory = searchParams.get("category") || "All";
  const selectedCategory = CATEGORIES.includes(rawCategory) ? rawCategory : "All";

  const updateFilters = (nextCategory, nextQuery) => {
    const params = new URLSearchParams();
    if (nextCategory && nextCategory !== "All") {
      params.set("category", nextCategory);
    }
    if (nextQuery && nextQuery.trim() !== "") {
      params.set("q", nextQuery);
    }
    setSearchParams(params, { replace: true });
  };

  // Filter projects based on search query and category tab
  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchQuery.toLowerCase();
    return portfolioItems.filter((item) => {
      const data = item.projectData || item;
      const titleMatch = (item.title || data.name || "").toLowerCase().includes(normalizedQuery);
      const aliasMatch = (item.aliasName || data.aliasName || "").toLowerCase().includes(normalizedQuery);
      const descMatch = (item.description || data.description || "").toLowerCase().includes(normalizedQuery);
      const techMatch = (data.tech || []).some((t) => t.toLowerCase().includes(normalizedQuery));

      const matchesSearch = titleMatch || aliasMatch || descMatch || techMatch;
      if (!matchesSearch) return false;

      if (selectedCategory === "All") return true;
      if (selectedCategory === "Featured") return item.isFeatured || data.isFeatured;
      return (item.category || data.category) === selectedCategory;
    });
  }, [searchQuery, selectedCategory]);

  const liveCount = portfolioItems.filter(
    (p) => p.status === "Live" || p.projectData?.status === "Live"
  ).length;
  const aiCount = portfolioItems.filter(
    (p) => (p.category || p.projectData?.category) === "AI Platforms"
  ).length;
  const experienceLabel = getExperienceLabel();

  return (
    <div className="min-h-screen bg-bg text-text-primary pt-24 pb-16 px-4 sm:px-6 md:px-12 transition-colors duration-300">
      <title>Projects &amp; Case Studies | Nilesh Kumar</title>
      {/* Top Header & Breadcrumb */}
      <div className="max-w-7xl mx-auto mb-8">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 text-text-secondary hover:text-accent font-semibold text-sm mb-6 transition-colors cursor-pointer"
        >
          <LuArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Heading text="Projects & Case Studies" borderHeight="h-9" />
            </div>
            <p className="text-text-secondary text-sm md:text-base max-w-2xl">
              Complete archive of {portfolioItems.length} enterprise platforms, AI applications,
              healthcare systems, and mobile apps built across {experienceLabel} years of
              engineering.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="bg-card-bg border border-border-custom px-4 py-2 rounded-2xl flex items-center gap-2 shadow-2xs">
              <LuSparkles className="w-4 h-4 text-accent" />
              <span className="text-xs text-text-secondary">Total Projects:</span>
              <span className="text-sm font-extrabold text-accent">{portfolioItems.length}</span>
            </div>

            <div className="bg-card-bg border border-border-custom px-4 py-2 rounded-2xl flex items-center gap-2 shadow-2xs">
              <LuShieldCheck className="w-4 h-4 text-emerald-500" />
              <span className="text-xs text-text-secondary">Live Deployments:</span>
              <span className="text-sm font-extrabold text-emerald-500">{liveCount}</span>
            </div>

            <div className="bg-card-bg border border-border-custom px-4 py-2 rounded-2xl flex items-center gap-2 shadow-2xs">
              <LuCpu className="w-4 h-4 text-purple-500" />
              <span className="text-xs text-text-secondary">AI Systems:</span>
              <span className="text-sm font-extrabold text-purple-500">{aiCount}</span>
            </div>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-card-bg/80 border border-border-custom rounded-3xl p-4 md:p-6 mb-10 shadow-xs flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-1 lg:pb-0 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => updateFilters(cat, searchQuery)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer shrink-0 ${
                  selectedCategory === cat
                    ? "bg-accent text-white shadow-md shadow-accent/20"
                    : "bg-bg text-text-secondary hover:text-text-primary border border-border-custom/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80 shrink-0">
            <LuSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search by name, alias, tech..."
              value={searchQuery}
              onChange={(e) => updateFilters(selectedCategory, e.target.value)}
              className="w-full bg-bg border border-border-custom rounded-full pl-10 pr-14 py-2 text-xs md:text-sm text-text-primary focus:outline-none focus:border-accent transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => updateFilters(selectedCategory, "")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-text-secondary hover:text-text-primary cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="bg-card-bg border border-border-custom rounded-3xl p-8 sm:p-12 text-center my-12">
            <LuFilter className="w-10 h-10 text-text-secondary mx-auto mb-3 opacity-50" />
            <h3 className="text-lg font-bold mb-1">No Projects Found</h3>
            <p className="text-xs text-text-secondary max-w-sm mx-auto mb-4">
              No project matched "{searchQuery}". Try clearing filters or searching for another
              keyword like "React", "Python", or "AI".
            </p>
            <button
              type="button"
              onClick={() => updateFilters("All", "")}
              className="bg-accent text-white px-5 py-2 rounded-full text-xs font-bold hover:bg-accent-hover transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="sync">
              {filteredProjects.map((item, idx) => {
                const data = item.projectData || item;
                const alias = item.aliasName || data.aliasName;
                const cardImage =
                  item.image ||
                  item.projectData?.image ||
                  item.projectData?.screenshots?.[0]?.url ||
                  item.projectData?.screenshots?.[0];

                return (
                  <Motion.div
                    key={item.id || idx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className="bg-card-bg/80 border border-border-custom/80 hover:border-accent/50 rounded-3xl overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-300 group"
                  >
                    {/* Top Image / Gradient Box */}
                    <div
                      className="relative w-full aspect-video overflow-hidden bg-bg/50 cursor-pointer"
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

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 right-3 flex justify-between items-center gap-2 pointer-events-none">
                        {item.status && (
                          <span
                            className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full backdrop-blur-md shadow-xs ${
                              item.status === "Live"
                                ? "bg-emerald-500/90 text-white"
                                : "bg-accent/90 text-white"
                            }`}
                          >
                            {item.status}
                          </span>
                        )}

                        {item.category && (
                          <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold px-2.5 py-1 rounded-full border border-white/10">
                            {item.category}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Title & Alias */}
                        <div className="mb-2">
                          <h3
                            className="text-xl font-bold text-text-primary hover:text-accent transition-colors cursor-pointer"
                            onClick={() => navigate(`/project/${item.id}`)}
                          >
                            {item.title || data.name}
                          </h3>
                          {alias && (
                            <p className="text-xs text-accent font-medium italic mt-0.5">
                              Also known as: <span className="underline">{alias}</span>
                            </p>
                          )}
                        </div>

                        {/* Description */}
                        <p className="text-text-secondary text-xs md:text-sm line-clamp-3 mb-4 leading-relaxed">
                          {item.description || data.description}
                        </p>

                        {/* Tech Badges */}
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {(data.tech || []).slice(0, 4).map((t, i) => (
                            <span
                              key={i}
                              className="bg-bg text-text-secondary text-[11px] font-medium px-2.5 py-0.5 rounded-md border border-border-custom/50"
                            >
                              {t}
                            </span>
                          ))}
                          {(data.tech || []).length > 4 && (
                            <span className="text-[11px] text-accent font-bold px-1 py-0.5">
                              +{(data.tech || []).length - 4}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="pt-4 border-t border-border-custom/50 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => navigate(`/project/${item.id}`)}
                          className="flex items-center gap-1.5 text-accent hover:text-accent-hover font-bold text-xs cursor-pointer transition-colors"
                        >
                          <LuBookOpen className="w-3.5 h-3.5" />
                          <span>View Technical Case Study</span>
                        </button>

                        {item.link && (
                          <button
                            type="button"
                            onClick={() => handleNavigate(item.link)}
                            className="p-2 text-text-secondary hover:text-accent rounded-full hover:bg-accent/10 transition-colors cursor-pointer"
                            title="Visit Live Site"
                            aria-label={`Visit ${item.title || data.name} live site`}
                          >
                            <LuExternalLink className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </Motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsPage;
