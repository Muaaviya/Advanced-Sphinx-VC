import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";
import { Link, useLocation } from "react-router-dom";
import { getLenis } from "@/lib/lenis";
import { cn } from "@/lib/utils";

const navLinks = [
  {
    label: "Program",
    meta: "The season index",
    id: "program",
    chapter: "I",
    to: "/#program",
  },
  {
    label: "Membership",
    meta: "Balcony, Stalls, Box",
    id: "membership",
    chapter: "II",
    to: "/#membership",
  },
  {
    label: "The house",
    meta: "Who keeps it",
    id: "house",
    chapter: "III",
    to: "/#house",
  },
  {
    label: "Questions",
    meta: "Before you ask",
    id: "questions",
    chapter: "IV",
    to: "/#questions",
  },
];

type MenuState = "closed" | "open" | "closing";

const MENU_CLOSE_MS = 420;

const Navigation = () => {
  const [menuState, setMenuState] = useState<MenuState>("closed");
  const [activeId, setActiveId] = useState<string | null>(null);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isMenuVisible = menuState !== "closed";
  const isMenuOpen = menuState === "open";

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openMenu = useCallback(() => {
    clearCloseTimer();
    setMenuState("open");
  }, [clearCloseTimer]);

  const closeMenu = useCallback(
    (restoreFocus = false, immediately = false) => {
      if (!panelRef.current) return;

      if (immediately) {
        clearCloseTimer();
        setMenuState("closed");
        if (restoreFocus) {
          window.setTimeout(() => menuButtonRef.current?.focus(), 0);
        }
        return;
      }

      if (closeTimerRef.current !== null) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      setMenuState("closing");
      closeTimerRef.current = window.setTimeout(
        () => {
          setMenuState("closed");
          closeTimerRef.current = null;
          if (restoreFocus) menuButtonRef.current?.focus();
        },
        reduceMotion ? 0 : MENU_CLOSE_MS,
      );
    },
    [clearCloseTimer],
  );

  useEffect(() => {
    closeMenu(false, true);
  }, [location.pathname, closeMenu]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const timer = window.setTimeout(() => {
      panelRef.current?.focus({ preventScroll: true });
    }, 90);
    return () => window.clearTimeout(timer);
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuVisible) return;

    const previousOverflow = document.body.style.overflow;
    const lenis = getLenis();
    document.body.style.overflow = "hidden";
    lenis?.stop();

    return () => {
      document.body.style.overflow = previousOverflow;
      getLenis()?.start();
    };
  }, [isMenuVisible]);

  useEffect(() => {
    if (!isMenuVisible) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (document.activeElement === panelRef.current) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuVisible, closeMenu]);

  useEffect(
    () => () => {
      clearCloseTimer();
    },
    [clearCloseTimer],
  );

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveId(null);
      return;
    }

    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) {
      setActiveId(null);
      return;
    }

    const hashId = location.hash.replace("#", "");
    if (navLinks.some((link) => link.id === hashId)) {
      setActiveId(hashId);
    }

    const visibility = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibility.set(entry.target.id, entry.isIntersecting);
        });

        const visible = navLinks.find((link) => visibility.get(link.id))?.id;
        const atPageEnd =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 4;
        const next =
          visible ?? (atPageEnd ? navLinks[navLinks.length - 1].id : null);
        setActiveId((current) => (current === next ? current : next));
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (location.pathname !== "/") return;

    const updateEdges = () => {
      if (window.scrollY <= 4) {
        setActiveId(null);
        return;
      }

      const atPageEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atPageEnd) {
        const lastId = navLinks[navLinks.length - 1].id;
        setActiveId((current) => (current === lastId ? current : lastId));
      }
    };

    updateEdges();
    window.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      window.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [location.pathname]);

  useEffect(() => {
    const progress = progressRef.current;
    if (!progress) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value =
        max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progress.style.transform = `scaleX(${value})`;
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [location.pathname]);

  return (
    <>
      <div className="relative z-40 border-b border-gold/20 bg-wine-deep">
        <div className="mx-auto flex min-h-7 w-full max-w-[1180px] items-center justify-center gap-4 px-5 sm:justify-between sm:px-6">
          <p className="folio hidden items-center gap-2 text-[0.56rem] text-paper/60 sm:flex">
            <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-gold/70" />
            The season book
          </p>
          <p className="folio text-[0.56rem] text-paper/65">
            Members&rsquo; edition · MMXXVI
          </p>
          <p className="folio hidden text-[0.56rem] text-paper/55 md:block">
            Vol. I · No. 06
          </p>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-gold/40 bg-wine-deep/95 text-paper shadow-[0_18px_45px_-34px_rgba(0,0,0,0.9)] backdrop-blur-md">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:bg-paper focus:px-4 focus:py-3 focus:text-[0.6875rem] focus:font-medium focus:uppercase focus:tracking-[0.16em] focus:text-ink focus-visible:outline-rubric"
        >
          Skip to content
        </a>

        <div className="relative mx-auto grid min-h-[78px] w-full max-w-[1180px] grid-cols-[auto_1fr_auto] items-center gap-3 px-5 sm:px-6 md:grid-cols-[1fr_auto_1fr] lg:gap-4">
          <Link
            to="/"
            aria-label="Advanced Sphinx, home"
            className="group flex min-h-12 items-center gap-3"
          >
            <span className="relative grid h-11 w-11 shrink-0 place-items-center border border-gold/45 bg-paper/[0.03] transition-colors duration-500 group-hover:border-gold/80 group-hover:bg-gold/10">
              <span
                aria-hidden="true"
                className="absolute inset-1 border border-gold/20 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45"
              />
              <span className="relative font-display text-[0.92rem] tracking-[0.1em] text-gold">
                AS
              </span>
            </span>
            <span className="leading-none">
              <span className="block font-display text-[1.05rem] tracking-[0.02em] text-paper">
                Advanced
              </span>
              <span className="mt-0.5 block font-display text-[1.05rem] italic tracking-[0.02em] text-gold">
                Sphinx
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center justify-center">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "group relative flex min-h-[78px] items-center px-2.5 transition-colors duration-300 lg:px-5",
                        isActive
                          ? "text-gold"
                          : "text-paper/65 hover:bg-paper/[0.035] hover:text-paper",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mr-2 hidden font-mono text-[0.55rem] tracking-[0.1em] transition-transform duration-500 lg:inline",
                          isActive
                            ? "text-gold"
                            : "text-gold/45 group-hover:-translate-y-0.5",
                        )}
                      >
                        {link.chapter}
                      </span>
                      <span className="relative whitespace-nowrap text-[0.64rem] font-medium uppercase tracking-[0.17em]">
                        {link.label}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute -bottom-2 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                            isActive
                              ? "scale-x-100"
                              : "scale-x-0 group-hover:scale-x-100",
                          )}
                        />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center justify-self-end gap-3">
            <Link
              to="/contact"
              data-magnetic="0.06"
              className="group relative hidden min-h-11 items-center overflow-hidden whitespace-nowrap border border-gold/60 px-4 text-[0.64rem] font-medium uppercase tracking-[0.16em] text-gold transition-colors duration-300 hover:text-wine-deep sm:flex"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-bottom scale-y-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
              />
              <span className="relative z-10 flex items-center gap-2">
                Request access
                <ArrowUpRight
                  size={13}
                  weight="light"
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={openMenu}
              className="group flex min-h-11 items-center gap-2 border border-gold/40 px-3 text-gold transition-colors duration-300 hover:border-gold/80 hover:bg-gold/10 md:hidden"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <span className="text-[0.58rem] font-medium uppercase tracking-[0.16em]">
                Index
              </span>
              <List
                size={20}
                weight="light"
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-rotate-6"
              />
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px overflow-hidden bg-gold/15"
        >
          <div
            ref={progressRef}
            data-nav-progress
            className="h-full w-full origin-left bg-gold/80"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </header>

      {isMenuVisible && (
        <div
          className="nav-menu fixed inset-0 z-[65] md:hidden"
          data-state={menuState}
        >
          <button
            type="button"
            className="nav-menu-overlay absolute inset-0 h-full w-full cursor-default bg-wine-deep/85 backdrop-blur-[2px]"
            onClick={() => closeMenu(true)}
            aria-label="Close menu"
            tabIndex={-1}
          />

          <div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site contents"
            tabIndex={-1}
            className="nav-menu-sheet absolute inset-0 flex flex-col overflow-hidden bg-paper text-ink focus:outline-none"
          >
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-2.5 bg-wine-deep"
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-2.5 w-px bg-gold/30"
            />

            <div className="relative flex items-center justify-between gap-4 border-b border-ink/20 py-4 pl-8 pr-5">
              <div>
                <p className="folio text-gold-deep">Contents · MMXXVI</p>
                <p className="mt-1 font-display text-xl leading-none">
                  The season book
                </p>
              </div>
              <button
                type="button"
                onClick={() => closeMenu(true)}
                className="group flex min-h-11 min-w-11 items-center justify-center border border-ink/25 text-ink transition-colors duration-300 hover:border-rubric hover:text-rubric"
                aria-label="Close menu"
              >
                <X
                  size={22}
                  weight="light"
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:rotate-90"
                />
              </button>
            </div>

            <div className="nav-menu-scroll relative flex-1 overflow-y-auto overscroll-contain py-6 pl-8 pr-5">
              <div className="flex items-center gap-3">
                <p className="folio text-ink-soft">Index of sections</p>
                <span aria-hidden="true" className="h-px flex-1 bg-ink/20" />
              </div>

              <nav aria-label="Mobile" className="mt-5">
                <ul className="border-t border-ink/20">
                  {navLinks.map((link, index) => {
                    const isActive = activeId === link.id;
                    return (
                      <li
                        key={link.to}
                        className="nav-menu-item border-b border-ink/20"
                        style={{ "--menu-index": index } as CSSProperties}
                      >
                        <Link
                          to={link.to}
                          onClick={() => closeMenu(false, true)}
                          aria-current={isActive ? "location" : undefined}
                          className={cn(
                            "group flex min-h-[4.6rem] items-center gap-4 py-3 transition-colors duration-300",
                            isActive ? "text-rubric" : "text-ink",
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "w-7 shrink-0 font-mono text-[0.6rem] tracking-[0.12em]",
                              isActive ? "text-rubric" : "text-gold-deep",
                            )}
                          >
                            {link.chapter}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-display text-[clamp(1.65rem,7vw,2.1rem)] leading-none tracking-[-0.02em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                              {link.label}
                            </span>
                            <span className="mt-1.5 block text-[0.58rem] uppercase tracking-[0.16em] text-ink-soft">
                              {link.meta}
                            </span>
                          </span>
                          <ArrowUpRight
                            size={18}
                            weight="light"
                            aria-hidden="true"
                            className="shrink-0 text-gold-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div
                className="nav-menu-item mt-7"
                style={{ "--menu-index": navLinks.length } as CSSProperties}
              >
                <Link
                  to="/contact"
                  onClick={() => closeMenu(false, true)}
                  className="group flex min-h-14 items-center justify-between gap-4 border border-gold-deep/45 bg-paper-deep/65 px-4 text-[0.64rem] font-medium uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:bg-gold hover:text-wine-deep"
                >
                  Request access
                  <ArrowUpRight
                    size={15}
                    weight="light"
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
                <p className="mt-4 max-w-[36ch] text-xs leading-relaxed text-ink-soft">
                  Illustrative demo. No real bookings, payments, or
                  endorsements.
                </p>
              </div>
            </div>

            <div className="relative border-t border-gold/35 bg-wine-deep py-4 pl-8 pr-5 text-paper">
              <p className="folio text-gold">A private house</p>
              <p className="mt-1 max-w-[34ch] text-xs leading-relaxed text-paper/65">
                Rare rooms, private tables, and passages worth the journey.
              </p>
            </div>

            <span
              aria-hidden="true"
              className="nav-menu-mark pointer-events-none absolute -bottom-12 right-0 font-display text-[12rem] italic leading-none text-rubric/[0.045]"
            >
              AS
            </span>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
