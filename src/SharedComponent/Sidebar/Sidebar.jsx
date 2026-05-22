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
      {/* Menu Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-40 p-2 text-primary hover:text-gray-300 transition-colors"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-30"
            />

            {/* Sidebar Panel */}
            <motion.div
              variants={sidebarVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed left-0 top-0 h-screen w-64 bg-neutral-900 border-r border-primary z-40 overflow-y-auto p-6"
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
              <nav className="space-y-4">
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
                      className={`block px-4 py-2 text-label-mono uppercase transition-all duration-300 ${
                        isActive(page.path)
                          ? "bg-primary text-black border border-primary font-bold"
                          : "border border-transparent text-primary hover:border-primary hover:text-gray-300"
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
