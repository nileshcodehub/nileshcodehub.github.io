import { m as Motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { BsWhatsapp } from "react-icons/bs";
import { FaFacebookF, FaGithub, FaLinkedinIn, FaPhoneAlt } from "react-icons/fa";
import { LuArrowRight, LuFileText } from "react-icons/lu";
import Typewriter from "../../SharedComponent/Typewriter/Typewriter";
import { handleCall, scrollToSection } from "../../utils";
import { getExperienceLabel } from "../../utils/career";
import userProfile from "./../../constant/constant.jsx";

function DevInfo() {
  const navigate = useNavigate();
  const {
    profileName,
    typeWriterTexts,
    description,
    profileImage,
    profileLinks,
  } = userProfile;
  const { facebook, linkedin, whatsapp, phone, github } = profileLinks || {};
  const experienceLabel = getExperienceLabel();

  const proofMetrics = [
    { value: `${experienceLabel} Yrs`, label: "Production React & Next.js" },
    { value: "10k+ Rows", label: "Zero-Leak Virtualized Grids" },
    { value: "45% Faster", label: "Editor & UI Latency" },
  ];

  const socialItems = [
    github && { key: "github", label: "GitHub", href: github, icon: <FaGithub /> },
    linkedin && { key: "linkedin", label: "LinkedIn", href: linkedin, icon: <FaLinkedinIn /> },
    phone && { key: "phone", label: "Call", onClick: handleCall, icon: <FaPhoneAlt /> },
    whatsapp && { key: "whatsapp", label: "WhatsApp", href: whatsapp, icon: <BsWhatsapp /> },
    facebook && { key: "facebook", label: "Facebook", href: facebook, icon: <FaFacebookF /> },
  ].filter(Boolean);

  return (
    <div
      id="Home"
      className="bg-bg text-text-primary min-h-fit pt-20 sm:pt-24 relative overflow-hidden"
    >
      {/* Subtle Radial Background Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(90,119,103,0.12),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(200,122,99,0.08),transparent_50%)] pointer-events-none" />

      <main className="relative z-10 container mx-auto max-w-7xl flex flex-col lg:flex-row justify-between items-center px-4 sm:px-6 md:px-8 py-8 sm:py-10 lg:py-20 gap-8 lg:gap-12">
        {/* Left Section */}
        <div className="max-w-xl mb-2 lg:mb-0 text-center lg:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">
            I&apos;M <span className="text-accent">{profileName}</span>
          </h1>

          <div className="text-lg sm:text-xl font-semibold text-text-secondary mb-4 flex justify-center lg:justify-start">
            <Typewriter
              texts={typeWriterTexts}
              speed={100}
              delayBetweenTexts={1000}
            />
          </div>

          <p className="mb-7 text-sm sm:text-base text-text-secondary leading-relaxed max-w-lg mx-auto lg:mx-0">
            {description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8">
            <Motion.button
              type="button"
              onClick={() => navigate("/projects")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bg-accent text-white px-6 py-3 rounded-full font-bold text-sm shadow-xs hover:bg-accent-hover transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <span>Explore Case Studies</span>
              <LuArrowRight className="w-4 h-4" />
            </Motion.button>

            <button
              type="button"
              onClick={() => navigate("/resume")}
              className="bg-card-bg border border-border-custom text-text-primary hover:border-accent hover:text-accent px-5 py-3 rounded-full font-semibold text-sm transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <LuFileText className="w-4 h-4" />
              <span>View Resume</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("ContactMe")}
              className="text-text-secondary hover:text-accent px-3 py-3 font-semibold text-sm transition-colors cursor-pointer"
            >
              Contact Me
            </button>
          </div>

          {/* Proof Metrics Strip */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-5 border-t border-border-custom/80 max-w-lg mx-auto lg:mx-0">
            {proofMetrics.map((metric) => (
              <div key={metric.label} className="text-center lg:text-left">
                <div className="text-base sm:text-xl font-bold text-text-primary">
                  {metric.value}
                </div>
                <div className="text-[11px] sm:text-xs text-text-secondary leading-snug">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section — Immediate LCP Image + Clean Social Bar */}
        <div className="relative flex flex-col items-center justify-center shrink-0">
          {profileImage && (
            <div className="rounded-[2.5rem] sm:rounded-[3rem] md:rounded-[4.5rem] w-auto border-2 border-border-custom overflow-hidden shadow-md">
              <img
                src={profileImage}
                alt={profileName}
                width={384}
                height={384}
                fetchPriority="high"
                decoding="sync"
                className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 object-cover rounded-[2.5rem] sm:rounded-[3rem] md:rounded-[4.5rem] transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>
          )}

          <div className="mt-4 lg:mt-0 lg:absolute lg:right-4 lg:bottom-4 flex lg:flex-col items-center gap-4 lg:gap-0 lg:space-y-3 bg-card-bg/90 backdrop-blur-md px-4 py-2.5 lg:p-3 rounded-2xl border border-border-custom shadow-md">
            {socialItems.map((item) =>
              item.href ? (
                <a
                  key={item.key}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="text-xl sm:text-2xl text-text-secondary hover:text-accent cursor-pointer transition-colors duration-200 block"
                >
                  {item.icon}
                </a>
              ) : (
                <button
                  key={item.key}
                  type="button"
                  onClick={item.onClick}
                  aria-label={item.label}
                  title={item.label}
                  className="text-xl sm:text-2xl text-text-secondary hover:text-accent cursor-pointer transition-colors duration-200 block"
                >
                  {item.icon}
                </button>
              )
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default DevInfo;
