import React, { useState, useMemo } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Image as ImageIcon,
  X,
  Loader2,
  Monitor,
  Smartphone,
  Layers,
} from "lucide-react";

const ProjectCarousel = ({ screenshots = [], projectTitle = "Project" }) => {
  const [activeTab, setActiveTab] = useState("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(true);

  // Determine available device types
  const { hasDesktop, hasMobile, filteredScreenshots } = useMemo(() => {
    if (!screenshots || screenshots.length === 0) {
      return { hasDesktop: false, hasMobile: false, filteredScreenshots: [] };
    }

    const desktopExists = screenshots.some(
      (s) => (s?.type || s?.device) === "desktop",
    );
    const mobileExists = screenshots.some(
      (s) => (s?.type || s?.device) === "mobile",
    );

    let filtered = screenshots;
    if (activeTab === "desktop") {
      filtered = screenshots.filter(
        (s) => (s?.type || s?.device) === "desktop",
      );
    } else if (activeTab === "mobile") {
      filtered = screenshots.filter((s) => (s?.type || s?.device) === "mobile");
    }

    return {
      hasDesktop: desktopExists,
      hasMobile: mobileExists,
      filteredScreenshots: filtered,
    };
  }, [screenshots, activeTab]);

  // If no screenshots, render an aesthetically styled placeholder box
  if (!screenshots || screenshots.length === 0) {
    return (
      <div className="w-full aspect-video max-h-105 rounded-3xl bg-linear-to-br from-card-bg via-bg to-card-bg border border-border-custom/80 flex flex-col items-center justify-center p-8 text-center shadow-inner relative overflow-hidden group">
        <div className="absolute inset-0 bg-accent/5 opacity-50 blur-3xl group-hover:opacity-100 transition-opacity duration-700"></div>
        <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-4 text-accent shadow-xs">
          <ImageIcon className="w-8 h-8 opacity-80" />
        </div>
        <h4 className="text-lg font-bold text-text-primary mb-1">
          Screenshots Preview Coming Soon
        </h4>
        <p className="text-xs text-text-secondary max-w-md">
          Visual demo snapshots for{" "}
          <span className="text-accent font-semibold">{projectTitle}</span> are
          currently being compiled. Explore the detailed technical case study
          below.
        </p>
      </div>
    );
  }

  const handleNext = () => {
    setIsImageLoading(true);
    setCurrentIndex((prev) => (prev + 1) % filteredScreenshots.length);
  };

  const handlePrev = () => {
    setIsImageLoading(true);
    setCurrentIndex(
      (prev) =>
        (prev - 1 + filteredScreenshots.length) % filteredScreenshots.length,
    );
  };

  const handleSelectSlide = (idx) => {
    if (idx !== currentIndex) {
      setIsImageLoading(true);
      setCurrentIndex(idx);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentIndex(0);
    setIsImageLoading(true);
  };

  const currentSlide = filteredScreenshots[currentIndex] || screenshots[0];
  const slideUrl =
    typeof currentSlide === "string" ? currentSlide : currentSlide?.url;
  const slideCaption =
    typeof currentSlide === "string"
      ? `Screenshot ${currentIndex + 1}`
      : currentSlide?.caption ||
        `${projectTitle} Screenshot ${currentIndex + 1}`;
  const isMobileSlide =
    (currentSlide?.type || currentSlide?.device) === "mobile";

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Top Device Filter Bar (Rendered if both Desktop & Mobile images exist) */}
      {hasDesktop && hasMobile && (
        <div className="flex items-center justify-between flex-wrap gap-3 pb-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">
              View Layouts:
            </span>
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-card-bg/80 border border-border-custom rounded-2xl shadow-xs">
            <button
              onClick={() => handleTabChange("all")}
              className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                activeTab === "all"
                  ? "bg-accent text-white shadow-xs"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg/50"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>All ({screenshots.length})</span>
            </button>

            <button
              onClick={() => handleTabChange("desktop")}
              className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                activeTab === "desktop"
                  ? "bg-accent text-white shadow-xs"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg/50"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>
                Desktop (
                {
                  screenshots.filter(
                    (s) => (s?.type || s?.device) === "desktop",
                  ).length
                }
                )
              </span>
            </button>

            <button
              onClick={() => handleTabChange("mobile")}
              className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                activeTab === "mobile"
                  ? "bg-accent text-white shadow-xs"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg/50"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>
                Mobile (
                {
                  screenshots.filter((s) => (s?.type || s?.device) === "mobile")
                    .length
                }
                )
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Main Image Stage */}
      <div
        className={`relative w-full rounded-3xl overflow-hidden bg-black/80 border border-border-custom/80 shadow-xl group flex items-center justify-center ${
          isMobileSlide
            ? "min-h-120 sm:min-h-135 md:min-h-140 pt-16 pb-20 px-4"
            : "aspect-video max-h-125"
        }`}
      >
        {/* Ambient Blur Background for Mobile Views */}
        {isMobileSlide && (
          <div
            className="absolute inset-0 bg-cover bg-center filter blur-3xl opacity-35 scale-125 pointer-events-none"
            style={{ backgroundImage: `url(${slideUrl})` }}
          />
        )}

        {/* Loading Spinner & Skeleton Placeholder */}
        {isImageLoading && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-card-bg/90 backdrop-blur-xs transition-opacity duration-300">
            <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-3 text-accent animate-pulse">
              <Loader2 className="w-6 h-6 animate-spin" />
            </div>
            <span className="text-xs font-semibold text-text-secondary animate-pulse">
              Loading High-Res Preview...
            </span>
          </div>
        )}

        <AnimatePresence mode="wait">
          {isMobileSlide ? (
            /* Mobile Device Frame Container */
            <Motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: isImageLoading ? 0 : 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="relative z-10 h-full max-h-100 sm:max-h-112.5 aspect-9/19 p-1.5 sm:p-2 rounded-4xl sm:rounded-4.5xl bg-neutral-900/90 border border-white/20 shadow-2xl flex items-center justify-center my-auto shrink-0 shadow-black/90"
            >
              <div className="w-full h-full rounded-[1.4rem] sm:rounded-[1.8rem] overflow-hidden bg-black relative flex items-center justify-center">
                <img
                  src={slideUrl}
                  alt={slideCaption}
                  loading="lazy"
                  decoding="async"
                  onLoad={() => setIsImageLoading(false)}
                  className={`w-full h-full object-contain sm:object-cover object-top transition-opacity duration-500 ${
                    isImageLoading ? "opacity-0" : "opacity-100"
                  }`}
                />
              </div>
            </Motion.div>
          ) : (
            /* Widescreen Desktop Stage Container */
            <Motion.img
              key={currentIndex}
              src={slideUrl}
              alt={slideCaption}
              loading="lazy"
              decoding="async"
              onLoad={() => setIsImageLoading(false)}
              className={`w-full h-full object-cover object-top transition-opacity duration-500 ${
                isImageLoading ? "opacity-0" : "opacity-100"
              }`}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: isImageLoading ? 0 : 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
            />
          )}
        </AnimatePresence>

        {/* Top Controls Bar */}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-center z-30 pointer-events-auto">
          <div className="flex items-center gap-2">
            <span className="bg-black/80 backdrop-blur-md text-white text-[11px] sm:text-xs font-semibold px-3 py-1.5 rounded-full border border-white/15 shadow-md">
              {currentIndex + 1} / {filteredScreenshots.length}
            </span>

            {isMobileSlide ? (
              <span className="bg-emerald-500/25 text-emerald-300 backdrop-blur-md text-[11px] sm:text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-500/40 flex items-center gap-1 shadow-md">
                <Smartphone className="w-3 h-3" />
                <span>Mobile View</span>
              </span>
            ) : (
              <span className="bg-blue-500/25 text-blue-300 backdrop-blur-md text-[11px] sm:text-xs font-bold px-2.5 py-1 rounded-full border border-blue-500/40 flex items-center gap-1 shadow-md">
                <Monitor className="w-3 h-3" />
                <span>Desktop View</span>
              </span>
            )}
          </div>

          <button
            onClick={() => setIsLightboxOpen(true)}
            className="bg-black/80 hover:bg-accent text-white p-2 rounded-full backdrop-blur-md border border-white/15 transition-all duration-300 cursor-pointer shadow-md"
            title="Expand View"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom Caption Overlay */}
        {slideCaption && (
          <div className="absolute bottom-3 left-3 right-3 flex justify-center z-30 pointer-events-auto">
            <div className="bg-black/80 backdrop-blur-md border border-white/15 p-2.5 sm:p-3.5 rounded-2xl max-w-lg text-center shadow-xl">
              <p className="text-xs sm:text-sm font-medium text-white/95 leading-snug line-clamp-2">
                {slideCaption}
              </p>
            </div>
          </div>
        )}

        {/* Prev / Next Arrows */}
        {filteredScreenshots.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 bg-black/80 hover:bg-accent text-white p-2.5 sm:p-3 rounded-full backdrop-blur-md border border-white/15 opacity-80 group-hover:opacity-100 transition-all duration-300 cursor-pointer shadow-lg hover:scale-110 z-30"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-4 sm:w-5 h-4 sm:h-5" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 bg-black/80 hover:bg-accent text-white p-2.5 sm:p-3 rounded-full backdrop-blur-md border border-white/15 opacity-80 group-hover:opacity-100 transition-all duration-300 cursor-pointer shadow-lg hover:scale-110 z-30"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-4 sm:w-5 h-4 sm:h-5" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails Row */}
      {filteredScreenshots.length > 1 && (
        <div className="flex items-center justify-start sm:justify-center gap-3 overflow-x-auto py-2 px-1 scrollbar-none">
          {filteredScreenshots.map((item, idx) => {
            const thumbUrl = typeof item === "string" ? item : item.url;
            const isMob = (item?.type || item?.device) === "mobile";
            return (
              <button
                key={idx}
                onClick={() => handleSelectSlide(idx)}
                className={`relative w-20 h-14 md:w-24 md:h-16 rounded-xl overflow-hidden border-2 transition-all duration-300 cursor-pointer shrink-0 ${
                  currentIndex === idx
                    ? "border-accent scale-105 shadow-md shadow-accent/20"
                    : "border-border-custom/60 opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={thumbUrl}
                  alt={`Thumbnail ${idx + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                {isMob && (
                  <span className="absolute bottom-1 right-1 bg-black/80 text-emerald-400 p-0.5 rounded-md border border-white/10">
                    <Smartphone className="w-2.5 h-2.5" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
            onClick={() => setIsLightboxOpen(false)}
          >
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 p-3 rounded-full hover:bg-accent transition-colors cursor-pointer z-50"
            >
              <X className="w-6 h-6" />
            </button>

            {isMobileSlide ? (
              <Motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="relative h-[85vh] max-h-165 aspect-9/19 p-2 sm:p-3 rounded-[2.5rem] bg-neutral-900 border border-white/20 shadow-2xl flex items-center justify-center my-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="w-full h-full rounded-[1.8rem] overflow-hidden bg-black relative flex items-center justify-center">
                  <img
                    src={slideUrl}
                    alt={slideCaption}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain sm:object-cover object-top"
                  />
                </div>
              </Motion.div>
            ) : (
              <Motion.img
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                src={slideUrl}
                alt={slideCaption}
                loading="lazy"
                decoding="async"
                className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl border border-white/10"
                onClick={(e) => e.stopPropagation()}
              />
            )}
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectCarousel;
