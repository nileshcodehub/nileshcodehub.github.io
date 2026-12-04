import { useState, useEffect, useRef } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { LuExternalLink, LuFileText } from "react-icons/lu";
import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";

// Bundle matching pdfjs-dist worker locally so version always matches react-pdf
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

const PdfViewer = ({ src }) => {
  const [numPages, setNumPages] = useState(null);
  const [error, setError] = useState(null);
  const [useNativeFallback, setUseNativeFallback] = useState(false);
  const [containerWidth, setContainerWidth] = useState(() =>
    typeof window !== "undefined" ? Math.min(850, window.innerWidth - 32) : 800
  );
  const containerRef = useRef(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const updateWidth = () => {
      const available = node.clientWidth - 24;
      if (available > 0) {
        setContainerWidth(Math.min(850, available));
      }
    };

    updateWidth();
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateWidth);
      observer.observe(node);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  if (!src) {
    return (
      <div className="p-6 text-xs text-text-secondary">
        No download link available for this document.
      </div>
    );
  }

  const handleLoadSuccess = ({ numPages: nextNumPages }) => {
    setNumPages(nextNumPages);
    setError(null);
  };

  const handleLoadError = (err) => {
    console.error("Error loading PDF with react-pdf:", err);
    setError(
      "Interactive PDF renderer hit an issue. Switched to lightweight native viewer fallback."
    );
    setUseNativeFallback(true);
  };

  return (
    <div ref={containerRef} className="relative rounded-lg overflow-auto h-full min-h-[500px]">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-border-custom/60 bg-bg/40">
        <span className="text-xs text-text-secondary">
          {useNativeFallback ? "Native Browser PDF Fallback" : "Interactive PDF Viewer"}
        </span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setUseNativeFallback((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline cursor-pointer"
          >
            <LuFileText className="w-3.5 h-3.5" />
            <span>{useNativeFallback ? "Use Interactive Viewer" : "Use Native Fallback"}</span>
          </button>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-text-primary hover:text-accent"
          >
            <span>Open in New Tab</span>
            <LuExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {error && (
        <div className="px-4 pt-3">
          <div className="text-xs text-amber-500">{error}</div>
        </div>
      )}

      {useNativeFallback ? (
        <div className="p-3 sm:p-4">
          <object
            data={src}
            type="application/pdf"
            className="w-full h-[75vh] min-h-[480px] rounded-xl border border-border-custom bg-white"
          >
            <iframe
              src={src}
              title="Resume PDF Preview"
              className="w-full h-[75vh] min-h-[480px] rounded-xl border border-border-custom bg-white"
            />
            <div className="p-6 text-center space-y-3 bg-bg rounded-xl border border-border-custom mt-3">
              <p className="text-sm text-text-secondary">
                Your browser doesn&apos;t support inline PDF preview.
              </p>
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent text-white px-5 py-2 rounded-full text-xs font-bold hover:bg-accent-hover transition-colors"
              >
                <LuExternalLink className="w-4 h-4" />
                <span>Open PDF in New Tab</span>
              </a>
            </div>
          </object>
        </div>
      ) : (
        <div className="flex justify-center p-3 sm:p-4">
          <Document
            file={src}
            onLoadSuccess={handleLoadSuccess}
            onLoadError={handleLoadError}
            loading={<div className="text-xs text-text-secondary py-8">Loading PDF...</div>}
          >
            {numPages &&
              Array.from(new Array(numPages), (_el, index) => (
                <div key={`page_${index + 1}`} className="mb-6 last:mb-0 shadow-lg">
                  <Page pageNumber={index + 1} width={containerWidth} />
                </div>
              ))}
          </Document>
        </div>
      )}
    </div>
  );
};

export default PdfViewer;
