import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { m as Motion, AnimatePresence } from "framer-motion";
import {
  LuChevronLeft,
  LuChevronRight,
  LuMaximize2,
  LuImage,
  LuX,
  LuLoaderCircle,
  LuMonitor,
  LuSmartphone,
  LuLayers,
} from "react-icons/lu";

function MobileDeviceFrame({ children, className, onClick }) {
  return (
    <div className={className} onClick={onClick}>
      <div className="w-full h-full rounded-[1.4rem] sm:rounded-[1.8rem] overflow-hidden bg-black relative flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}

const ProjectCarousel = ({ screenshots = [], projectTitle = "Project" }) => {
  const [activeTab, setActiveTab] = useState("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [loadedUrls, setLoadedUrls] = useState(() => new Set());
  const imgRef = useRef(null);
  const touchStartX = useRef(null);

  const markLoaded = useCallback((url) => {
    if (!url) return;
    setLoadedUrls((prev) => {
      if (prev.has(url)) return prev;
      const next = new Set(prev);
      next.add(url);
      return next;
    });
  }, []);

  const { hasDesktop, hasMobile, desktopCount, mobileCount, filteredScreenshots } = useMemo(() => {
    if (!screenshots || screenshots.length === 0) {
      return {
        hasDesktop: false,
        hasMobile: false,
        desktopCount: 0,
        mobileCount: 0,
        filteredScreenshots: [],
      };
    }

    const desktopItems = screenshots.filter((s) => (s?.type || s?.device) === "desktop");
    const mobileItems = screenshots.filter((s) => (s?.type || s?.device) === "mobile");

    let filtered = screenshots;
    if (activeTab === "desktop") {
      filtered = desktopItems;
    } else if (activeTab === "mobile") {
      filtered = mobileItems;
    }

    return {
      hasDesktop: desktopItems.length > 0,
      hasMobile: mobileItems.length > 0,
      desktopCount: desktopItems.length,
      mobileCount: mobileItems.length,
      filteredScreenshots: filtered,
    };
  }, [screenshots, activeTab]);

  const safeIndex =
    filteredScreenshots.length > 0 ? Math.min(currentIndex, filteredScreenshots.length - 1) : 0;
  const currentSlide = filteredScreenshots[safeIndex] || screenshots[0];
  const slideUrl = typeof currentSlide === "string" ? currentSlide : currentSlide?.url;
  const slideCaption =
    typeof currentSlide === "string"
      ? `Screenshot ${safeIndex + 1}`
      : currentSlide?.caption || `${projectTitle} Screenshot ${safeIndex + 1}`;
  const isMobileSlide = (currentSlide?.type || currentSlide?.device) === "mobile";

  const isImageLoading = Boolean(slideUrl) && !loadedUrls.has(slideUrl);

  useEffect(() => {
    if (!slideUrl || loadedUrls.has(slideUrl)) return undefined;
    const frame = requestAnimationFrame(() => {
      if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
        markLoaded(slideUrl);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [slideUrl, loadedUrls, markLoaded]);

  useEffect(() => {
    if (!isLightboxOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isLightboxOpen]);

  const handleNext = useCallback(() => {
    if (filteredScreenshots.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % filteredScreenshots.length);
  }, [filteredScreenshots.length]);

  const handlePrev = useCallback(() => {
    if (filteredScreenshots.length <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + filteredScreenshots.length) % filteredScreenshots.length);
  }, [filteredScreenshots.length]);

  useEffect(() => {
    if (filteredScreenshots.length === 0) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isLightboxOpen) {
        setIsLightboxOpen(false);
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, filteredScreenshots.length, handleNext, handlePrev]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || filteredScreenshots.length <= 1) return;
    const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 40) return;
    if (deltaX < 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  if (!screenshots || screenshots.length === 0) {
    return (
      <div className="w-full aspect-video max-h-105 rounded-3xl bg-linear-to-br from-card-bg via-bg to-card-bg border border-border-custom/80 flex flex-col items-center justify-center p-6 sm:p-8 text-center shadow-inner relative overflow-hidden group">
        <div className="absolute inset-0 bg-accent/5 opacity-50 blur-3xl group-hover:opacity-100 transition-opacity duration-700" />
        <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-4 text-accent shadow-xs">
          <LuImage className="w-8 h-8 opacity-80" />
        </div>
        <h4 className="text-lg font-bold text-text-primary mb-1">
          Screenshots Preview Coming Soon
        </h4>
        <p className="text-xs text-text-secondary max-w-md">
          Visual demo snapshots for{" "}
          <span className="text-accent font-semibold">{projectTitle}</span> are currently being
          compiled. Explore the detailed technical case study below.
        </p>
      </div>
    );
  }

  const viewTabs = [
    {
      key: "all",
      label: `All (${screenshots.length})`,
      icon: <LuLayers className="w-3.5 h-3.5" />,
    },
    {
      key: "desktop",
      label: `Desktop (${desktopCount})`,
      icon: <LuMonitor className="w-3.5 h-3.5" />,
    },
    {
      key: "mobile",
      label: `Mobile (${mobileCount})`,
      icon: <LuSmartphone className="w-3.5 h-3.5" />,
    },
  ];

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentIndex(0);
  };

  return (
    <div className="w-full flex flex-col gap-3 sm:gap-4">
      {hasDesktop && hasMobile && (
        <div className="flex items-center justify-between flex-wrap gap-2 sm:gap-3 pb-1">
          <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">
            View Layouts:
          </span>

          <div className="flex items-center gap-1 p-1 bg-card-bg/80 border border-border-custom rounded-2xl shadow-xs overflow-x-auto max-w-full scrollbar-none">
            {viewTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => handleTabChange(tab.key)}
                className={`flex items-center gap-1.5 text-xs font-bold px-2.5 sm:px-3 py-1.5 rounded-xl transition-all cursor-pointer shrink-0 ${
                  activeTab === tab.key
                    ? "bg-accent text-white shadow-xs"
                    : "text-text-secondary hover:text-text-primary hover:bg-bg/50"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Image Stage */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`relative w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-black/80 border border-border-custom/80 shadow-xl group flex items-center justify-center ${
          isMobileSlide
            ? "min-h-105 sm:min-h-130 md:min-h-140 pt-14 pb-8 px-4"
            : "aspect-video max-h-125"
        }`}
      >
        {isMobileSlide && slideUrl && (
          <div
            className="absolute inset-0 bg-cover bg-center filter blur-3xl opacity-35 scale-125 pointer-events-none"
            style={{ backgroundImage: `url(${slideUrl})` }}
          />
        )}

        {isImageLoading && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-card-bg/90 backdrop-blur-xs transition-opacity duration-300">
            <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-3 text-accent animate-pulse">
              <LuLoaderCircle className="w-6 h-6 animate-spin" />
            </div>
            <span className="text-xs font-semibold text-text-secondary animate-pulse">
              Loading High-Res Preview...
            </span>
          </div>
        )}

        <AnimatePresence mode="wait">
          {isMobileSlide ? (
            <Motion.div
              key={slideUrl || safeIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: isImageLoading ? 0 : 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 h-full max-h-92 sm:max-h-112.5 aspect-9/19 flex items-center justify-center my-auto shrink-0"
            >
              <MobileDeviceFrame className="w-full h-full p-1.5 sm:p-2 rounded-4xl sm:rounded-4.5xl bg-neutral-900/90 border border-white/20 shadow-2xl shadow-black/90 flex items-center justify-center">
                <img
                  ref={imgRef}
                  src={slideUrl}
                  alt={slideCaption}
                  loading="lazy"
                  decoding="async"
                  onLoad={() => markLoaded(slideUrl)}
                  onError={() => markLoaded(slideUrl)}
                  className={`w-full h-full object-contain sm:object-cover object-top transition-opacity duration-300 ${
                    isImageLoading ? "opacity-0" : "opacity-100"
                  }`}
                />
              </MobileDeviceFrame>
            </Motion.div>
          ) : (
            <Motion.img
              key={slideUrl || safeIndex}
              ref={imgRef}
              src={slideUrl}
              alt={slideCaption}
              loading="lazy"
              decoding="async"
              onLoad={() => markLoaded(slideUrl)}
              onError={() => markLoaded(slideUrl)}
              className={`w-full h-full object-cover object-top transition-opacity duration-300 ${
                isImageLoading ? "opacity-0" : "opacity-100"
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: isImageLoading ? 0 : 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            />
          )}
        </AnimatePresence>

        {/* Top Controls Bar */}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-center z-30 pointer-events-auto">
          <div className="flex items-center gap-2">
            <span className="bg-black/80 backdrop-blur-md text-white text-[11px] sm:text-xs font-semibold px-3 py-1.5 rounded-full border border-white/15 shadow-md">
              {safeIndex + 1} / {filteredScreenshots.length}
            </span>

            {isMobileSlide ? (
              <span className="bg-emerald-500/25 text-emerald-300 backdrop-blur-md text-[11px] sm:text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-500/40 flex items-center gap-1 shadow-md">
                <LuSmartphone className="w-3 h-3" />
                <span className="hidden xs:inline sm:inline">Mobile View</span>
              </span>
            ) : (
              <span className="bg-blue-500/25 text-blue-300 backdrop-blur-md text-[11px] sm:text-xs font-bold px-2.5 py-1 rounded-full border border-blue-500/40 flex items-center gap-1 shadow-md">
                <LuMonitor className="w-3 h-3" />
                <span className="hidden xs:inline sm:inline">Desktop View</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            className="bg-black/80 hover:bg-accent text-white p-2 rounded-full backdrop-blur-md border border-white/15 transition-all duration-300 cursor-pointer shadow-md"
            title="Expand View"
            aria-label="Expand View"
          >
            <LuMaximize2 className="w-4 h-4" />
          </button>
        </div>

        {/* Prev / Next Arrows */}
        {filteredScreenshots.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-black/80 hover:bg-accent text-white p-2 sm:p-3 rounded-full backdrop-blur-md border border-white/15 opacity-85 group-hover:opacity-100 transition-all duration-300 cursor-pointer shadow-lg hover:scale-110 z-30"
              aria-label="Previous Slide"
            >
              <LuChevronLeft className="w-4 sm:w-5 h-4 sm:h-5" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-black/80 hover:bg-accent text-white p-2 sm:p-3 rounded-full backdrop-blur-md border border-white/15 opacity-85 group-hover:opacity-100 transition-all duration-300 cursor-pointer shadow-lg hover:scale-110 z-30"
              aria-label="Next Slide"
            >
              <LuChevronRight className="w-4 sm:w-5 h-4 sm:h-5" />
            </button>
          </>
        )}
      </div>

      {slideCaption && (
        <div className="bg-card-bg/80 border border-border-custom/80 px-4 py-2.5 rounded-2xl text-center">
          <p className="text-xs sm:text-sm font-medium text-text-secondary leading-snug">
            {slideCaption}
          </p>
        </div>
      )}

      {filteredScreenshots.length > 1 && (
        <div className="flex items-center justify-start sm:justify-center gap-2.5 sm:gap-3 overflow-x-auto py-1.5 px-1 scrollbar-none">
          {filteredScreenshots.map((item, idx) => {
            const thumbUrl = typeof item === "string" ? item : item.url;
            const isMob = (item?.type || item?.device) === "mobile";
            return (
              <button
                type="button"
                key={thumbUrl || idx}
                onClick={() => idx !== safeIndex && setCurrentIndex(idx)}
                aria-label={`View screenshot ${idx + 1}`}
                className={`relative w-18 h-12 sm:w-20 sm:h-14 md:w-24 md:h-16 rounded-xl overflow-hidden border-2 transition-all duration-300 cursor-pointer shrink-0 ${
                  safeIndex === idx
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
                    <LuSmartphone className="w-2.5 h-2.5" />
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
            role="dialog"
            aria-modal="true"
            aria-label={`${projectTitle} screenshot viewer`}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-8"
            onClick={() => setIsLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="Close expanded view"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/80 hover:text-white bg-white/10 p-2.5 sm:p-3 rounded-full hover:bg-accent transition-colors cursor-pointer z-50"
            >
              <LuX className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {filteredScreenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  aria-label="Previous screenshot"
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 text-white/80 hover:text-white bg-white/10 p-2.5 sm:p-3 rounded-full hover:bg-accent transition-colors cursor-pointer z-50"
                >
                  <LuChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  aria-label="Next screenshot"
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 text-white/80 hover:text-white bg-white/10 p-2.5 sm:p-3 rounded-full hover:bg-accent transition-colors cursor-pointer z-50"
                >
                  <LuChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </>
            )}

            {isMobileSlide ? (
              <Motion.div
                initial={{ scale: 0.94 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.94 }}
                className="relative h-[80vh] sm:h-[85vh] max-h-165 aspect-9/19 flex items-center justify-center my-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <MobileDeviceFrame className="w-full h-full p-2 sm:p-3 rounded-[2.5rem] bg-neutral-900 border border-white/20 shadow-2xl flex items-center justify-center">
                  <img
                    src={slideUrl}
                    alt={slideCaption}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain sm:object-cover object-top"
                  />
                </MobileDeviceFrame>
              </Motion.div>
            ) : (
              <Motion.img
                initial={{ scale: 0.94 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.94 }}
                src={slideUrl}
                alt={slideCaption}
                loading="lazy"
                decoding="async"
                className="max-w-full max-h-[82vh] object-contain rounded-2xl shadow-2xl border border-white/10"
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
