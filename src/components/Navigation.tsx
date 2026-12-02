import { useEffect, useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { Link, useLocation } from "react-router-dom";
import { getLenis } from "@/lib/lenis";

const navLinks = [
  { label: "Program", to: "/#program" },
  { label: "Membership", to: "/#membership" },
  { label: "The house", to: "/#house" },
  { label: "Questions", to: "/#questions" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const lenis = getLenis();
    document.body.style.overflow = "hidden";
    lenis?.stop();

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        window.setTimeout(() => menuButtonRef.current?.focus(), 0);
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      getLenis()?.start();
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
  };

  const dismissMenu = () => {
    setIsOpen(false);
    window.setTimeout(() => menuButtonRef.current?.focus(), 0);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gold/40 bg-wine-deep">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:bg-paper focus:px-4 focus:py-3 focus:text-[0.6875rem] focus:font-medium focus:uppercase focus:tracking-[0.16em] focus:text-ink focus-visible:outline-rubric"
      >
        Skip to content
      </a>
      <div className="mx-auto flex min-h-[74px] w-full max-w-[1180px] items-center justify-between gap-6 px-5 sm:px-6">
        <Link
          to="/"
          className="flex min-h-11 items-center gap-2 text-[1.05rem] tracking-[0.06em] text-paper"
          aria-label="Advanced Sphinx, home"
        >
          <span className="font-display">Advanced</span>
          <span className="font-display text-gold">Sphinx</span>
        </Link>

        <p className="folio hidden text-gold lg:block">
          Season 2026 · Members&rsquo; edition
        </p>

        <div className="hidden items-center gap-7 md:flex">
          <nav aria-label="Primary">
            <ul className="flex items-center gap-7">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="flex min-h-11 items-center text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-paper/70 transition-colors underline-offset-4 hover:text-gold hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            to="/contact"
            data-magnetic="0.08"
            className="flex min-h-11 items-center border border-gold/70 px-4 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-gold transition-colors hover:bg-gold hover:text-wine-deep"
          >
            Request access
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex min-h-11 min-w-11 items-center justify-center border border-gold/50 text-gold md:hidden"
          aria-label="Open menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          <List size={22} weight="light" aria-hidden="true" />
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <button
            type="button"
            className="menu-overlay-enter absolute inset-0 h-full w-full cursor-default bg-wine-deep/80"
            onClick={dismissMenu}
            aria-label="Close menu"
            tabIndex={-1}
          />
          <div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="menu-panel-enter absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col bg-paper px-6 py-6 text-ink shadow-[-18px_0_50px_rgba(0,0,0,0.35)]"
          >
            <div className="flex items-center justify-between border-b border-ink/25 pb-4">
              <span className="folio text-gold-deep">Menu</span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={dismissMenu}
                className="flex min-h-11 min-w-11 items-center justify-center border border-ink/25 text-ink"
                aria-label="Close menu"
              >
                <X size={22} weight="light" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-8">
              <ul className="flex flex-col">
                {navLinks.map((link, index) => (
                  <li key={link.to} className="border-b border-ink/15">
                    <Link
                      to={link.to}
                      onClick={closeMenu}
                      className="flex min-h-14 items-center justify-between gap-4 font-display text-2xl text-ink"
                    >
                      <span>{link.label}</span>
                      <span className="folio text-gold-deep">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <Link
              to="/contact"
              onClick={closeMenu}
              className="mt-8 flex min-h-12 items-center justify-center bg-rubric px-5 text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-paper transition-colors hover:bg-ink"
            >
              Request access
            </Link>

            <p className="mt-auto border-t border-ink/20 pt-4 text-xs leading-relaxed text-ink-soft">
              Illustrative demo. No real bookings, payments, or endorsements.
            </p>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navigation;
