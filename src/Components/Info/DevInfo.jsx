import { motion as Motion } from "framer-motion";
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

  // Variants
  const letterVariant = {
    hidden: { opacity: 0, y: 50, rotate: -15 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      rotate: 0,
      transition: { delay: i * 0.05, type: "spring", stiffness: 120 },
    }),
  };

  const floatAnim = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const radialIcons = {
    hidden: { opacity: 0, scale: 0 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: { delay: i * 0.15, type: "spring", stiffness: 150 },
    }),
  };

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
          {/* Split Heading Animation */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 flex flex-wrap justify-center md:justify-start">
            {"I'M"}&nbsp;
            {profileName.split("").map((char, i) => (
              <Motion.span
                key={i}
                custom={i}
                variants={letterVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-accent inline-block"
              >
                {char === " " ? "\u00A0" : char}
              </Motion.span>
            ))}
          </h1>

          {/* Typewriter with blur entrance */}
          <Motion.div
            className="text-lg sm:text-xl font-semibold text-text-secondary mb-5 sm:mb-6 flex justify-center md:justify-start"
            initial={{ opacity: 0, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Typewriter
              texts={typeWriterTexts}
              speed={100}
              delayBetweenTexts={1000}
            />
          </Motion.div>

          {/* Description with sentence slide-in */}
          <div className="mb-8 space-y-3 text-sm sm:text-base text-text-secondary leading-relaxed">
            {description.split(". ").map((sentence, i, arr) => (
              <Motion.p
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                {sentence}
                {i < arr.length - 1 ? "." : ""}
              </Motion.p>
            ))}
          </div>

          {/* Action Button */}
          <Motion.button
            type="button"
            className="bg-accent text-white px-7 sm:px-8 py-3 rounded-full font-bold shadow-xs hover:bg-accent-hover transition-all duration-300 cursor-pointer"
            onClick={() => scrollToSection("ContactMe")}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            viewport={{ once: true }}
          >
            Contact Me
          </Motion.button>
        </div>

        {/* Right Section */}
        <Motion.div
          className="relative flex flex-col items-center justify-center"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          variants={floatAnim}
          animate="animate"
        >
          {profileImage && (
            <Motion.div
              className="rounded-[2.5rem] sm:rounded-[3rem] md:rounded-[4.5rem] w-auto border-2 border-border-custom overflow-hidden shadow-md"
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              whileInView={{ clipPath: "inset(0 0% 0 0)" }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              viewport={{ once: true }}
            >
              <Motion.img
                src={profileImage}
                alt={profileName}
                className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 object-cover rounded-[2.5rem] sm:rounded-[3rem] md:rounded-[4.5rem] relative"
                whileHover={{ scale: 1.03, rotate: 1 }}
                transition={{ duration: 0.4 }}
              />
            </Motion.div>
          )}

          {/* Social Icons Panel */}
          <div className="mt-4 md:mt-0 md:absolute md:right-4 md:bottom-4 flex md:flex-col items-center gap-4 md:gap-0 md:space-y-3 bg-card-bg/90 backdrop-blur-md px-4 py-2.5 md:p-3 rounded-2xl border border-border-custom shadow-md">
            {socialItems.map((item, i) => (
              <Motion.div
                key={item.key}
                custom={i}
                variants={radialIcons}
                initial="hidden"
                whileInView="visible"
                whileHover={{ scale: 1.15, y: -3 }}
                viewport={{ once: true }}
                className="text-xl sm:text-2xl"
                animate={{ y: [0, -2, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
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
        </Motion.div>
      </main>
    </div>
  );
}

export default DevInfo;
