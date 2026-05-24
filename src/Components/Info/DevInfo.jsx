import { Link } from "react-router-dom";
import { ArrowDown, FileText, MapPin, ShieldCheck, Terminal } from "lucide-react";
import Typewriter from "../../SharedComponent/Typewriter/Typewriter";
import { handleCall, scrollToSection } from "../../utils";
import { BsWhatsapp } from "react-icons/bs";
import { FaFacebookF, FaLinkedinIn, FaPhoneAlt } from "react-icons/fa";
import userProfile from "./../../constant/constant.jsx";

// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

function DevInfo() {
  const {
    profileName,
    typeWriterTexts,
    description,
    profileImage,
    profileLinks,
  } = userProfile;
  const { facebook, linkedin, whatsapp, phone, location } = profileLinks || {};

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const item = {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      id="Home"
      className="relative min-h-screen overflow-hidden bg-[#131313] px-4 py-16 text-[#f1f1f1] md:px-16 md:py-20"
      initial="hidden"
      animate="visible"
      variants={container}
    >
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="h-full bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.12)_0_1px,transparent_1px_32px)]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_420px] lg:items-center">
        <motion.div variants={container}>
          <motion.div
            className="mb-8 flex flex-wrap items-center gap-3"
            variants={item}
          >
            <span className="label-mono text-label-mono border border-[#f1f1f1] px-3 py-1">
              Classified_File // 01
            </span>
            <span className="label-mono text-label-mono text-[#a0a0a0]">
              Status: Available
            </span>
          </motion.div>

          <motion.h1
            className="font-headline-lg text-headline-lg-mobile uppercase leading-none md:text-headline-lg"
            variants={item}
          >
            {profileName}
            <span className="block italic text-[#8e8e8e]">Builds Systems.</span>
          </motion.h1>

          <motion.div className="mt-6" variants={item}>
            <div className="label-mono text-label-mono mb-3 text-[#a0a0a0]">
              Active Protocol
            </div>
            <div className="border-l-2 border-[#f1f1f1] pl-4 text-2xl md:text-3xl">
              <Typewriter
                texts={typeWriterTexts}
                speed={100}
                delayBetweenTexts={1000}
              />
            </div>
          </motion.div>

          <motion.p
            className="mt-8 max-w-3xl text-lg leading-relaxed text-[#d0d0d0]"
            variants={item}
          >
            {description}
          </motion.p>

          <motion.div
            className="mt-10 grid gap-4 sm:grid-cols-3"
            variants={container}
          >
            <SignalCard icon={Terminal} label="Stack" value="MERN / React" />
            <SignalCard icon={ShieldCheck} label="Experience" value="4+ Years" />
            <SignalCard icon={MapPin} label="Base" value={location || "India"} />
          </motion.div>

          <motion.div className="mt-10 flex flex-wrap gap-4" variants={item}>
            <button
              type="button"
              onClick={() => scrollToSection("Portfolio")}
              className="label-mono text-label-mono inline-flex items-center gap-2 bg-[#f1f1f1] px-6 py-3 font-bold uppercase text-[#131313] transition-transform active:translate-x-1 active:translate-y-1"
            >
              View Archive
              <FileText className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("ContactMe")}
              className="label-mono text-label-mono inline-flex items-center gap-2 border-2 border-[#f1f1f1] px-6 py-3 font-bold uppercase transition-colors hover:bg-[#f1f1f1] hover:text-[#131313]"
            >
              Contact Signal
              <ArrowDown className="h-4 w-4" />
            </button>
          </motion.div>
        </motion.div>

        <motion.div className="relative" variants={item}>
          <div className="absolute inset-0 translate-x-4 translate-y-4 border-2 border-[#f1f1f1]" />
          <div className="relative border-2 border-[#f1f1f1] bg-[#0d0d0d] p-4">
            {profileImage && (
              <img
                src={profileImage}
                alt={profileName}
                className="aspect-[4/5] w-full object-cover noir-image"
              />
            )}
            <div className="label-mono text-label-mono mt-4 flex items-center justify-between border-t border-[#f1f1f1] pt-4 text-[#d0d0d0]">
              <span>NILESH_KUMAR.JPG</span>
              <span>VERIFIED</span>
            </div>
          </div>

          <div className="absolute bottom-8 right-0 flex border border-[#f1f1f1] bg-[#131313]">
            {[
              { link: facebook, icon: FaFacebookF, label: "Facebook" },
              { link: linkedin, icon: FaLinkedinIn, label: "LinkedIn" },
              { link: phone, icon: FaPhoneAlt, label: "Phone", call: true },
              { link: whatsapp, icon: BsWhatsapp, label: "WhatsApp" },
            ].map(({ link, icon: Icon, label, call }) =>
              link ? (
                call ? (
                  <button
                    key={label}
                    type="button"
                    onClick={handleCall}
                    className="border-r border-[#f1f1f1] p-3 last:border-r-0 hover:bg-[#f1f1f1] hover:text-[#131313]"
                    aria-label={label}
                  >
                    <Icon />
                  </button>
                ) : (
                  <Link
                    key={label}
                    to={link}
                    target="_blank"
                    className="border-r border-[#f1f1f1] p-3 last:border-r-0 hover:bg-[#f1f1f1] hover:text-[#131313]"
                    aria-label={label}
                  >
                    <Icon />
                  </Link>
                )
              ) : null
            )}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default DevInfo;

const SignalCard = ({ icon: Icon, label, value }) => (
  <motion.div
    className="border border-[#f1f1f1] bg-[#171717] p-4"
    variants={{
      hidden: { opacity: 0, y: 18 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
    }}
  >
    <div className="mb-5 flex items-center justify-between">
      <Icon className="h-5 w-5" />
      <span className="label-mono text-label-mono text-[#a0a0a0]">{label}</span>
    </div>
    <p className="label-mono text-label-mono text-[#f1f1f1]">{value}</p>
  </motion.div>
);
