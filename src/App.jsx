import "./App.css";
import Header from "./Components/Header/Header";
import Sidebar from "./SharedComponent/Sidebar/Sidebar";
import Resume from "./Pages/Resume/Resume";
import MainPage from "./Pages/MainPage/MainPage";
import ScrollToTop from "./SharedComponent/ScrollToTop";
import { sectionRoutes } from "./utils";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="min-h-screen bg-background text-inverse-on-surface">
      <div className="grain-overlay" aria-hidden="true" />
      <ScrollToTop />
      <Header />
      <Sidebar />
      <Routes>
        {sectionRoutes.map(({ path }) => (
          <Route key={path} path={path} element={<MainPage />} />
        ))}
        <Route path="/resume" element={<Resume />} />
      </Routes>
    </div>
  );
}

export default App;
