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
    <section className="border-t border-ink/20 bg-paper px-5 py-16 text-ink sm:px-6 lg:py-24">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-6 border-b border-ink/25 pb-8 md:grid-cols-[1fr_1.1fr] md:items-end">
          <h2
            data-motion-text="words"
            className="max-w-[11ch] font-display text-[clamp(2.7rem,5vw,4.2rem)] leading-[0.94] tracking-[-0.03em]"
          >
            From the guest book
          </h2>
          <p
            data-reveal="fade-up"
            className="max-w-[54ch] text-sm leading-relaxed text-ink-soft md:justify-self-end"
          >
            Notes left by fictional members. They are here to show the tone of
            the house, not to prove that anyone has stayed.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <figure data-reveal="blur-in" className="border-y border-ink/30 py-8">
            <blockquote className="max-w-[19ch] font-display text-[clamp(2.15rem,4.4vw,3.6rem)] italic leading-[1.05] tracking-[-0.02em]">
              &ldquo;The book arrived. We kept it on the table for a week before
              we chose anything.&rdquo;
            </blockquote>
            <figcaption className="folio mt-6 text-gold-deep">
              E. V. · Balcony member · illustrative
            </figcaption>
          </figure>

          <div data-reveal-group className="grid gap-8">
            {notes.map((note) => (
              <figure
                key={note.name}
                data-reveal-item
                className="border-t border-ink/30 pt-5"
              >
                <blockquote className="font-display text-[1.55rem] leading-[1.2]">
                  &ldquo;{note.quote}&rdquo;
                </blockquote>
                <figcaption className="folio mt-4 text-gold-deep">
                  {note.name} · {note.detail}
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
