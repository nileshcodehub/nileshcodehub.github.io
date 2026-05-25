import React from "react";
import PdfViewer from "../../SharedComponent/PDFViewer/PdfViewer";
import resume from "../../assets/Resume/Nilesh_Resume.pdf";
import { Download } from "lucide-react";

const Resume = () => {
  return (
    <div className="pt-20 lg:pt-0 lg:pl-64 min-h-screen bg-neutral-900 text-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-primary mb-2">Resume</p>
            <h1 className="font-headline-md text-headline-md">Professional Profile</h1>
          </div>

          <a
            href={resume}
            download="Nilesh_Resume.pdf"
            className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white px-6 py-3 rounded-full transition-colors font-medium"
          >
            <Download size={20} />
            Download PDF
          </a>
        </div>

        <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
          <aside className="space-y-6 rounded-3xl border border-gray-700 bg-neutral-950/80 p-6 shadow-2xl">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-gray-400 mb-3">Resume at a glance</p>
              <ul className="space-y-4 text-sm text-gray-200">
                <li>
                  <span className="block font-semibold text-white">Experience</span>
                  Trusted by startups and design-first teams for product strategy,
                  UI/UX systems, and engineering leadership.
                </li>
                <li>
                  <span className="block font-semibold text-white">Skills</span>
                  React, Tailwind CSS, Vite, Framer Motion, modern frontend architecture.
                </li>
                <li>
                  <span className="block font-semibold text-white">Highlights</span>
                  Portfolio websites, interactive design systems, PDF viewer integration.
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-gray-400 mb-3">Contact</p>
              <div className="space-y-2 text-sm text-gray-200">
                <p>Nilesh Kumar</p>
                <p>Full-stack Web Developer</p>
                <p>Remote / Open to opportunities</p>
              </div>
            </div>
          </aside>

          <section className="rounded-3xl border border-gray-700 bg-neutral-950/80 p-4 shadow-2xl overflow-hidden">
            <PdfViewer src={resume} />
          </section>
        </div>
      </div>
    </div>
  );
};

export default Resume;
