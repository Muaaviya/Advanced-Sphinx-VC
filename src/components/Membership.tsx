import { Link } from "react-router-dom";

const tiers = [
  {
    id: "balcony",
    name: "The Balcony",
    note: "For the occasional evening",
    price: "$340",
    features: [
      "Two member-rate requests each season",
      "The digital programme",
      "Concierge on weekdays",
    ],
    cta: "Request the balcony",
    featured: false,
  },
  {
    id: "stalls",
    name: "The Stalls",
    note: "The house, close enough to hear it",
    price: "$680",
    features: [
      "Four member-rate requests each season",
      "First notice of new entries",
      "A table held for twenty-four hours",
      "Concierge on weekdays",
    ],
    cta: "Request the stalls",
    featured: true,
  },
  {
    id: "box",
    name: "The Box",
    note: "For those who keep a standing order",
    price: "$1,400",
    features: [
      "Eight member-rate requests each season",
      "The printed season book",
      "Private requests between seasons",
      "A named concierge",
    ],
    cta: "Request the box",
    featured: false,
  },
];

const Membership = () => {
  return (
    <section
      id="membership"
      aria-labelledby="membership-title"
      className="scroll-mt-24 border-t border-ink/20 bg-paper-deep px-5 py-16 text-ink sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-6 border-b border-ink/25 pb-8 md:grid-cols-[1fr_1.1fr] md:items-end">
          <h2
            id="membership-title"
            data-motion-text="words"
            className="max-w-[10ch] font-display text-[clamp(2.7rem,5vw,4.2rem)] leading-[0.94] tracking-[-0.03em]"
          >
            Choose your seat
          </h2>
          <p
            data-reveal="fade-up"
            className="max-w-[60ch] text-sm leading-relaxed text-ink-soft md:justify-self-end"
          >
            Membership is a standing arrangement, not a checkout. Each tier
            carries a different number of requests and a different proximity to
            the house. Prices, benefits, and availability are illustrative.
          </p>
        </div>

        <div className="mt-10 border-y border-ink/35 bg-paper">
          <div className="grid divide-y divide-ink/20 md:grid-cols-3 md:divide-x md:divide-y-0">
            {tiers.map((tier) => (
              <article
                key={tier.id}
                data-batch-reveal
                className={`flex flex-col p-6 sm:p-8 ${
                  tier.featured ? "bg-rubric/5" : ""
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="font-display text-[1.7rem] leading-tight">
                    {tier.name}
                  </h3>
                  {tier.featured && (
                    <span className="border border-rubric px-2 py-1 font-sans text-[0.6875rem] uppercase tracking-[0.12em] text-rubric">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="folio mt-2 text-gold-deep">{tier.note}</p>

                <p className="mt-7 font-sans text-[2.1rem] leading-none tracking-[0.01em]">
                  {tier.price}
                  <span className="ml-2 text-[0.6875rem] uppercase tracking-[0.12em] text-ink-soft">
                    / year
                  </span>
                </p>
                <p className="mt-2 text-[0.6875rem] uppercase tracking-[0.1em] text-ink-soft">
                  Billed annually · illustrative
                </p>

                <ul className="mt-7 flex-1 border-t border-ink/20 pt-4">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-2 border-b border-ink/10 py-2 text-sm leading-snug text-ink-soft last:border-0"
                    >
                      <span className="text-gold-deep" aria-hidden="true">
                        &mdash;
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/contact?tier=${tier.id}`}
                  data-magnetic="0.08"
                  className={`mt-7 flex min-h-11 items-center justify-center border px-4 text-center text-[0.6875rem] font-medium uppercase tracking-[0.16em] transition-colors ${
                    tier.featured
                      ? "border-rubric bg-rubric text-paper hover:bg-ink"
                      : "border-ink/35 text-ink hover:bg-ink hover:text-paper"
                  }`}
                >
                  {tier.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>

        <p
          data-reveal="fade-up"
          className="mt-4 max-w-[70ch] text-xs leading-relaxed text-ink-soft"
        >
          No account exists, no payment is taken, and no membership is created.
          The form on the next page confirms in-page only.
        </p>
      </div>
    </section>
  );
};

export default Membership;
