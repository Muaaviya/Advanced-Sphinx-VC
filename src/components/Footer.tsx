import { Link } from "react-router-dom";

type FooterLinkProps = {
  to: string;
  index: string;
  children: string;
};

const FooterLink = ({ to, index, children }: FooterLinkProps) => (
  <li className="border-t border-gold/15">
    <Link
      to={to}
      className="group flex min-h-11 items-center gap-4 text-sm text-paper/70 transition-colors hover:text-paper group-focus-visible:text-paper"
    >
      <span className="w-5 shrink-0 font-mono text-[0.6875rem] tracking-[0.08em] text-gold/90 transition-colors group-hover:text-gold group-focus-visible:text-gold">
        {index}
      </span>
      <span className="transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="ml-auto text-gold opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        &rarr;
      </span>
    </Link>
  </li>
);

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      data-footer
      className="overflow-hidden border-t border-gold/40 bg-wine-deep text-paper"
    >
      <div className="border-b border-dashed border-gold/40 bg-paper-deep text-ink">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-1.5 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="folio text-gold-deep">End paper &middot; colophon</p>
          <p className="folio text-ink-soft">
            The season book &middot; Vol. I &middot; No. 06
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1180px] px-5 sm:px-6">
        <div
          data-footer-grid
          className="grid gap-10 py-14 lg:grid-cols-[190px_minmax(0,1fr)_250px] lg:gap-12 lg:py-20"
        >
          <div data-footer-item>
            <p className="folio text-gold">Edition</p>
            <div
              data-footer-rule
              aria-hidden="true"
              className="mt-5 h-px w-12 bg-gold/70"
            />
            <div className="mt-5 space-y-1">
              <p className="folio text-paper/60">Folio XII / XII</p>
              <p className="folio text-paper/60">Illustrative edition</p>
            </div>
            <p className="mt-6 max-w-[22ch] text-xs leading-relaxed text-paper/65">
              A fictional house for rare rooms, private tables, and passages
              worth the journey. Every detail is illustrative.
            </p>
          </div>

          <div className="lg:border-l lg:border-gold/20 lg:pl-10 xl:pl-12">
            <h2
              data-footer-title
              className="max-w-[17ch] font-display text-[clamp(2.7rem,5.6vw,5.2rem)] leading-[0.9] tracking-[-0.035em] text-paper"
            >
              The season closes.
              <br />
              <em className="italic text-gold">The book stays open.</em>
            </h2>

            <div
              data-footer-contents
              className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2"
            >
              <nav aria-label="The programme">
                <h3 className="folio text-gold">Contents</h3>
                <ul className="mt-2">
                  <FooterLink to="/#program" index="I">
                    This season
                  </FooterLink>
                  <FooterLink to="/#membership" index="II">
                    Membership
                  </FooterLink>
                  <FooterLink to="/#questions" index="III">
                    Questions
                  </FooterLink>
                </ul>
              </nav>

              <nav aria-label="The house">
                <h3 className="folio text-gold">The house</h3>
                <ul className="mt-2">
                  <FooterLink to="/#house" index="IV">
                    Who keeps it
                  </FooterLink>
                  <FooterLink to="/contact" index="V">
                    Correspondence
                  </FooterLink>
                  <FooterLink to="/terms" index="VI">
                    Terms of the season
                  </FooterLink>
                </ul>
              </nav>
            </div>
          </div>

          <div
            data-footer-item
            className="lg:border-l lg:border-gold/20 lg:pl-10"
          >
            <p className="folio text-gold">Correspondence</p>
            <p className="mt-5 text-sm leading-relaxed text-paper/70">
              The concierge reads on weekdays.
            </p>
            <a
              href="mailto:concierge@advancedsphinx.example"
              className="mt-2 inline-block text-sm text-paper underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold"
            >
              concierge@advancedsphinx.example
            </a>
            <p className="mt-4 text-xs leading-relaxed text-paper/60">
              The address is illustrative and uses a reserved domain.
            </p>

            <div className="mt-9 border-t border-gold/20 pt-5">
              <p className="folio text-gold">Set in</p>
              <p className="mt-3 text-xs leading-relaxed text-paper/65">
                Bodoni Moda, Archivo, and Courier Prime. Warm paper, house wine,
                and muted gold, composed as a season book.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gold/25 py-8 sm:py-10">
          <p
            data-footer-wordmark
            className="font-display text-[clamp(3.2rem,11.5vw,8.4rem)] leading-[0.86] tracking-[-0.045em] text-paper/90 sm:leading-[0.72]"
          >
            <span className="block sm:inline">Advanced</span>{" "}
            <span className="block text-gold sm:inline">Sphinx</span>
          </p>

          <div className="mt-6 flex flex-col gap-4 text-xs text-paper/60 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[70ch]">
              &copy; {year} Advanced Sphinx. Illustrative demo. No real
              bookings, payments, or endorsements.
            </p>
            <Link
              to="/"
              data-magnetic="0.08"
              className="group inline-flex min-h-11 items-center gap-3 border border-gold/35 px-4 text-[0.6875rem] uppercase tracking-[0.18em] text-paper transition-colors hover:bg-gold hover:text-wine-deep"
            >
              Back to the cover
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              >
                &uarr;
              </span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
