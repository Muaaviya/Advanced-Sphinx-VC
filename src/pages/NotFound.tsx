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
        <div className="w-full max-w-[720px] bg-paper text-ink shadow-[0_28px_70px_rgba(0,0,0,0.35)]">
          <div className="grid md:grid-cols-[210px_1fr]">
            <div className="flex items-center justify-center border-b border-dashed border-ink/35 p-7 md:border-b-0 md:border-r">
              <p
                data-reveal="scale"
                className="font-display text-[5.4rem] leading-none tracking-[-0.05em] text-rubric"
              >
                404
              </p>
            </div>

            <div className="p-7 sm:p-9">
              <h1
                data-motion-text="words"
                className="max-w-[12ch] font-display text-[clamp(2.2rem,4.5vw,3.3rem)] leading-[0.98] tracking-[-0.025em]"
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
                <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-gold-deep">
                  NEXT · CHOOSE A LEAF
                </p>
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
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
