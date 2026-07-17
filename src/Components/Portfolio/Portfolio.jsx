import { motion as Motion } from "framer-motion";
import userProfile from "../../constant/constant.jsx";
import Heading from "../../SharedComponent/Heading/Heading";
import { handleNavigate } from "../../utils";

const PortfolioGrid = () => {
  const { portfolioItems } = userProfile;

  if (!portfolioItems || portfolioItems.length === 0) return <></>;

  return (
    <Motion.div
      id="Portfolio"
      className="text-text-primary min-h-screen p-8 bg-bg"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <Heading text="Portfolio" borderHeight={"h-9"} />

      <div className="flex flex-col gap-12">
        {portfolioItems.map((item, index) => (
          <Motion.div
            key={index}
            className="bg-card-bg/60 border border-border-custom rounded-3xl p-6 shadow-xs hover:shadow-md transition-all duration-300"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            {index % 2 === 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                <ProjectImageDetail item={item} />
                <ProjectDetail item={item.projectData} index={index} />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                <ProjectDetail item={item.projectData} index={index} />
                <ProjectImageDetail item={item} />
              </div>
            )}
          </Motion.div>
        ))}
      </div>
    </Motion.div>
  );
};

export default PortfolioGrid;

/* ================= DETAIL COMPONENT ================= */
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const ProjectDetail = ({ item, index }) => {
  if (!item) return null;
  const even = index % 2 === 0;

  return (
    <Motion.div
      className={`w-full lg:col-span-3 ${even ? "text-left" : "text-right"}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
    >
      <Motion.h3
        className="text-2xl font-bold text-accent mb-2"
        variants={itemVariants}
      >
        {item?.name}
      </Motion.h3>

      {item?.role && (
        <Motion.p
          className="text-sm italic text-text-secondary mb-1"
          variants={itemVariants}
        >
          Role: <span className="text-accent font-semibold">{item.role}</span>
        </Motion.p>
      )}

      {item?.duration && (
        <Motion.p
          className="text-xs text-text-secondary mb-4"
          variants={itemVariants}
        >
          📅 {item.duration}
        </Motion.p>
      )}

      <Motion.p
        className="text-text-secondary mb-4 leading-relaxed"
        variants={itemVariants}
      >
        {item?.description}
      </Motion.p>

      {/* Tech Badges */}
      <Motion.div
        className={`flex ${even ? "justify-start" : "justify-end"} flex-wrap gap-2 mb-4`}
        variants={containerVariants}
      >
        {item.tech.map((tech, i) => (
          <Motion.span
            key={i}
            className="bg-badge-bg text-badge-text font-bold text-xs px-3 py-1 rounded-full border border-border-custom/50 shadow-2xs"
            variants={itemVariants}
          >
            {tech}
          </Motion.span>
        ))}
      </Motion.div>

      {/* Responsibilities */}
      <Motion.h4
        className="text-lg font-bold text-text-primary mb-2"
        variants={itemVariants}
      >
        Responsibilities
      </Motion.h4>
      <Motion.ul
        className={`${!even ? "flex flex-col items-end" : ""} space-y-2 text-text-secondary`}
        variants={containerVariants}
      >
        {item?.responsibilities?.map((task, i) => (
          <Motion.li
            key={i}
            className="flex items-start gap-2"
            variants={itemVariants}
          >
            {even && <span className="text-accent font-extrabold">•</span>}
            <span>{task}</span>
            {!even && <span className="text-accent font-extrabold">•</span>}
          </Motion.li>
        ))}
      </Motion.ul>

      {/* Visit Button */}
      {item.link && (
        <Motion.button
          onClick={() => handleNavigate(item.link)}
          className="mt-6 bg-accent text-white px-6 py-2.5 rounded-full font-bold hover:bg-accent-hover transition-colors duration-300 shadow-xs cursor-pointer"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Visit Project
        </Motion.button>
      )}
    </Motion.div>
  );
};

/* ================= IMAGE COMPONENT ================= */
const ProjectImageDetail = ({ item }) => {
  return (
    <Motion.div
      className="relative group overflow-hidden rounded-2xl lg:col-span-2 shadow-xs border border-border-custom"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02 }}
    >
      {item.image ? (
        <img
          src={item.image}
          alt={item.alt}
          className="w-full aspect-[3/2.2] object-cover transition-transform duration-500 group-hover:scale-110"
        />
      ) : (
        <div className="w-full aspect-[3/2.2] bg-linear-to-r from-accent/20 to-accent/40"></div>
      )}

      {item.title && (
        <Motion.div
          className={`absolute inset-0 bg-card-bg/95 backdrop-blur-xs flex flex-col justify-center items-center text-center p-6 ${item.image ? "opacity-0" : "opacity-100"} group-hover:opacity-100 transition-opacity duration-500`}
          initial={{ opacity: item.image ? 0 : 1 }}
          whileHover={{ opacity: 1 }}
        >
          <Motion.h3
            className="text-xl font-bold mb-2 text-accent"
            variants={itemVariants}
          >
            {item.title}
          </Motion.h3>
          <Motion.p className="text-sm text-text-secondary mb-4" variants={itemVariants}>
            {item.description}
          </Motion.p>
          {item.action && (
            <Motion.button
              onClick={() => handleNavigate(item.link)}
              className="bg-accent text-white px-5 py-2 rounded-full font-bold hover:bg-accent-hover transition-colors duration-300 cursor-pointer"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.action}
            </Motion.button>
          )}
        </Motion.div>
      )}
    </Motion.div>
  );
};
