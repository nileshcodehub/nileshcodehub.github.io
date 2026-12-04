import React from "react";
import PdfViewer from "../../SharedComponent/PDFViewer/PdfViewer";
import resume from "../../assets/Resume/Nilesh_Resume.pdf";
import { LuDownload } from "react-icons/lu";

const Resume = () => {
  return (
    <div className="pt-24 pb-12 min-h-screen bg-bg text-text-primary px-4 sm:px-6">
      <title>Resume | Nilesh Kumar</title>
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-accent">My Resume</h1>
          <a
            href={resume}
            download="Nilesh_Resume.pdf"
            className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-bg px-4 sm:px-6 py-2 rounded-full transition-all duration-300 font-semibold text-sm shadow-xs hover:shadow-md"
          >
            <LuDownload size={18} />
            <span>Download PDF</span>
          </a>
        </div>

        <div className="rounded-xl border border-border-custom shadow-2xl overflow-hidden mx-auto bg-card-bg">
          <PdfViewer src={resume} />
        </div>
      </div>
    </div>
  );
};

export default Resume;
