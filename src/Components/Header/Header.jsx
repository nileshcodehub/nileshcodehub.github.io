import { useState } from "react";
import { LuMenu, LuX, LuSun, LuMoon } from "react-icons/lu";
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
    setIsMenuOpen(false);
    if (link.path) {
      navigate(link.path);
      return;
    }

    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: link.id } });
    } else {
      scrollToSection(link.id);
    }
  };

  const linkAnimation = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="fixed top-0 right-0 left-0 z-50 flex flex-col items-center">
      <Motion.header
        className="bg-card-bg/85 backdrop-blur-md border border-border-custom shadow-xs z-50 w-[95%] max-w-7xl mt-3 sm:mt-4 px-4 sm:px-6 py-2 rounded-full flex justify-between items-center transition-all duration-300"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Logo */}
        <Motion.button
          type="button"
          onClick={() => {
            setIsMenuOpen(false);
            if (location.pathname !== "/") {
              navigate("/");
            } else {
              scrollToSection("Home");
            }
          }}
          className="cursor-pointer focus:outline-hidden"
          aria-label="Go to Home"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, ease: "backOut" }}
        >
          <img src={Logo} alt="Nilesh Kumar logo" className="w-11 sm:w-12 h-8 sm:h-9 object-contain" />
        </Motion.button>

        {/* Desktop Nav */}
        <nav className="hidden md:block" aria-label="Primary Navigation">
          <ul className="flex space-x-6 items-center">
            {links.map((link, index) => (
              <Motion.li
                key={link.id}
                initial="hidden"
                animate="visible"
                variants={linkAnimation}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <Motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  className="cursor-pointer text-text-primary hover:text-accent transition-colors duration-200 font-medium text-sm"
                  onClick={() => handleLinkClick(link)}
                >
                  {link.label}
                </Motion.button>
              </Motion.li>
            ))}
          </ul>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-bg border border-transparent hover:border-border-custom text-text-secondary hover:text-accent transition-all duration-300 cursor-pointer"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <LuSun size={18} /> : <LuMoon size={18} />}
          </button>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="md:hidden p-1.5 text-text-primary focus:outline-hidden cursor-pointer"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <LuX size={22} /> : <LuMenu size={22} />}
          </button>
        </div>
      </Motion.header>

      {/* Mobile Menu Backdrop + Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <Motion.div
              className="md:hidden fixed inset-0 bg-black/40 backdrop-blur-[2px] z-30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
            />
            <Motion.nav
              aria-label="Mobile Navigation"
              className="md:hidden fixed left-1/2 -translate-x-1/2 top-20 w-[95%] max-h-[calc(100vh-6rem)] overflow-y-auto bg-card-bg/95 backdrop-blur-md border border-border-custom rounded-2xl shadow-lg p-5 z-40"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
              <ul className="flex flex-col space-y-3">
                {links.map((link, index) => (
                  <Motion.li
                    key={link.id}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ delay: index * 0.04 }}
                  >
                    <Motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      className="w-full text-left cursor-pointer text-text-primary hover:text-accent font-medium text-base py-2 border-b border-border-custom/30"
                      onClick={() => handleLinkClick(link)}
                    >
                      {link.label}
                    </Motion.button>
                  </Motion.li>
                ))}
              </ul>
            </Motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Header;
