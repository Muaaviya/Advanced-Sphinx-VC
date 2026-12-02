const notes = [
  {
    number: "I",
    title: "A short list, kept short",
    body: "The house would rather leave a week empty than fill it with something ordinary. Every entry must earn its place in the book.",
  },
  {
    number: "II",
    title: "The rate is part of the story",
    body: "Members see the public fare and the members' fare together. No countdown, no invented scarcity, no price that changes at the last click.",
  },
  {
    number: "III",
    title: "The room comes first",
    body: "A table, a terrace, a private hour. The programme begins with the place and works backward to the price, never the other way around.",
  },
];

const CurationNotes = () => {
  return (
    <section className="border-t border-gold/25 bg-wine px-5 py-16 text-paper sm:px-6 lg:py-24">
      <div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <div>
          <h2
            data-motion-text="words"
            className="max-w-[11ch] font-display text-[clamp(2.6rem,4.5vw,3.9rem)] leading-[0.96] tracking-[-0.025em]"
          >
            How the house chooses
          </h2>
          <p
            data-reveal="fade-up"
            className="mt-5 max-w-[46ch] text-sm leading-relaxed text-paper/75"
          >
            The season is assembled like a dinner service: a few strong courses,
            paced deliberately, with nothing added merely to fill the table.
          </p>
          <p
            data-reveal="fade-up"
            data-reveal-delay="0.08"
            className="folio mt-8 max-w-[34ch] text-gold"
          >
            In the fiction, no sponsorship changes the order. Only the season
            does.
          </p>
        </div>

        <ol className="border-t border-gold/35">
          {notes.map((note) => (
            <li
              key={note.number}
              data-batch-reveal
              className="grid grid-cols-[2.6rem_1fr] gap-4 border-b border-gold/20 py-5 sm:grid-cols-[3.4rem_1fr] sm:gap-6"
            >
              <span className="font-display text-2xl italic text-gold">
                {note.number}
              </span>
              <div>
                <h3 className="font-display text-[1.45rem] leading-tight">
                  {note.title}
                </h3>
                <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-paper/75">
                  {note.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default CurationNotes;
