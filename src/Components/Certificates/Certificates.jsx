// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { BadgeCheck, ExternalLink, TerminalSquare } from "lucide-react";
import userProfile from "../../constant/constant.jsx";
import { handleNavigate } from "../../utils";

const Certificates = () => {
  const { certificates } = userProfile;

  if (!certificates || certificates.length === 0) return null;

  const cards = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.16 } },
  };

  const card = {
    hidden: { opacity: 0, y: 36 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      id="Certificates"
      className="bg-[#f3f3f3] text-[#111] px-4 py-14 sm:px-6 lg:px-10 lg:py-20 xl:px-16"
      initial="visible"
      whileInView="visible"
      viewport={{ once: true, amount: 0.01 }}
      variants={cards}
    >
      <motion.div
        className="mb-16 border-l-4 border-[#111] pl-6"
        variants={card}
      >
        <p className="label-mono text-label-mono text-[#656565] mb-3">
          Classified Information // Level 04
        </p>
        <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg uppercase leading-none">
          Technical <span className="italic text-[#666]">Validation</span>.
        </h2>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        variants={cards}
      >
        {certificates.map((cert, index) => (
          <CertificateCard
            key={`${cert.title}-${index}`}
            cert={cert}
            index={index}
            variants={card}
          />
        ))}
      </motion.div>
    </motion.section>
  );
};

export default Certificates;

const CertificateCard = ({ cert, index, variants }) => {
  const featured = index === 0;
  const wide = index === 2;
  const cardNumber = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      className={`${featured ? "lg:col-span-7" : wide ? "lg:col-span-7" : "lg:col-span-5"} group`}
      variants={variants}
      whileHover={{ x: featured ? 2 : -2, y: featured ? 2 : -2 }}
    >
      <div
        className={`flex h-full flex-col border-2 border-[#111] bg-white p-4 ${
          featured || wide ? "shadow-[8px_8px_0_#111]" : "shadow-[4px_4px_0_#111]"
        }`}
      >
        <div className="mb-4 flex items-start justify-between gap-3 border-b border-[#111] pb-3">
          <span
            className={`label-mono text-label-mono px-2 py-1 ${
              featured ? "bg-[#111] text-white" : "border border-[#111]"
            }`}
          >
            {cardNumber} // {getCategory(cert)}
          </span>
          {featured ? (
            <BadgeCheck className="h-5 w-5 shrink-0" />
          ) : (
            <TerminalSquare className="h-5 w-5 shrink-0" />
          )}
        </div>

        <button
          type="button"
          onClick={() => handleNavigate(cert.image)}
          className="mb-5 block w-full cursor-zoom-in border border-[#111] bg-[#ededed] p-3 text-left"
          aria-label={`Open ${cert.title} certificate`}
        >
          <span className="flex aspect-[1.41] w-full items-center justify-center overflow-hidden bg-white">
            <img
              src={cert.image}
              alt={cert.title}
              className="h-full w-full object-contain noir-image transition-transform duration-500 group-hover:scale-[1.015]"
            />
          </span>
        </button>

        <div className="flex grow flex-col">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <p className="label-mono text-label-mono text-[#656565]">
              Issuer: {cert.institution}
            </p>
            <p className="label-mono text-label-mono bg-[#111] px-2 py-1 text-white">
              {cert.duration}
            </p>
          </div>

          <h3 className="font-headline-md text-headline-md mb-3 uppercase leading-tight">
            {formatTitle(cert.title)}
          </h3>
          <p className="mb-5 grow text-[#555] leading-relaxed">
            {cert.description}
          </p>

          <button
            type="button"
            onClick={() => handleNavigate(cert.image)}
            className="label-mono text-label-mono mt-auto inline-flex items-center justify-center gap-2 border border-[#111] px-4 py-2 uppercase transition-colors hover:bg-[#111] hover:text-white"
          >
            View Certificate
            <ExternalLink className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
};

const getCategory = (cert) => {
  const title = cert.title.toLowerCase();

  if (title.includes("award")) return "Commendation";
  if (title.includes("web development")) return "Mastery";
  if (title.includes("node")) return "Server Side Architecture";
  if (title.includes("responsive")) return "Codebase Integrity";

  return "Validation";
};

const formatTitle = (title) =>
  title
    .replace("Certificate of Appreciation – ", "")
    .replace("Certificate of Completion – ", "");
