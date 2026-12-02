import { Link } from "react-router-dom";
import { formatFare, seasonEntries } from "@/lib/program";

const SeasonIndex = () => {
  return (
    <section
      id="program"
      className="scroll-mt-24 border-t border-gold/30 bg-paper px-5 py-16 text-ink sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-8 border-b border-ink/25 pb-8 md:grid-cols-[1fr_1.2fr] md:items-end">
          <h2
            data-motion-text="words"
            className="max-w-[12ch] font-display text-[clamp(2.7rem,5vw,4.2rem)] leading-[0.94] tracking-[-0.03em]"
          >
            The season in full
          </h2>
          <p
            data-reveal="fade-up"
            className="max-w-[62ch] text-sm leading-relaxed text-ink-soft md:justify-self-end"
          >
            Eight entries from the 2026 programme, the members&rsquo; rate set
            plainly against the public one. Every date, house, and fare below is
            illustrative demo content.
          </p>
        </div>

        <ul className="mt-2">
          {seasonEntries.map((entry) => (
            <li
              key={entry.id}
              data-batch-reveal
              className={`grid grid-cols-[3.2rem_minmax(0,1fr)] items-baseline gap-x-4 gap-y-1 border-b border-ink/20 px-3 py-5 sm:grid-cols-[4rem_minmax(0,1.35fr)_minmax(0,0.85fr)_8.5rem] sm:gap-x-6 ${
                entry.featured ? "bg-rubric/[0.05]" : ""
              }`}
            >
              <span className="folio pl-2 text-rubric">{entry.date}</span>
              <div>
                <h3 className="font-display text-[1.45rem] leading-tight">
                  {entry.title}
                </h3>
                <p className="mt-1 text-[0.6875rem] uppercase tracking-[0.1em] text-ink-soft">
                  {entry.detail}
                </p>
              </div>
              <p className="col-start-2 text-sm text-ink-soft sm:col-start-auto">
                {entry.house}
              </p>
              <p className="col-start-2 flex items-baseline gap-3 pr-2 text-right sm:col-start-auto sm:justify-end">
                <s className="tabular-figures text-xs text-ink-soft">
                  <span className="sr-only">Public rate </span>
                  {formatFare(entry.retail)}
                </s>
                <span className="tabular-figures font-sans text-base text-ink">
                  <span className="sr-only">Members&rsquo; rate </span>
                  {formatFare(entry.member)}
                </span>
              </p>
            </li>
          ))}
        </ul>

        <div
          data-reveal-group
          className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p
            data-reveal-item
            className="max-w-[58ch] text-xs leading-relaxed text-ink-soft"
          >
            Fares are invented for the demo. No room, table, or passage is held
            by this site, and no payment is taken.
          </p>
          <Link
            to="/#membership"
            data-reveal-item
            data-magnetic="0.08"
            className="inline-flex min-h-11 items-center justify-center border border-ink/35 px-5 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            See the seats
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SeasonIndex;
