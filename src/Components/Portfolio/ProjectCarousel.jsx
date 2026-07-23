import React, { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, Image as ImageIcon, X } from "lucide-react";

const ProjectCarousel = ({ screenshots = [], projectTitle = "Project" }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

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
          Visual demo snapshots for <span className="text-accent font-semibold">{projectTitle}</span> are currently being compiled. Explore the detailed technical case study below.
        </p>
      </div>
    );
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % screenshots.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  const currentSlide = screenshots[currentIndex];
  const slideUrl = typeof currentSlide === "string" ? currentSlide : currentSlide?.url;
  const slideCaption = typeof currentSlide === "string" ? `Screenshot ${currentIndex + 1}` : (currentSlide?.caption || `${projectTitle} Screenshot ${currentIndex + 1}`);

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Main Image Stage */}
      <div className="relative w-full aspect-video max-h-120 rounded-3xl overflow-hidden bg-black/40 border border-border-custom/80 shadow-lg group">
        <AnimatePresence mode="wait">
          <Motion.img
            key={currentIndex}
            src={slideUrl}
            alt={slideCaption}
            className="w-full h-full object-cover object-top"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
          />
        </AnimatePresence>

        {/* Gradient Overlay for Captions & Controls */}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/20 opacity-90 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 md:p-6 pointer-events-none">
          {/* Top Controls */}
          <div className="flex justify-between items-center pointer-events-auto">
            <span className="bg-black/60 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/10">
              {currentIndex + 1} / {screenshots.length}
            </span>

            <button
              onClick={() => setIsLightboxOpen(true)}
              className="bg-black/60 hover:bg-accent text-white p-2 rounded-full backdrop-blur-md border border-white/10 transition-all duration-300 cursor-pointer shadow-md"
              title="Expand View"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Bottom Caption */}
          {slideCaption && (
            <div className="pointer-events-auto bg-black/60 backdrop-blur-md border border-white/10 p-3 md:p-4 rounded-2xl max-w-xl">
              <p className="text-xs md:text-sm font-medium text-white/90">
                {slideCaption}
              </p>
            </div>
          )}
        </div>

        {/* Prev / Next Arrows */}
        {screenshots.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-accent text-white p-3 rounded-full backdrop-blur-md border border-white/10 opacity-80 group-hover:opacity-100 transition-all duration-300 cursor-pointer shadow-lg hover:scale-110"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-accent text-white p-3 rounded-full backdrop-blur-md border border-white/10 opacity-80 group-hover:opacity-100 transition-all duration-300 cursor-pointer shadow-lg hover:scale-110"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails Row */}
      {screenshots.length > 1 && (
        <div className="flex items-center justify-center gap-3 overflow-x-auto py-2 px-1 scrollbar-none">
          {screenshots.map((item, idx) => {
            const thumbUrl = typeof item === "string" ? item : item.url;
            return (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`relative w-20 h-14 md:w-24 md:h-16 rounded-xl overflow-hidden border-2 transition-all duration-300 cursor-pointer shrink-0 ${
                  currentIndex === idx
                    ? "border-accent scale-105 shadow-md shadow-accent/20"
                    : "border-border-custom/60 opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={thumbUrl}
                  alt={`Thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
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
              className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 p-3 rounded-full hover:bg-accent transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <Motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={slideUrl}
              alt={slideCaption}
              className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            />
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectCarousel;
