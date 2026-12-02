import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-gold/40 bg-wine-deep px-5 pb-8 pt-14 sm:px-6">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-10 border-b border-gold/25 pb-12 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Link
              to="/"
              className="inline-flex min-h-11 items-center gap-2 font-display text-xl tracking-[0.06em] text-paper"
            >
              Advanced <span className="text-gold">Sphinx</span>
            </Link>
            <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-paper/75">
              A fictional house for rare rooms, private tables, and passages
              worth the journey.
            </p>
          </div>

          <div>
            <h2 className="folio text-gold">The programme</h2>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  to="/#program"
                  className="flex min-h-11 items-center text-sm text-paper/70 underline-offset-4 hover:text-paper hover:underline"
                >
                  This season
                </Link>
              </li>
              <li>
                <Link
                  to="/#membership"
                  className="flex min-h-11 items-center text-sm text-paper/70 underline-offset-4 hover:text-paper hover:underline"
                >
                  Membership
                </Link>
              </li>
              <li>
                <Link
                  to="/#questions"
                  className="flex min-h-11 items-center text-sm text-paper/70 underline-offset-4 hover:text-paper hover:underline"
                >
                  Questions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="folio text-gold">The house</h2>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  to="/#house"
                  className="flex min-h-11 items-center text-sm text-paper/70 underline-offset-4 hover:text-paper hover:underline"
                >
                  Who keeps it
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="flex min-h-11 items-center text-sm text-paper/70 underline-offset-4 hover:text-paper hover:underline"
                >
                  Correspondence
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="flex min-h-11 items-center text-sm text-paper/70 underline-offset-4 hover:text-paper hover:underline"
                >
                  Terms of the season
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="folio text-gold">Written to</h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/70">
              The concierge reads on weekdays.
              <br />
              <a
                href="mailto:concierge@advancedsphinx.example"
                className="text-paper underline decoration-gold/60 underline-offset-4 hover:text-gold"
              >
                concierge@advancedsphinx.example
              </a>
            </p>
            <p className="mt-4 text-xs leading-relaxed text-paper/65">
              The address is illustrative and uses a reserved domain.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-paper/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} Advanced Sphinx. Illustrative
            demo. No real bookings, payments, or endorsements.
          </p>
          <Link
            to="/"
            className="inline-flex min-h-11 items-center underline decoration-gold/50 underline-offset-4 hover:text-gold"
          >
            Back to the cover
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
