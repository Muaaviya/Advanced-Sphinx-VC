import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const ScrollToHash = () => {
  const { pathname, hash } = useLocation();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    const isRouteChange =
      previousPath.current !== null && previousPath.current !== pathname;
    previousPath.current = pathname;

    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const frame = window.requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (!target) return;

        target.scrollIntoView({ block: "start" });

        if (!target.hasAttribute("tabindex")) {
          target.setAttribute("tabindex", "-1");
        }
        target.focus({ preventScroll: true });
      });
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo(0, 0);

    if (isRouteChange) {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
  }, [pathname, hash]);

  return null;
};

export default ScrollToHash;
