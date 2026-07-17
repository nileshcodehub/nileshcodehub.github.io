import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import Typewriter from "../../SharedComponent/Typewriter/Typewriter";
import { handleCall, scrollToSection } from "../../utils";
import { BsWhatsapp } from "react-icons/bs";
import { FaFacebookF, FaLinkedinIn, FaPhoneAlt } from "react-icons/fa";
import userProfile from "./../../constant/constant.jsx";

function DevInfo() {
  const {
    profileName,
    typeWriterTexts,
    description,
    profileImage,
    profileLinks,
  } = userProfile;
  const { facebook, linkedin, whatsapp, phone } = profileLinks || {};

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
      transition: { delay: i * 0.2, type: "spring", stiffness: 150 },
    }),
  };

  return (
    <div
      id="Home"
      className="bg-bg text-text-primary min-h-fit mt-12 relative overflow-hidden"
    >
      {/* Organic Soft Radial Background Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(90,119,103,0.12),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(200,122,99,0.08),transparent_50%)] pointer-events-none" />

      <main className="relative z-10 container mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center px-6 md:px-8 py-12 md:py-20 gap-8">
        {/* Left Section */}
        <div className="max-w-lg mb-8 md:mb-0 text-center md:text-left">
          {/* Split Heading Animation */}
          <h1 className="text-4xl md:text-5xl font-bold mb-4 flex flex-wrap justify-center md:justify-start">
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
                {char}
              </Motion.span>
            ))}
          </h1>

          {/* Typewriter with blur entrance */}
          <Motion.div
            className="text-xl font-semibold text-text-secondary mb-6 flex justify-center md:justify-start"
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
          <div className="mb-8 space-y-3 text-text-secondary leading-relaxed">
            {description.split(". ").map((sentence, i) => (
              <Motion.p
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                {sentence}.
              </Motion.p>
            ))}
          </div>

          {/* Action Button */}
          <Motion.button
            className="bg-accent text-white px-8 py-3 rounded-full font-bold shadow-xs hover:bg-accent-hover transition-all duration-300 cursor-pointer"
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
          className="relative flex justify-center items-center"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          variants={floatAnim}
          animate="animate"
        >
          {profileImage && (
            <Motion.div
              className="rounded-[3rem] md:rounded-[4.5rem] w-auto border-2 border-border-custom overflow-hidden shadow-md"
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              whileInView={{ clipPath: "inset(0 0% 0 0)" }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              viewport={{ once: true }}
            >
              <Motion.img
                src={profileImage}
                alt={profileName}
                className="w-80 h-80 md:w-96 md:h-96 object-cover rounded-[3rem] md:rounded-[4.5rem] relative"
                whileHover={{ scale: 1.03, rotate: 1 }}
                transition={{ duration: 0.4 }}
              />
            </Motion.div>
          )}

          {/* Social Icons Panel */}
          <div className="absolute right-4 bottom-4 flex md:flex-col space-x-3 md:space-x-0 md:space-y-3 bg-card-bg/90 backdrop-blur-md p-3 rounded-2xl border border-border-custom shadow-md">
            {[facebook, linkedin, phone, whatsapp].map(
              (link, i) =>
                link && (
                  <Motion.div
                    key={i}
                    custom={i}
                    variants={radialIcons}
                    initial="hidden"
                    whileInView="visible"
                    whileHover={{ scale: 1.15, y: -3 }}
                    viewport={{ once: true }}
                    className="text-2xl"
                    animate={{ y: [0, -2, 0] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                  >
                    {i === 0 && (
                      <Link to={facebook} target="_blank">
                        <FaFacebookF className="text-text-secondary hover:text-accent cursor-pointer transition-colors duration-200" />
                      </Link>
                    )}
                    {i === 1 && (
                      <Link to={linkedin} target="_blank">
                        <FaLinkedinIn className="text-text-secondary hover:text-accent cursor-pointer transition-colors duration-200" />
                      </Link>
                    )}
                    {i === 2 && (
                      <div onClick={handleCall}>
                        <FaPhoneAlt className="text-text-secondary hover:text-accent cursor-pointer transition-colors duration-200" />
                      </div>
                    )}
                    {i === 3 && (
                      <Link to={whatsapp} target="_blank">
                        <BsWhatsapp className="text-text-secondary hover:text-accent cursor-pointer transition-colors duration-200" />
                      </Link>
                    )}
                  </Motion.div>
                )
            )}
          </div>
        </Motion.div>
      </main>
    </div>
  );
}

export default DevInfo;
