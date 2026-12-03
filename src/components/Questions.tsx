const questions = [
  {
    question: "What is Advanced Sphinx?",
    answer:
      "A fictional house for rare rooms, private tables, and passages worth the journey. This site is a design demo; the name is the only real asset, and every property, fare, and member is invented.",
  },
  {
    question: "Are the fares real?",
    answer:
      "No. The public fare and members' fare are illustrative. They are shown side by side to make the proposition legible, not to quote a real room or table.",
  },
  {
    question: "Can I actually reserve a seat?",
    answer:
      "No booking is created. The request form confirms in-page only, takes no payment, and sends nothing to a backend. It is there to show the intended flow.",
  },
  {
    question: "How does membership work in the story?",
    answer:
      "There are three seats: the Balcony, the Stalls, and the Box. Each carries a different number of requests and a different level of access. No account or payment exists in this demo.",
  },
  {
    question: "Why present it as a season book?",
    answer:
      "A programme sets expectation. It asks you to choose deliberately, compare the rate in plain sight, and arrive knowing what the evening is for. A feed would flatten all of that.",
  },
  {
    question: "What happens to the details I enter?",
    answer:
      "They stay in the browser for the demo. There is no network request, no stored record, and no follow-up. Refreshing the page clears the form.",
  },
];

const PlusGlyph = () => (
  <svg
    viewBox="0 0 16 16"
    data-accordion-icon
    className="h-4 w-4 shrink-0"
    aria-hidden="true"
  >
    <path
      d="M8 1.5v13M1.5 8h13"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
    />
  </svg>
);

const Questions = () => {
  return (
    <section
      id="questions"
      aria-labelledby="questions-title"
      className="scroll-mt-24 border-t border-ink/20 bg-paper px-5 py-16 text-ink sm:px-6 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[0.68fr_1.32fr] lg:gap-16">
        <div>
          <h2
            id="questions-title"
            data-motion-text="words"
            className="max-w-[9ch] font-display text-[clamp(2.7rem,5vw,4.2rem)] leading-[0.94] tracking-[-0.03em]"
          >
            Questions, plainly
          </h2>
          <p
            data-reveal="fade-up"
            className="mt-5 max-w-[40ch] text-sm leading-relaxed text-ink-soft"
          >
            The house prefers a direct answer to a beautiful evasion. These are
            the things a guest tends to ask before trusting the book.
          </p>
        </div>

        <div className="border-t border-ink/35">
          {questions.map((item) => (
            <details
              key={item.question}
              data-accordion
              data-batch-reveal
              className="group border-b border-ink/20"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 font-display text-[1.25rem] leading-tight marker:hidden [&::-webkit-details-marker]:hidden sm:text-[1.45rem]">
                <span>{item.question}</span>
                <span className="text-rubric">
                  <PlusGlyph />
                </span>
              </summary>
              <div data-accordion-content>
                <p className="max-w-[66ch] pb-5 text-sm leading-relaxed text-ink-soft">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Questions;
