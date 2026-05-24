import userProfile from "./constant/constant.jsx";

const { location, phone, email } = userProfile?.profileLinks || {};

export const routeSections = [
  { path: "/", id: "Home", label: "Home" },
  { path: "/about", id: "About", label: "About" },
  { path: "/experience", id: "Experience", label: "Experience" },
  { path: "/certificates", id: "Certificates", label: "Certificates" },
  { path: "/portfolio", id: "Portfolio", label: "Portfolio" },
  { path: "/blogs", id: "Blogs", label: "Blogs" },
  { path: "/contact", id: "ContactMe", label: "Contact" },
];

export const sectionRoutes = routeSections;

export const scrollToSection = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export const handleCall = () => {
  window.location.href = `tel:${phone}`;
};

export const handleOpenMail = () => {
  window.location.href = `mailto:${email}`;
};

export const handleOpenMaps = () => {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    location
  )}`;
  window.open(mapsUrl, "_blank");
};

export const handleNavigate = (link) => {
  if (link) {
    window.open(link, "_blank", "rel=noopener noreferrer");
  }
};
