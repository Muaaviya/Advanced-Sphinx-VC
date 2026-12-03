const notes = [
  {
    quote:
      "We stopped treating the weekend as a logistics problem. The book had already done that part.",
    name: "A. & J.",
    detail: "Stalls members · illustrative",
  },
  {
    quote:
      "The rate was on the page before I asked. That alone made the whole thing feel civil.",
    name: "M. R.",
    detail: "Box member · illustrative",
  },
];

const GuestBook = () => {
  return (
    <section
      id="guest-book"
      aria-labelledby="guest-book-title"
      data-mouse-parallax
      className="relative scroll-mt-24 overflow-hidden border-t border-gold/30 bg-paper px-5 py-16 text-ink sm:px-6 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          data-mouse-depth="0.025"
          className="absolute -right-36 top-6 h-[26rem] w-[26rem] rounded-full border border-gold/25"
        />
        <div
          data-mouse-depth="0.045"
          className="absolute -right-12 top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(194,162,90,0.2),transparent_68%)]"
        />
        <div
          data-mouse-depth="0.055"
          className="absolute -bottom-20 -left-8 font-display text-[19rem] italic leading-none text-rubric/[0.035]"
        >
          AS
        </div>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1180px]">
        <div className="grid gap-8 border-b border-ink/25 pb-8 md:grid-cols-[1fr_0.95fr] md:items-end md:gap-12">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p data-reveal="fade-up" className="folio text-gold-deep">
                Guest ledger
              </p>
              <span className="h-px w-8 bg-gold-deep/45" aria-hidden="true" />
              <p className="folio text-ink-soft">Selected entries</p>
            </div>
            <h2
              id="guest-book-title"
              data-motion-text="words"
              className="mt-4 max-w-[10ch] font-display text-[clamp(2.7rem,5vw,4.2rem)] leading-[0.94] tracking-[-0.03em]"
            >
              From the guest book
            </h2>
          </div>

          <div className="md:justify-self-end">
            <p
              data-reveal="fade-up"
              className="max-w-[54ch] text-[0.95rem] leading-[1.75] text-ink-soft"
            >
              Notes left by fictional members. They show the tone of the house,
              not proof that anyone has stayed.
            </p>
            <div
              data-reveal="fade-up"
              data-reveal-delay="0.08"
              className="mt-6 flex items-center gap-4 border-t border-ink/20 pt-3"
            >
              <span className="folio text-ink-soft">03 entries</span>
              <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
              <span className="font-mono text-[0.65rem] tracking-[0.16em] text-gold-deep">
                MMXXVI
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.12fr_0.88fr] lg:gap-7">
          <figure
            data-reveal="blur-in"
            className="group relative isolate flex h-full flex-col overflow-hidden border border-wine/35 bg-wine-deep p-6 text-paper shadow-[0_24px_60px_-38px_rgba(43,9,14,0.9)] sm:p-9"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_18%_8%,rgba(194,162,90,0.18),transparent_38%),linear-gradient(145deg,transparent_50%,rgba(122,23,36,0.28))]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-2 border border-gold/20"
            />
            <div className="relative z-10 flex h-full flex-col">
              <div className="flex items-start justify-between gap-5">
                <p className="folio text-gold">Entry no. 01 · The balcony</p>
                <span className="guestbook-seal flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 bg-paper-deep/10 font-display text-sm tracking-[0.08em] text-gold">
                  AS
                </span>
              </div>

              <span
                aria-hidden="true"
                className="mt-8 block h-px w-12 bg-gold/70"
              />
              <blockquote className="mt-5 max-w-[25ch] font-display text-[clamp(1.8rem,3.2vw,2.9rem)] leading-[1.16] tracking-[-0.025em] text-paper">
                &ldquo;The book arrived. We kept it on the table for a week
                before we chose anything.&rdquo;
              </blockquote>

              <figcaption className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-gold/25 pt-6">
                <span className="folio text-gold">E. V. · Balcony member</span>
                <span className="border border-gold/30 px-2 py-1 font-sans text-[0.62rem] uppercase tracking-[0.16em] text-paper/75">
                  Illustrative
                </span>
              </figcaption>
            </div>
          </figure>

          <div data-reveal-group className="grid content-start gap-5">
            {notes.map((note, index) => (
              <figure
                key={note.name}
                data-reveal-item
                className="group relative overflow-hidden border border-ink/15 border-l-2 border-l-rubric/70 bg-paper-deep/70 p-5 transition-[transform,border-color,background-color] duration-500 hover:-translate-y-1 hover:border-gold-deep/40 hover:border-l-gold-deep hover:bg-paper-deep sm:p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-xl italic leading-none text-gold-deep">
                    {String(index + 2).padStart(2, "0")}
                  </span>
                  <span className="folio text-ink-soft">Guest note</span>
                </div>

                <blockquote className="mt-4 max-w-[32ch] font-display text-[1.3rem] leading-[1.4] tracking-[-0.01em] text-ink sm:text-[1.4rem]">
                  &ldquo;{note.quote}&rdquo;
                </blockquote>

                <figcaption className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-ink/15 pt-3">
                  <span className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-ink">
                    {note.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rounded-full bg-gold-deep/70"
                  />
                  <span className="text-xs leading-relaxed text-ink-soft">
                    {note.detail}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <p
          data-reveal="fade-up"
          className="mt-8 max-w-[64ch] text-xs leading-relaxed text-ink-soft"
        >
          Illustrative testimonial content. No real member, stay, or endorsement
          is represented.
        </p>
      </div>
    </section>
  );
};

export default GuestBook;
