import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const sections = [
  {
    number: "I",
    title: "This is a design demo",
    body: "Advanced Sphinx is a fictional house. This site is not a booking service, a membership programme, or a shop. No payment is taken, no account is created, and no room, table, or passage is held.",
  },
  {
    number: "II",
    title: "The programme is invented",
    body: "Every property, date, fare, member, testimonial, and staff role shown on this site is illustrative. The public and members' rates are not offers, and no availability is promised. The name Advanced Sphinx is used as a fictional product name.",
  },
  {
    number: "III",
    title: "Requests stay in the browser",
    body: "The contact form validates in the browser and confirms on the same page. It does not send, store, or forward the details you enter. Refreshing the page clears them. The address shown uses a reserved example domain.",
  },
  {
    number: "IV",
    title: "Membership is part of the story",
    body: "The Balcony, the Stalls, and the Box are fictional tiers. Their prices and benefits exist to demonstrate the interface. No billing, renewal, cancellation, or member benefit is real.",
  },
  {
    number: "V",
    title: "No reliance",
    body: "Do not rely on this demo for travel, dining, financial, or legal decisions. It is provided as-is for design review. To the extent permitted by law, no warranty is made about its accuracy, availability, or fitness for a particular purpose.",
  },
  {
    number: "VI",
    title: "Type, icons, and code",
    body: "The demo uses open-source fonts and icon libraries under their respective licences. The Advanced Sphinx name and the project's own code and design are not transferred by viewing this page.",
  },
  {
    number: "VII",
    title: "Changes",
    body: "These notes may change as the demo evolves. The edition date below is the only version marker; there is no account to notify.",
  },
  {
    number: "VIII",
    title: "Correspondence",
    body: "Questions about the demo can be addressed to concierge@advancedsphinx.example. In the fiction, the concierge reads on weekdays. In practice, no one is monitoring that address.",
  },
];

const Terms = () => {
  return (
    <div className="min-h-screen bg-wine-deep">
      <Navigation />

      <main
        id="main-content"
        tabIndex={-1}
        className="px-4 py-10 focus:outline-none sm:px-6 lg:py-16"
      >
        <div className="mx-auto max-w-[940px] bg-paper text-ink shadow-[0_28px_70px_rgba(0,0,0,0.35)]">
          <div className="p-6 sm:p-10 lg:p-14">
            <div className="border-b border-ink/30 pb-8">
              <h1
                data-motion-text="words"
                className="max-w-[13ch] font-display text-[clamp(2.6rem,5vw,4.3rem)] leading-[0.94] tracking-[-0.03em]"
              >
                The small print, set plainly
              </h1>
              <p
                data-reveal="fade-up"
                className="mt-4 text-[0.6875rem] uppercase tracking-[0.14em] text-ink-soft"
              >
                Edition MMXXVI · December · illustrative
              </p>
            </div>

            <div className="mt-9 grid gap-9 lg:grid-cols-[150px_1fr] lg:gap-12">
              <aside
                data-reveal="fade-up"
                className="lg:sticky lg:top-24 lg:self-start"
              >
                <p className="folio text-gold-deep">Read this first</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  This page is part of a fictional demo, not a contract. It
                  exists to replace a generic legal page with one that tells the
                  truth about the site.
                </p>
                <p className="mt-5 text-xs leading-relaxed text-ink-soft">
                  For the short version, see the{" "}
                  <Link
                    to="/#questions"
                    className="text-rubric underline decoration-rubric/40 underline-offset-4 hover:text-ink"
                  >
                    questions
                  </Link>
                  .
                </p>
              </aside>

              <div>
                {sections.map((section) => (
                  <section
                    key={section.number}
                    data-batch-reveal
                    className="grid grid-cols-[2.2rem_1fr] gap-3 border-t border-ink/20 py-5 first:border-t-0 first:pt-0 sm:grid-cols-[2.8rem_1fr] sm:gap-5"
                  >
                    <span className="font-display text-xl italic text-gold-deep">
                      {section.number}
                    </span>
                    <div>
                      <h2 className="font-display text-[1.45rem] leading-tight">
                        {section.title}
                      </h2>
                      <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-ink-soft">
                        {section.body}
                      </p>
                    </div>
                  </section>
                ))}

                <div
                  data-reveal-group
                  className="mt-8 flex flex-col gap-4 border-t border-ink/30 pt-6 sm:flex-row sm:items-center sm:justify-between"
                >
                  <p
                    data-reveal-item
                    className="max-w-[46ch] text-xs leading-relaxed text-ink-soft"
                  >
                    No real booking, payment, membership, or endorsement is
                    represented anywhere on this site.
                  </p>
                  <Link
                    to="/"
                    data-reveal-item
                    data-magnetic="0.08"
                    className="inline-flex min-h-11 items-center justify-center border border-ink/35 px-5 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-paper"
                  >
                    Back to the cover
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Terms;
