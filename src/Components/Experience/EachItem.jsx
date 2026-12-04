import { m as Motion } from "framer-motion";
import { Link } from "react-router-dom";

export const EachItem = ({
  title,
  institution,
  duration,
  description,
  highlights,
  linkedProjects,
  image,
}) => {
  return (
    <div className="flex justify-between flex-col md:flex-row relative gap-6">
      {/* Timeline Line */}
      <div className="absolute left-0 top-0 bottom-0 border-l-2 border-accent/40" />

      {/* Timeline Dot */}
      <div className="absolute -left-[0.45rem] mt-2 bg-accent w-3.5 h-3.5 rounded-full border border-bg shadow-xs" />

      {/* Text Content */}
      <div className="flex flex-col ml-5 sm:ml-8 flex-1">
        <h3 className="text-xl font-bold text-text-primary">{title}</h3>
        <p className="text-text-secondary font-semibold text-sm mt-0.5">{institution}</p>

        <div className="pl-1 sm:pl-2 mt-2">
          {duration && (
            <p className="text-text-secondary text-xs mb-3 font-mono">{duration}</p>
          )}

          {description && (
            <p className="text-text-secondary leading-relaxed text-left text-sm mb-3">
              {description}
            </p>
          )}

          {highlights && highlights.length > 0 && (
            <ul className="space-y-1.5 text-sm text-text-secondary mb-3">
              {highlights.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-accent font-bold">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}

          {linkedProjects && linkedProjects.length > 0 && (
            <p className="text-xs text-text-secondary pt-1">
              <span className="font-semibold text-text-primary mr-1.5">Key Projects:</span>
              {linkedProjects.map((proj, idx) => (
                <span key={proj.id}>
                  <Link
                    to={`/project/${proj.id}`}
                    className="text-accent hover:underline font-medium"
                  >
                    {proj.label}
                  </Link>
                  {idx < linkedProjects.length - 1 && " · "}
                </span>
              ))}
            </p>
          )}
        </div>
      </div>

      {/* Right Image */}
      {image && (
        <Motion.div
          className="shrink-0 w-full pl-5 sm:pl-8 md:w-auto mt-2 md:mt-0 md:ml-4 md:pl-0"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
        >
          <img
            src={image}
            alt={title}
            loading="lazy"
            decoding="async"
            className="w-full h-auto max-h-72 md:h-40 md:max-w-56 lg:max-w-72 md:w-auto object-cover rounded-2xl border border-border-custom shadow-xs"
          />
        </Motion.div>
      )}
    </div>
  );
};
