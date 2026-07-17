import React from "react";
import PdfViewer from "../../SharedComponent/PDFViewer/PdfViewer";
import resume from "../../assets/Resume/Nilesh_Resume.pdf";
import { Download } from "lucide-react";

const Resume = () => {
  return (
    <div className="pt-24 min-h-screen bg-bg text-text-primary">
      <div className="mx-auto">
        <div className="flex justify-between items-center mb-8 px-4 md:px-8 max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-accent">My Resume</h1>
          <a
            href={resume}
            download="Nilesh_Resume.pdf"
            className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-bg px-6 py-2 rounded-full transition-all duration-300 font-semibold shadow-xs hover:shadow-md"
          >
            <Download size={20} />
            Download PDF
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
