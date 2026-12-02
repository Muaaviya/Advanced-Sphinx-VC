import { Link, useLocation } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-wine-deep">
      <Navigation />

      <main
        id="main-content"
        tabIndex={-1}
        className="grid min-h-[70vh] place-items-center px-4 py-14 focus:outline-none sm:px-6 lg:py-20"
      >
        <div className="w-full max-w-[880px]">
          <div className="mb-5 flex flex-col gap-2 text-paper/70 sm:flex-row sm:items-end sm:justify-between">
            <p className="folio">The season book · a missing leaf</p>
            <p className="folio">Entry not found</p>
          </div>

          <div className="border border-gold/25 bg-paper text-ink">
            <div className="grid md:grid-cols-[220px_1fr]">
              <div className="flex flex-col justify-between border-b border-dashed border-ink/35 p-7 md:border-b-0 md:border-r">
                <div>
                  <p className="folio text-gold-deep">Folio</p>
                  <p
                    data-reveal="scale"
                    className="font-display text-[5.4rem] leading-none tracking-[0.04em] text-rubric"
                  >
                    404
                  </p>
                  <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-gold-deep">
                    MISSING LEAF
                  </p>
                </div>

                <div className="mt-8 border-t border-dashed border-ink/30 pt-3">
                  <span className="inline-flex -rotate-2 border-2 border-rubric px-3 py-1 font-sans text-[0.6875rem] uppercase tracking-[0.18em] text-rubric">
                    Withdrawn
                  </span>
                  <p className="mt-3 font-mono text-[0.6875rem] tracking-[0.14em] text-gold-deep">
                    NO. 000
                  </p>
                  <p className="folio mt-1 text-gold-deep">Not in the book</p>
                </div>
              </div>

              <div className="p-7 sm:p-9">
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ink/30 pb-4">
                  <p className="folio text-gold-deep">The season · withdrawn</p>
                  <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-gold-deep">
                    MMXXVI
                  </p>
                </div>

                <h1
                  data-motion-text="words"
                  className="mt-5 max-w-[12ch] font-display text-[clamp(2.2rem,4.5vw,3.3rem)] leading-[0.98] tracking-[-0.025em]"
                >
                  This page has left the season.
                </h1>
                <p
                  data-reveal="fade-up"
                  className="mt-5 max-w-[48ch] text-sm leading-relaxed text-ink-soft"
                >
                  The address{" "}
                  <span className="break-all font-mono text-[0.75rem] text-rubric">
                    {location.pathname}
                  </span>{" "}
                  is not in the book. The programme is still open, and the cover
                  is where it began.
                </p>

                <div className="mt-7 border-y border-ink/30 py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="folio text-gold-deep">Next · choose a leaf</p>
                    <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-gold-deep">
                      I / II
                    </p>
                  </div>
                </div>

                <div
                  data-reveal-group
                  className="mt-6 flex flex-col gap-3 sm:flex-row"
                >
                  <Link
                    to="/#program"
                    data-reveal-item
                    data-magnetic="0.08"
                    className="flex min-h-11 items-center justify-center bg-rubric px-5 text-center text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-paper transition-colors hover:bg-ink"
                  >
                    Return to the programme
                  </Link>
                  <Link
                    to="/"
                    data-reveal-item
                    data-magnetic="0.08"
                    className="flex min-h-11 items-center justify-center border border-ink/35 px-5 text-center text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-paper"
                  >
                    Back to the cover
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <p className="folio mt-4 text-paper/60">
            The programme is still open.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
