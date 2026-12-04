import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  LuSearch,
  LuX,
  LuCornerDownLeft,
  LuCompass,
  LuBookOpen,
  LuFileText,
  LuSun,
  LuMoon,
  LuCopy,
  LuCheck,
  LuExternalLink,
  LuLayers,
} from "react-icons/lu";
import userProfile from "../../constant/constant.jsx";
import { scrollToSection } from "../../utils";

export default function CommandPalette({ isOpen, onClose, theme, toggleTheme }) {
  const navigate = useNavigate();
  const location = useLocation();
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [projects, setProjects] = useState([]);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { email, github, linkedin } = userProfile?.profileLinks || {};

  // Load projects catalog lazily only when palette is opened
  useEffect(() => {
    if (!isOpen || projects.length > 0) return;
    let active = true;
    import("../../constant/projectsData.js").then((mod) => {
      if (active && Array.isArray(mod.portfolioItems)) {
        setProjects(mod.portfolioItems);
      }
    });
    return () => {
      active = false;
    };
  }, [isOpen, projects.length]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setActiveIndex(0);
      const frame = requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [isOpen]);

  const navigateSection = useCallback(
    (sectionId) => {
      onClose();
      if (location.pathname !== "/") {
        navigate("/", { state: { scrollTo: sectionId } });
      } else {
        scrollToSection(sectionId);
      }
    },
    [location.pathname, navigate, onClose]
  );

  const navigateRoute = useCallback(
    (path) => {
      onClose();
      navigate(path);
    },
    [navigate, onClose]
  );

  const handleCopyEmail = useCallback(async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      setTimeout(() => {
        setCopiedEmail(false);
        onClose();
      }, 700);
    } catch {
      onClose();
    }
  }, [email, onClose]);

  const commands = useMemo(() => {
    const baseCommands = [
      {
        id: "nav-projects",
        group: "Pages",
        label: "All Projects & Case Studies",
        hint: "/projects",
        icon: <LuLayers className="w-4 h-4" />,
        action: () => navigateRoute("/projects"),
      },
      {
        id: "nav-blogs",
        group: "Pages",
        label: "Engineering Articles",
        hint: "/blogs",
        icon: <LuBookOpen className="w-4 h-4" />,
        action: () => navigateRoute("/blogs"),
      },
      {
        id: "nav-resume",
        group: "Pages",
        label: "Resume & PDF Viewer",
        hint: "/resume",
        icon: <LuFileText className="w-4 h-4" />,
        action: () => navigateRoute("/resume"),
      },
      {
        id: "sec-about",
        group: "Sections",
        label: "About & Engineering Stack",
        hint: "#About",
        icon: <LuCompass className="w-4 h-4" />,
        action: () => navigateSection("About"),
      },
      {
        id: "sec-exp",
        group: "Sections",
        label: "Experience & Education",
        hint: "#Experience",
        icon: <LuCompass className="w-4 h-4" />,
        action: () => navigateSection("Experience"),
      },
      {
        id: "sec-portfolio",
        group: "Sections",
        label: "Featured Case Studies",
        hint: "#Portfolio",
        icon: <LuCompass className="w-4 h-4" />,
        action: () => navigateSection("Portfolio"),
      },
      {
        id: "sec-contact",
        group: "Sections",
        label: "Contact Form",
        hint: "#ContactMe",
        icon: <LuCompass className="w-4 h-4" />,
        action: () => navigateSection("ContactMe"),
      },
      {
        id: "act-theme",
        group: "Actions",
        label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Theme`,
        hint: "Theme",
        icon: theme === "dark" ? <LuSun className="w-4 h-4" /> : <LuMoon className="w-4 h-4" />,
        action: () => {
          toggleTheme();
          onClose();
        },
      },
      email && {
        id: "act-copy-email",
        group: "Actions",
        label: copiedEmail ? "Copied email to clipboard!" : `Copy Email (${email})`,
        hint: "Clipboard",
        icon: copiedEmail ? (
          <LuCheck className="w-4 h-4 text-emerald-500" />
        ) : (
          <LuCopy className="w-4 h-4" />
        ),
        action: handleCopyEmail,
      },
      github && {
        id: "ext-github",
        group: "Links",
        label: "Open GitHub Profile",
        hint: "github.com",
        icon: <LuExternalLink className="w-4 h-4" />,
        action: () => {
          window.open(github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      linkedin && {
        id: "ext-linkedin",
        group: "Links",
        label: "Open LinkedIn Profile",
        hint: "linkedin.com",
        icon: <LuExternalLink className="w-4 h-4" />,
        action: () => {
          window.open(linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ].filter(Boolean);

    const projectCommands = projects.map((item) => {
      const techList = item.projectData?.tech?.slice(0, 4).join(", ") || "";
      return {
        id: `proj-${item.id}`,
        group: "Case Studies",
        label: item.title || item.projectData?.name,
        hint: item.category || "Project",
        keywords: `${item.aliasName || ""} ${techList}`,
        icon: <LuBookOpen className="w-4 h-4 text-accent" />,
        action: () => navigateRoute(`/project/${item.id}`),
      };
    });

    const all = [...baseCommands, ...projectCommands];
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return all;

    return all.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(trimmed) ||
        cmd.group.toLowerCase().includes(trimmed) ||
        (cmd.hint && cmd.hint.toLowerCase().includes(trimmed)) ||
        (cmd.keywords && cmd.keywords.toLowerCase().includes(trimmed))
    );
  }, [
    projects,
    query,
    theme,
    copiedEmail,
    email,
    github,
    linkedin,
    navigateRoute,
    navigateSection,
    handleCopyEmail,
    toggleTheme,
    onClose,
  ]);

  const clampedIndex = commands.length > 0 ? Math.min(activeIndex, commands.length - 1) : 0;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (commands.length > 0) {
          setActiveIndex((prev) => (prev + 1) % commands.length);
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (commands.length > 0) {
          setActiveIndex((prev) => (prev - 1 + commands.length) % commands.length);
        }
      } else if (e.key === "Enter" && commands[clampedIndex]) {
        e.preventDefault();
        commands[clampedIndex].action();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, commands, clampedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-start justify-center pt-[12vh] px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick Command Palette"
    >
      <div
        className="w-full max-w-xl bg-card-bg border border-border-custom rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border-custom">
          <LuSearch className="w-4 h-4 text-text-secondary shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to a project, page, or action..."
            className="w-full bg-transparent text-sm text-text-primary placeholder-text-secondary/60 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 text-text-secondary hover:text-text-primary rounded-md cursor-pointer"
          >
            <LuX className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {commands.length === 0 ? (
            <div className="py-10 text-center text-xs text-text-secondary">
              No matching command or project for &ldquo;{query}&rdquo;
            </div>
          ) : (
            commands.map((cmd, idx) => {
              const isSelected = idx === clampedIndex;
              return (
                <button
                  type="button"
                  key={cmd.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={cmd.action}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-sm transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-accent/15 text-text-primary"
                      : "text-text-secondary hover:bg-bg/60 hover:text-text-primary"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-text-secondary shrink-0">{cmd.icon}</span>
                    <div className="min-w-0">
                      <div className="font-medium truncate text-text-primary">{cmd.label}</div>
                      <div className="text-[11px] text-text-secondary/80">{cmd.group}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {cmd.hint && (
                      <span className="text-[11px] font-mono text-text-secondary/80 hidden sm:inline">
                        {cmd.hint}
                      </span>
                    )}
                    {isSelected && <LuCornerDownLeft className="w-3.5 h-3.5 text-accent" />}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2.5 border-t border-border-custom bg-bg/50 flex items-center justify-between text-[11px] text-text-secondary">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>Esc Close</span>
          </div>
          <span className="font-mono">⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
