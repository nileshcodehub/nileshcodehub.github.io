import React, { useState, useEffect, Suspense, lazy } from "react";
import "./App.css";
import Header from "./Components/Header/Header";
import MainPage from "./Pages/MainPage/MainPage";
import ScrollToTop from "./SharedComponent/ScrollToTop";
import { Routes, Route } from "react-router-dom";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

const ProjectsPage = lazy(() => import("./Pages/Projects/ProjectsPage"));
const ProjectDetailPage = lazy(() => import("./Pages/Projects/ProjectDetailPage"));
const Blogs = lazy(() => import("./Pages/Blogs"));
const Resume = lazy(() => import("./Pages/Resume/Resume"));

function PageLoader() {
  return (
    <div className="min-h-screen bg-bg text-text-secondary flex items-center justify-center pt-20">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin" />
        <span className="text-xs font-medium tracking-wide">Loading...</span>
      </div>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "light") {
      root.classList.add("light");
      root.classList.remove("dark");
    } else {
      root.classList.add("dark");
      root.classList.remove("light");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <div className="bg-bg text-text-primary min-h-screen transition-colors duration-300">
          <ScrollToTop />
          <Header theme={theme} toggleTheme={toggleTheme} />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<MainPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/project/:projectId" element={<ProjectDetailPage />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/resume" element={<Resume />} />
            </Routes>
          </Suspense>
        </div>
      </LazyMotion>
    </MotionConfig>
  );
}

export default App;
