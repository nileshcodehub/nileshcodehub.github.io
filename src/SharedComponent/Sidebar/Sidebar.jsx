import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../../assets/images/nkLogo.webp";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const pages = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/experience", label: "Experience" },
    { path: "/certificates", label: "Certificates" },
    { path: "/portfolio", label: "Portfolio" },
    { path: "/blogs", label: "Blogs" },
    { path: "/contact", label: "Contact" },
    { path: "/resume", label: "Resume" },
  ];

  const isActive = (path) => location.pathname === path;

  const sidebarVariants = {
    hidden: { x: -300, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 300, damping: 30 },
    },
    exit: { x: -300, opacity: 0, transition: { duration: 0.2 } },
  };

  const linkVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1, duration: 0.3 },
    }),
  };

  return (
    <>
      {/* Desktop Sidebar - Always visible on md and up */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.5 }}
        className="hidden md:block fixed left-0 top-0 h-screen w-64 bg-neutral-900 border-r border-primary z-50 overflow-y-auto"
      >
        <div className="p-6">
          {/* Logo */}
          <div className="mb-8">
            <img src={Logo} alt="logo" className="w-12 h-8" />
          </div>

          {/* Navigation Links */}
          <nav className="space-y-2">
            {pages.map((page, index) => (
              <motion.div
                key={page.path}
                custom={index}
                variants={linkVariants}
                initial="hidden"
                animate="visible"
              >
                <Link
                  to={page.path}
                  className={`block px-4 py-2 text-label-mono uppercase text-sm transition-all duration-300 ${
                    isActive(page.path)
                      ? "bg-primary text-black border border-primary font-bold"
                      : "border border-transparent text-primary hover:border-primary hover:text-gray-200"
                  }`}
                >
                  {page.label}
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-6 left-6 right-6 text-xs text-gray-400 border-t border-gray-700 pt-4"
          >
            <p className="label-mono">© 2026</p>
            <p className="label-mono">Nilesh Kumar</p>
          </motion.div>
        </div>
      </motion.div>

      {/* Mobile Menu Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed md:hidden top-6 left-6 z-50 p-2 text-primary hover:text-gray-300 transition-colors bg-neutral-900 border border-primary rounded"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed md:hidden inset-0 bg-black/60 z-30"
            />

            {/* Mobile Sidebar Panel */}
            <motion.div
              variants={sidebarVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed md:hidden left-0 top-0 h-screen w-64 bg-neutral-900 border-r border-primary z-40 overflow-y-auto p-6 pt-20"
            >
              {/* Logo */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1 }}
                className="mb-8"
              >
                <img src={Logo} alt="logo" className="w-12 h-8" />
              </motion.div>

              {/* Navigation Links */}
              <nav className="space-y-2">
                {pages.map((page, index) => (
                  <motion.div
                    key={page.path}
                    custom={index}
                    variants={linkVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <Link
                      to={page.path}
                      onClick={() => setIsOpen(false)}
                      className={`block px-4 py-2 text-label-mono uppercase text-sm transition-all duration-300 ${
                        isActive(page.path)
                          ? "bg-primary text-black border border-primary font-bold"
                          : "border border-transparent text-primary hover:border-primary hover:text-gray-200"
                      }`}
                    >
                      {page.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Footer */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-6 left-6 right-6 text-xs text-gray-400 border-t border-gray-700 pt-4"
              >
                <p className="label-mono">© 2026</p>
                <p className="label-mono">Nilesh Kumar</p>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Sidebar;
