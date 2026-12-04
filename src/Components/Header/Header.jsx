import { useState } from "react";
import { LuMenu, LuX, LuSun, LuMoon, LuCommand } from "react-icons/lu";
import { AnimatePresence, m as Motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import Logo from "./../../assets/images/nkLogo.webp";
import { scrollToSection } from "../../utils";

function Header({ theme, toggleTheme, onOpenCommandPalette }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const links = [
    { id: "About", label: "About" },
    { id: "Experience", label: "Experience" },
    { id: "Certificates", label: "Certificates" },
    { id: "Portfolio", label: "Projects" },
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

  return (
    <div className="fixed top-0 right-0 left-0 z-50 flex flex-col items-center">
      <header className="bg-card-bg/85 backdrop-blur-md border border-border-custom shadow-xs z-50 w-[95%] max-w-7xl mt-3 sm:mt-4 px-4 lg:px-6 py-2 rounded-full flex justify-between items-center transition-all duration-300">
        {/* Logo */}
        <button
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
        >
          <img
            src={Logo}
            alt="Nilesh Kumar logo"
            className="w-11 sm:w-12 h-8 sm:h-9 object-contain"
          />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:block" aria-label="Primary Navigation">
          <ul className="flex space-x-3.5 lg:space-x-6 items-center">
            {links.map((link) => {
              const isActive = link.path && location.pathname === link.path;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    className={`cursor-pointer transition-colors duration-200 font-medium text-xs lg:text-sm whitespace-nowrap ${
                      isActive ? "text-accent" : "text-text-primary hover:text-accent"
                    }`}
                    onClick={() => handleLinkClick(link)}
                  >
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Command Palette Trigger */}
          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open quick command palette"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-bg/70 hover:bg-bg border border-border-custom/80 hover:border-accent/50 text-text-secondary hover:text-text-primary text-xs font-mono transition-colors cursor-pointer"
            >
              <LuCommand className="w-3.5 h-3.5 text-accent" />
              <span className="hidden sm:inline">K</span>
            </button>
          )}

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
      </header>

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
              transition={{ duration: 0.2, ease: "easeInOut" }}
            >
              <ul className="flex flex-col space-y-3">
                {links.map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      className="w-full text-left cursor-pointer text-text-primary hover:text-accent font-medium text-base py-2 border-b border-border-custom/30"
                      onClick={() => handleLinkClick(link)}
                    >
                      {link.label}
                    </button>
                  </li>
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
