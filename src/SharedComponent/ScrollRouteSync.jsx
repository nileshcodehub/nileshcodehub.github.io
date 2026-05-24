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

    const ratios = new Map(sections.map((route) => [route.id, 0]));

    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScroll.current) return;

        entries.forEach((entry) => {
          const route = sections.find((item) => item.element === entry.target);
          if (route) {
            ratios.set(route.id, entry.isIntersecting ? entry.intersectionRatio : 0);
          }
        });

        const visible = [...ratios.entries()].sort((a, b) => b[1] - a[1])[0];

        if (!visible || visible[1] === 0) return;

        const activeRoute = sections.find((route) => route.id === visible[0]);

        if (activeRoute && activeRoute.path !== currentPath.current) {
          navigate(activeRoute.path, { replace: true });
        }
      },
      {
        root: null,
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.15, 0.35, 0.55],
      }
    );

    sections.forEach((route) => observer.observe(route.element));

    return () => observer.disconnect();
  }, [navigate]);

  return null;
};

export default ScrollRouteSync;
