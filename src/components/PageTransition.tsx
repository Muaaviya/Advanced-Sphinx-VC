import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { gsap } from "gsap";

const motionAllowed = () =>
  typeof window !== "undefined" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const PageTransition = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    const overlay = overlayRef.current;
    const content = contentRef.current;
    const rule = ruleRef.current;
    if (!overlay || !content || !rule) return;

    gsap.set(overlay, { yPercent: 100, autoAlpha: 1, pointerEvents: "none" });
    gsap.set(content, { autoAlpha: 0, y: 20 });
    gsap.set(rule, { scaleX: 0, transformOrigin: "left center" });

    return () => {
      timelineRef.current?.kill();
      if (revealTimerRef.current !== null) {
        window.clearTimeout(revealTimerRef.current);
      }
      gsap.killTweensOf([overlay, content, rule]);
    };
  }, []);

  useEffect(() => {
    const overlay = overlayRef.current;
    const content = contentRef.current;
    const rule = ruleRef.current;
    if (!overlay || !content || !rule) return;

    const reveal = () => {
      const timeline = gsap.timeline({
        onComplete: () => {
          gsap.set(overlay, {
            yPercent: 100,
            autoAlpha: 1,
            pointerEvents: "none",
          });
          gsap.set(content, { autoAlpha: 0, y: 20 });
          gsap.set(rule, { scaleX: 0 });
          isTransitioningRef.current = false;
        },
      });

      timelineRef.current = timeline;

      timeline.to(content, {
        autoAlpha: 0,
        y: -14,
        duration: 0.22,
        ease: "power2.in",
      });

      timeline.to(
        overlay,
        {
          yPercent: -100,
          duration: 0.62,
          ease: "power4.inOut",
        },
        0.08,
      );
    };

    const handleClick = (event: MouseEvent) => {
      if (
        !motionAllowed() ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;
      if (anchor.dataset.noPageTransition !== undefined) return;

      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin) return;
      if (destination.pathname === window.location.pathname) return;

      event.preventDefault();

      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;

      const timeline = gsap.timeline({
        onComplete: () => {
          navigate(
            `${destination.pathname}${destination.search}${destination.hash}`,
          );

          revealTimerRef.current = window.setTimeout(reveal, 90);
        },
      });

      timelineRef.current = timeline;

      timeline.set(overlay, {
        yPercent: 100,
        autoAlpha: 1,
        pointerEvents: "auto",
      });
      timeline.set(content, { autoAlpha: 0, y: 20 });
      timeline.set(rule, { scaleX: 0, transformOrigin: "left center" });

      timeline.to(overlay, {
        yPercent: 0,
        duration: 0.52,
        ease: "power4.inOut",
      });

      timeline.to(
        content,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.36,
          ease: "power3.out",
        },
        0.14,
      );

      timeline.to(
        rule,
        {
          scaleX: 1,
          duration: 0.5,
          ease: "power3.inOut",
        },
        0.16,
      );
    };

    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
    };
  }, [navigate, pathname]);

  return (
    <div
      ref={overlayRef}
      data-page-transition
      aria-hidden="true"
      className="pointer-events-none invisible fixed inset-y-0 left-0 z-[90] w-screen overflow-hidden bg-wine-deep text-paper will-change-transform"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gold/50" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gold/30" />
      <div className="absolute inset-4 border border-gold/15 sm:inset-6" />

      <div
        ref={contentRef}
        data-page-transition-content
        className="relative flex h-full flex-col justify-between p-6 sm:p-10"
      >
        <div className="flex items-start justify-between gap-4">
          <p className="folio text-paper/55">The season book</p>
          <p className="folio text-gold">MMXXVI</p>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center border border-gold/40 bg-paper text-ink">
            <span className="font-display text-xl tracking-[0.08em]">AS</span>
          </div>

          <p className="font-display text-[clamp(2.3rem,6vw,5rem)] leading-[0.94] tracking-[-0.035em] text-paper">
            Advanced <span className="italic text-gold">Sphinx</span>
          </p>

          <div ref={ruleRef} className="my-5 h-px w-20 bg-gold/70" />

          <p className="max-w-[34ch] text-xs leading-relaxed text-paper/60">
            The next leaf is being set.
          </p>
        </div>

        <div className="flex flex-col gap-2 border-t border-gold/30 pt-4 sm:flex-row sm:items-end sm:justify-between">
          <p className="folio text-paper/55">Members&rsquo; edition</p>
          <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-gold">
            TURNING THE PAGE
          </p>
        </div>
      </div>
    </div>
  );
};

export default PageTransition;
