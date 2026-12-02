import { Link } from "react-router-dom";

const Closing = () => {
  return (
    <section className="border-t border-gold/25 bg-wine px-5 py-16 text-ink sm:px-6 lg:py-20">
      <div className="mx-auto grid max-w-[1180px] bg-paper shadow-[0_24px_60px_rgba(0,0,0,0.28)] md:grid-cols-[1fr_320px]">
        <div className="p-7 sm:p-10">
          <h2
            data-motion-text="words"
            className="max-w-[16ch] font-display text-[clamp(2.4rem,4.4vw,3.7rem)] leading-[0.96] tracking-[-0.025em]"
          >
            The next season is being set.
          </h2>
          <p
            data-reveal="fade-up"
            className="mt-5 max-w-[54ch] text-sm leading-relaxed text-ink-soft"
          >
            Request the programme and the concierge will write back with the
            current book. In this demo, the reply is immediate and stays on the
            page.
          </p>
        </div>

        <div
          data-reveal="fade-up"
          data-reveal-delay="0.08"
          className="flex flex-col justify-between gap-8 border-t border-dashed border-ink/40 p-7 sm:p-8 md:border-l md:border-t-0"
        >
          <p className="font-mono text-[0.6875rem] tracking-[0.12em] text-gold-deep">
            ADMIT · ONE REQUEST
          </p>
          <div>
            <Link
              to="/contact"
              data-magnetic="0.08"
              className="flex min-h-12 items-center justify-center bg-rubric px-5 text-center text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-paper transition-colors hover:bg-ink"
            >
              Request the programme
            </Link>
            <p className="mt-3 text-center text-[0.6875rem] uppercase tracking-[0.1em] text-ink-soft">
              No payment · no account
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Closing;
