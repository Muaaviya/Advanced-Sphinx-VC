const roles = [
  {
    number: "I",
    role: "The concierge",
    body: "Reads the requests, keeps the calendar, and says no when the season is already full.",
  },
  {
    number: "II",
    role: "The programme",
    body: "Sets the order, writes the notes, and checks every members' fare against the public one.",
  },
  {
    number: "III",
    role: "The house",
    body: "A fictional name for a way of travelling: fewer places, longer stays, no performance.",
  },
];

const House = () => {
  return (
    <section
      id="house"
      aria-labelledby="house-title"
      className="scroll-mt-24 border-t border-gold/25 bg-wine-deep px-5 py-16 text-paper sm:px-6 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <div>
          <h2
            id="house-title"
            data-motion-text="words"
            className="max-w-[9ch] font-display text-[clamp(2.7rem,5vw,4.2rem)] leading-[0.94] tracking-[-0.03em]"
          >
            The house
          </h2>
          <p
            data-reveal="fade-up"
            className="mt-5 max-w-[47ch] text-sm leading-relaxed text-paper/75"
          >
            Advanced Sphinx is a fictional house for rare rooms, private tables,
            and passages worth the journey. It keeps a small programme and a
            plain ledger: what the public pays, what a member pays, and what is
            still open.
          </p>
          <p
            data-reveal="fade-up"
            data-reveal-delay="0.06"
            className="mt-5 max-w-[47ch] text-sm leading-relaxed text-paper/75"
          >
            The name is the only real asset. No staff, credentials, properties,
            or affiliations are claimed.
          </p>
          <p
            data-reveal="fade-up"
            data-reveal-delay="0.1"
            className="folio mt-8 text-gold"
          >
            By correspondence · MMXXVI
          </p>
        </div>

        <div className="border-t border-gold/35">
          {roles.map((role) => (
            <div
              key={role.number}
              data-batch-reveal
              className="grid grid-cols-[2.6rem_1fr] gap-4 border-b border-gold/20 py-5 sm:grid-cols-[3.4rem_1fr] sm:gap-6"
            >
              <span className="font-display text-2xl italic text-gold">
                {role.number}
              </span>
              <div>
                <h3 className="font-display text-[1.45rem] leading-tight">
                  {role.role}
                </h3>
                <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-paper/75">
                  {role.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default House;
