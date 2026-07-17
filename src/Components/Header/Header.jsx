import { useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import Logo from "./../../assets/images/nkLogo.webp";
import { scrollToSection } from "../../utils";

function Header({ theme, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const links = [
    { id: "About", label: "About" },
    { id: "Experience", label: "Experience" },
    { id: "Certificates", label: "Certificates" },
    { id: "Portfolio", label: "Portfolio" },
    { id: "Blogs", label: "Blogs", path: "/blogs" },
    { id: "ContactMe", label: "Contact" },
    { id: "Resume", label: "Resume", path: "/resume" },
  ];

  const handleLinkClick = (link) => {
    if (link.path) {
      navigate(link.path);
      setIsMenuOpen(false);
    } else {
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          scrollToSection(link.id);
        }, 100);
      } else {
        scrollToSection(link.id);
      }
      setIsMenuOpen(false);
    }
  };

  const linkAnimation = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="fixed top-0 right-0 left-0 z-50 flex flex-col items-center">
      <Motion.header
        className="bg-card-bg/85 backdrop-blur-md border border-border-custom shadow-xs z-50 w-[95%] max-w-7xl mt-4 px-6 py-2 rounded-full flex justify-between items-center transition-all duration-300"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Logo */}
        <Motion.div
          onClick={() => {
            if (location.pathname !== "/") {
              navigate("/");
            } else {
              scrollToSection("Home");
            }
          }}
          className="cursor-pointer"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, ease: "backOut" }}
        >
          <img src={Logo} alt="logo" className="w-12 h-9 object-contain" />
        </Motion.div>

        {/* Desktop Nav */}
        <nav className="hidden md:block">
          <ul className="flex space-x-6 items-center">
            {links.map((link, index) => (
              <Motion.li
                key={link.id}
                initial="hidden"
                animate="visible"
                variants={linkAnimation}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <Motion.div
                  whileHover={{
                    scale: 1.05,
                  }}
                  className="cursor-pointer text-text-primary hover:text-accent transition-colors duration-200 font-medium text-sm"
                  onClick={() => handleLinkClick(link)}
                >
                  {link.label}
                </Motion.div>
              </Motion.li>
            ))}
          </ul>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-bg border border-transparent hover:border-border-custom text-text-secondary hover:text-accent transition-all duration-300 cursor-pointer"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-text-primary focus:outline-hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <Motion.div
            className="md:hidden fixed left-1/2 -translate-x-1/2 w-[95%] mt-20 bg-card-bg/95 backdrop-blur-md border border-border-custom rounded-2xl shadow-lg p-6 z-40"
            initial={{ height: 0, opacity: 0, y: -10 }}
            animate={{ height: "auto", opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <ul className="flex flex-col space-y-4">
              {links.map((link, index) => (
                <Motion.li
                  key={link.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Motion.div
                    whileTap={{ scale: 0.98 }}
                    className="cursor-pointer text-text-primary hover:text-accent font-medium text-base py-1 border-b border-border-custom/30"
                    onClick={() => handleLinkClick(link)}
                  >
                    {link.label}
                  </Motion.div>
                </Motion.li>
              ))}
            </ul>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Header;
