import React, { useState, useEffect } from "react";
import "./App.css";
import Header from "./Components/Header/Header";
import Blogs from "./Pages/Blogs";
import MainPage from "./Pages/MainPage/MainPage";
import Resume from "./Pages/Resume/Resume";
import ProjectsPage from "./Pages/Projects/ProjectsPage";
import ProjectDetailPage from "./Pages/Projects/ProjectDetailPage";
import ScrollToTop from "./SharedComponent/ScrollToTop";
import { Routes, Route } from "react-router-dom";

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
    <div className="bg-bg text-text-primary min-h-screen transition-colors duration-300">
      <ScrollToTop />
      <Header theme={theme} toggleTheme={toggleTheme} />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/project/:projectId" element={<ProjectDetailPage />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/resume" element={<Resume />} />
      </Routes>
    </div>
  );
}

export default App;
