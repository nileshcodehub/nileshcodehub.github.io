import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { routeSections, sectionRoutes } from "../utils";

const ScrollRouteSync = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isProgrammaticScroll = useRef(false);
  const currentPath = useRef(location.pathname);

  useEffect(() => {
    currentPath.current = location.pathname;
  }, [location.pathname]);

  useEffect(() => {
    const route = sectionRoutes.find((item) => item.path === location.pathname);

    if (!route) return;

    const section = document.getElementById(route.id);
    if (!section) return;

    isProgrammaticScroll.current = true;
    section.scrollIntoView({ behavior: "smooth", block: "start" });

    const timer = window.setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 800);

    return () => window.clearTimeout(timer);
  }, [location.pathname]);

  useEffect(() => {
    const sections = routeSections
      .map((route) => ({
        ...route,
        element: document.getElementById(route.id),
      }))
      .filter((route) => route.element);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScroll.current) return;

        const visibleEntries = entries.filter((entry) => entry.isIntersecting);
        if (visibleEntries.length === 0) return;

        const bestEntry = visibleEntries.sort(
          (a, b) => b.intersectionRatio - a.intersectionRatio
        )[0];

        const activeRoute = sections.find((route) => route.element === bestEntry.target);
        if (!activeRoute) return;

        if (activeRoute.path !== currentPath.current) {
          navigate(activeRoute.path, { replace: true });
        }
      },
      {
        root: null,
        rootMargin: "0px 0px -50% 0px",
        threshold: [0.5],
      }
    );

    sections.forEach((route) => observer.observe(route.element));

    return () => observer.disconnect();
  }, [navigate]);

  return null;
};

export default ScrollRouteSync;
