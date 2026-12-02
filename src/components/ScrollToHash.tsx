import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { getLenis } from "@/lib/lenis";

const getScrollTarget = (element: HTMLElement) => {
  let top = 0;
  let node: HTMLElement | null = element;

  while (node) {
    top += node.offsetTop;
    node = node.offsetParent instanceof HTMLElement ? node.offsetParent : null;
  }

  const scrollMargin = Number.parseFloat(
    window.getComputedStyle(element).scrollMarginTop,
  );

  return Math.max(0, top - (Number.isFinite(scrollMargin) ? scrollMargin : 0));
};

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

        const lenis = getLenis();
        if (lenis) {
          lenis.scrollTo(getScrollTarget(target), { duration: 1.05 });
        } else {
          target.scrollIntoView({ block: "start" });
        }

        if (!target.hasAttribute("tabindex")) {
          target.setAttribute("tabindex", "-1");
        }
        target.focus({ preventScroll: true });
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    if (isRouteChange) {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
  }, [pathname, hash]);

  return null;
};

export default ScrollToHash;
