import { m as Motion } from "framer-motion";
import Typewriter from "../../SharedComponent/Typewriter/Typewriter";
import { handleCall, scrollToSection } from "../../utils";
import { BsWhatsapp } from "react-icons/bs";
import { FaFacebookF, FaGithub, FaLinkedinIn, FaPhoneAlt } from "react-icons/fa";
import userProfile from "./../../constant/constant.jsx";

function DevInfo() {
  const {
    profileName,
    typeWriterTexts,
    description,
    profileImage,
    profileLinks,
  } = userProfile;
  const { facebook, linkedin, whatsapp, phone, github } = profileLinks || {};

  const socialItems = [
    github && {
      key: "github",
      label: "GitHub",
      href: github,
      icon: <FaGithub />,
    },
    linkedin && {
      key: "linkedin",
      label: "LinkedIn",
      href: linkedin,
      icon: <FaLinkedinIn />,
    },
    phone && {
      key: "phone",
      label: "Call",
      onClick: handleCall,
      icon: <FaPhoneAlt />,
    },
    whatsapp && {
      key: "whatsapp",
      label: "WhatsApp",
      href: whatsapp,
      icon: <BsWhatsapp />,
    },
    facebook && {
      key: "facebook",
      label: "Facebook",
      href: facebook,
      icon: <FaFacebookF />,
    },
  ].filter(Boolean);

  return (
    <div
      id="Home"
      className="bg-bg text-text-primary min-h-fit pt-20 sm:pt-24 relative overflow-hidden"
    >
      {/* Organic Soft Radial Background Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(90,119,103,0.12),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(200,122,99,0.08),transparent_50%)] pointer-events-none" />

      <main className="relative z-10 container mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-20 gap-8">
        {/* Left Section */}
        <div className="max-w-lg mb-4 md:mb-0 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            I&apos;M <span className="text-accent">{profileName}</span>
          </h1>

          <div className="text-lg sm:text-xl font-semibold text-text-secondary mb-5 sm:mb-6 flex justify-center md:justify-start">
            <Typewriter
              texts={typeWriterTexts}
              speed={100}
              delayBetweenTexts={1000}
            />
          </div>

          <div className="mb-8 space-y-3 text-sm sm:text-base text-text-secondary leading-relaxed">
            {description.split(". ").map((sentence, i, arr) => (
              <p key={i}>
                {sentence}
                {i < arr.length - 1 ? "." : ""}
              </p>
            ))}
          </div>

          <Motion.button
            type="button"
            className="bg-accent text-white px-7 sm:px-8 py-3 rounded-full font-bold shadow-xs hover:bg-accent-hover transition-all duration-300 cursor-pointer"
            onClick={() => scrollToSection("ContactMe")}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Contact Me
          </Motion.button>
        </div>

        {/* Right Section (Immediate LCP image paint) */}
        <div className="relative flex flex-col items-center justify-center">
          {profileImage && (
            <div className="rounded-[2.5rem] sm:rounded-[3rem] md:rounded-[4.5rem] w-auto border-2 border-border-custom overflow-hidden shadow-md">
              <img
                src={profileImage}
                alt={profileName}
                width={384}
                height={384}
                fetchPriority="high"
                decoding="sync"
                className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 object-cover rounded-[2.5rem] sm:rounded-[3rem] md:rounded-[4.5rem] transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>
          )}

          {/* Social Icons Panel */}
          <div className="mt-4 md:mt-0 md:absolute md:right-4 md:bottom-4 flex md:flex-col items-center gap-4 md:gap-0 md:space-y-3 bg-card-bg/90 backdrop-blur-md px-4 py-2.5 md:p-3 rounded-2xl border border-border-custom shadow-md">
            {socialItems.map((item) => (
              <Motion.div
                key={item.key}
                whileHover={{ scale: 1.15, y: -2 }}
                className="text-xl sm:text-2xl"
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="text-text-secondary hover:text-accent cursor-pointer transition-colors duration-200 block"
                  >
                    {item.icon}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={item.onClick}
                    aria-label={item.label}
                    className="text-text-secondary hover:text-accent cursor-pointer transition-colors duration-200 block"
                  >
                    {item.icon}
                  </button>
                )}
              </Motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default DevInfo;
