import "./App.css";
import Header from "./Components/Header/Header";
import Blogs from "./Pages/Blogs";
import MainPage from "./Pages/MainPage/MainPage";
import Resume from "./Pages/Resume/Resume";
import ScrollToTop from "./SharedComponent/ScrollToTop";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="">
      {/* Grain overlay for subtle film-noir texture (Scope A) */}
      <div className="grain-overlay" aria-hidden="true" />
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/resume" element={<Resume />} />
      </Routes>
      {/* <Routes>
        <Route element={<MainPage />} path="/" />
      </Routes> */}
    </div>
  );
}

export default App;
