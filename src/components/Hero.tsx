import { useId, useState } from "react";
import { Link } from "react-router-dom";
import SeasonPlate from "@/components/SeasonPlate";
import {
  formatFare,
  featuredEntry,
  seasonEntries,
  type SeasonEntry,
} from "@/lib/program";

const Hero = () => {
  const [selectedId, setSelectedId] = useState(featuredEntry.id);
  const selected =
    seasonEntries.find((entry) => entry.id === selectedId) ?? featuredEntry;
  const saving = Math.round((1 - selected.member / selected.retail) * 100);
  const stubId = useId();

  const selectEntry = (entry: SeasonEntry) => {
    setSelectedId(entry.id);
  };

  return (
    <section
      data-hero
      data-mouse-parallax
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,rgba(194,162,90,0.10),transparent_58%)] px-4 pb-14 pt-8 sm:px-6 sm:pt-10 lg:pb-20"
    >
      <div className="mx-auto max-w-[1180px]">
        <div data-hero-book className="relative">
          <div className="relative grid overflow-hidden bg-paper text-ink shadow-[0_36px_80px_rgba(0,0,0,0.5)] lg:min-h-[690px] lg:grid-cols-2">
            <div
              className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-9 -translate-x-1/2 bg-linear-to-r from-ink/15 via-transparent to-ink/10 lg:block"
              aria-hidden="true"
            />

            <div
              data-hero-ribbon
              className="absolute left-1/2 top-0 z-20 hidden h-[74px] w-[26px] -translate-x-1/2 bg-rubric lg:block"
              style={{
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%)",
              }}
              aria-hidden="true"
            />

            <div className="relative z-[1] flex flex-col px-6 py-8 sm:px-10 sm:py-10 lg:px-[54px] lg:py-[44px]">
              <h1
                data-hero-title
                className="mb-4 text-[clamp(3.25rem,5.2vw,4.875rem)] font-normal leading-[0.94] tracking-[-0.035em] text-ink"
              >
                The art of <em className="text-rubric">arriving</em>
              </h1>

              <p
                data-hero-copy
                className="mb-6 max-w-[39ch] font-sans text-sm leading-relaxed text-ink-soft"
              >
                A season of rare rooms, private tables, and passages worth the
                journey. Members see the rate before the world does.
              </p>

              <figure
                data-hero-plate
                data-mouse-depth="0.012"
                className="border border-ink bg-paper-deep p-[9px]"
              >
                <SeasonPlate className="h-[196px] w-full sm:h-[244px]" />
                <figcaption className="folio flex flex-wrap items-center justify-between gap-2 pt-2 text-gold-deep">
                  <span>Plate I — Costa Aurelia, morning</span>
                  <span className="ml-auto">Illustrative</span>
                </figcaption>
              </figure>

              <div className="folio mt-6 flex items-center justify-between border-t border-ink/20 pt-3 text-gold-deep lg:mt-auto">
                <span>Season book</span>
                <span>MMXXVI</span>
              </div>
            </div>

            <div className="relative z-[1] flex flex-col border-t border-ink/20 px-6 py-8 sm:px-10 sm:py-10 lg:border-l lg:border-t-0 lg:px-[48px] lg:py-[44px]">
              <p className="folio mb-4 text-gold-deep">
                Program · Selected entries
              </p>

              <ul className="border-b border-ink/30">
                {seasonEntries.slice(0, 5).map((entry) => {
                  const isSelected = entry.id === selected.id;
                  return (
                    <li
                      key={entry.id}
                      data-hero-row
                      className="border-t border-ink/30"
                    >
                      <button
                        type="button"
                        onClick={() => selectEntry(entry)}
                        aria-pressed={isSelected}
                        aria-controls={stubId}
                        className={`grid w-full grid-cols-[2.7rem_minmax(0,1fr)_4.75rem] items-baseline gap-3 px-1 py-3 text-left transition-colors ${
                          isSelected ? "bg-rubric/5" : "hover:bg-paper-deep/70"
                        }`}
                      >
                        <span className="font-sans text-[0.6875rem] uppercase tracking-[0.08em] text-rubric">
                          {entry.date}
                        </span>
                        <span className="min-w-0">
                          <span
                            className={`block font-display text-[1.05rem] leading-[1.1] ${
                              isSelected ? "text-rubric" : "text-ink"
                            }`}
                          >
                            {entry.title}
                          </span>
                          <span className="mt-1 block font-sans text-[0.6875rem] leading-snug tracking-[0.04em] text-ink-soft">
                            {entry.detail}
                          </span>
                        </span>
                        <span className="tabular-figures text-right font-sans text-[0.6875rem] text-ink">
                          <s className="block text-[0.6875rem] text-ink-soft">
                            <span className="sr-only">Public rate </span>
                            {formatFare(entry.retail)}
                          </s>
                          <span className="sr-only">Members&rsquo; rate </span>
                          {formatFare(entry.member)}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <p className="folio mt-4 text-ink-soft">
                Five entries shown · the full season follows
              </p>

              <div
                id={stubId}
                data-hero-stub
                aria-live="polite"
                className="relative mt-5 grid gap-3 border border-ink/20 bg-paper-deep px-4 py-3 sm:grid-cols-[1fr_190px] lg:mt-auto"
              >
                <div className="min-w-0">
                  <p className="folio text-gold-deep">Members&rsquo; rate</p>
                  <p className="mt-1 flex flex-wrap items-baseline gap-x-2 font-sans text-[1.9rem] leading-none tracking-[0.01em] text-ink">
                    <span className="tabular-figures">
                      {formatFare(selected.member)}
                    </span>
                    <s className="tabular-figures text-[0.95rem] font-normal text-ink-soft">
                      <span className="sr-only">Public rate </span>
                      {formatFare(selected.retail)}
                    </s>
                  </p>
                  <p className="mt-2 text-[0.6875rem] uppercase tracking-[0.1em] text-rubric">
                    {selected.date} · {selected.house}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                    {selected.note}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-3 border-t border-dashed border-ink/40 pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                  <p className="font-mono text-[0.6875rem] tracking-[0.1em] text-gold-deep">
                    {selected.code}
                  </p>
                  <Link
                    to={`/contact?experience=${selected.id}`}
                    data-magnetic="0.08"
                    className="flex min-h-12 items-center justify-center bg-rubric px-4 text-center text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-paper transition-colors hover:bg-ink"
                  >
                    Reserve seats
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          data-hero-footnote
          className="folio mt-4 flex flex-col gap-2 text-paper/70 sm:flex-row sm:items-center sm:justify-between"
        >
          <span>Illustrative saving: {saving}%</span>
          <span>Illustrative season · demo fares</span>
          <span>Programme MMXXVI</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
