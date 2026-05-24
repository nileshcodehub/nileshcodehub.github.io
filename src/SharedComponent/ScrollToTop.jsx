import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { sectionRoutes } from "../utils";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (sectionRoutes.some((route) => route.path === pathname)) return;

    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
