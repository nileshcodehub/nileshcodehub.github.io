import { motion as Motion } from "framer-motion";

const lineVariants = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 0.8, ease: "easeInOut" } },
};

const dotVariants = {
  hidden: { scale: 0 },
  visible: {
    scale: 1,
    transition: { type: "spring", stiffness: 500, damping: 20 },
  },
  pulse: {
    scale: [1, 1.2, 1],
    boxShadow: [
      "0 0 0px rgba(251, 191, 36, 0.7)",
      "0 0 12px rgba(251, 191, 36, 0.9)",
      "0 0 0px rgba(251, 191, 36, 0.7)",
    ],
    transition: { repeat: Infinity, duration: 2 },
  },
};

const textVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
};

const descriptionVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", delay: 0.2 },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.9, rotate: -5, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut", delay: 0.4 },
  },
  hover: { scale: 1.05, rotate: 1 },
};

export const EachItem = ({
  title,
  institution,
  duration,
  description,
  image,
}) => {
  return (
    <div className="flex justify-between flex-col md:flex-row relative">
      {/* Timeline Line */}
      <Motion.div
        className="absolute left-0 top-0 bottom-0 border-l-2 border-accent/40"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={lineVariants}
      />

      {/* Timeline Dot */}
      <Motion.div
        className="absolute -left-[0.45rem] mt-2 bg-accent w-3.5 h-3.5 rounded-full border border-bg shadow-xs"
        initial="hidden"
        whileInView={["visible", "pulse"]}
        viewport={{ once: true }}
        variants={dotVariants}
      />

      {/* Text Content */}
      <div className="flex flex-col ml-5 sm:ml-8 flex-1">
        <Motion.h3
          className="text-xl font-bold text-text-primary"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={textVariants}
        >
          {title}
        </Motion.h3>
        <Motion.p
          className="text-text-secondary font-semibold text-sm mt-0.5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={textVariants}
          transition={{ delay: 0.2 }}
        >
          {institution}
        </Motion.p>

        <div className="pl-2 mt-2">
          {duration && (
            <Motion.p
              className="text-text-secondary text-xs mb-3 font-mono"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={textVariants}
              transition={{ delay: 0.3 }}
            >
              {duration}
            </Motion.p>
          )}

          {description && (
            <Motion.p
              className="text-text-secondary leading-relaxed text-left text-sm"
              variants={descriptionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {description}
            </Motion.p>
          )}
        </div>
      </div>

      {/* Right Image */}
      {image && (
        <Motion.div
          className="shrink-0 w-full pl-5 sm:pl-8 md:w-auto mt-4 md:mt-0 md:ml-4 md:pl-0"
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          whileHover="hover"
          viewport={{ once: true }}
        >
          <img
            src={image}
            alt={title}
            className="w-full h-auto max-h-72 md:h-40 md:w-auto object-cover rounded-2xl border border-border-custom shadow-xs"
          />
        </Motion.div>
      )}
    </div>
  );
};
