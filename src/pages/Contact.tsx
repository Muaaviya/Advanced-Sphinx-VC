import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { getLenis } from "@/lib/lenis";
import { formatFare, seasonEntries } from "@/lib/program";

type FieldName = "name" | "email" | "subject" | "message";
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;

const emptyForm: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const tierNames: Record<string, string> = {
  balcony: "the Balcony",
  stalls: "the Stalls",
  box: "the Box",
};

const fieldClass =
  "min-h-11 w-full border-x-0 border-t-0 border-b border-ink/35 bg-transparent px-0 py-2 text-sm text-ink transition-colors placeholder:text-ink-soft/85 focus:border-rubric focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rubric";

const validate = (values: FormValues): FormErrors => {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please write a name the concierge can use.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please write a complete email address.";
  }

  if (values.subject.trim().length < 3) {
    errors.subject = "Please give the letter a subject.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Please write at least a sentence or two.";
  }

  return errors;
};

type FieldFrameProps = {
  id: FieldName;
  label: string;
  error?: string;
  children: ReactNode;
};

const FieldFrame = ({ id, label, error, children }: FieldFrameProps) => (
  <div className="grid gap-2 border-b border-ink/20 py-4 sm:grid-cols-[5.5rem_1fr] sm:gap-4">
    <label htmlFor={id} className="folio pt-1.5 text-gold-deep">
      {label}
    </label>
    <div>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-rubric">
          {error}
        </p>
      )}
    </div>
  </div>
);

const Contact = () => {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const successRef = useRef<HTMLHeadingElement>(null);
  const successPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const experience = searchParams.get("experience");
    const tier = searchParams.get("tier");
    const selected = seasonEntries.find((entry) => entry.id === experience);

    if (selected) {
      setFormData((current) => ({
        ...current,
        subject: current.subject || "Seat request",
        message:
          current.message ||
          `I would like to request ${selected.title} on ${selected.date} at ${selected.house}. The members' rate shown is ${formatFare(selected.member)}.`,
      }));
      return;
    }

    const tierName = tier ? tierNames[tier] : null;
    if (tierName) {
      setFormData((current) => ({
        ...current,
        subject: current.subject || "Membership request",
        message:
          current.message ||
          `I would like to request ${tierName} membership and the current season book.`,
      }));
    }
  }, [searchParams]);

  useEffect(() => {
    if (!submitted) return;

    successRef.current?.focus({ preventScroll: true });
    const lenis = getLenis();
    if (successPanelRef.current) {
      if (lenis) {
        lenis.scrollTo(successPanelRef.current, { duration: 0.9 });
      } else {
        successPanelRef.current.scrollIntoView({ block: "start" });
      }
    }
  }, [submitted]);

  const updateField = (field: FieldName, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(formData);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstField = Object.keys(nextErrors)[0] as FieldName;
      window.requestAnimationFrame(() => {
        document.getElementById(firstField)?.focus();
      });
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(emptyForm);
    setErrors({});
    setSubmitted(false);
    window.requestAnimationFrame(() => {
      document.getElementById("name")?.focus();
    });
  };

  return (
    <div className="min-h-screen bg-wine-deep">
      <Navigation />

      <main
        id="main-content"
        tabIndex={-1}
        className="px-4 py-10 focus:outline-none sm:px-6 lg:py-16"
      >
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-5 flex flex-col gap-2 text-paper/70 sm:flex-row sm:items-end sm:justify-between">
            <p className="folio">Correspondence · MMXXVI</p>
            <p className="folio">The desk is open on weekdays</p>
          </div>

          <div className="grid bg-paper text-ink shadow-[0_28px_70px_rgba(0,0,0,0.35)] lg:grid-cols-[0.78fr_1.22fr]">
            <aside className="flex flex-col bg-paper-deep p-6 text-ink sm:p-9 lg:p-12">
              <div className="max-w-[34ch]">
                <h1
                  data-motion-text="words"
                  className="max-w-[9ch] font-display text-[clamp(3rem,5.8vw,5.1rem)] leading-[0.9] tracking-[-0.035em]"
                >
                  Write to the house
                </h1>
                <p
                  data-reveal="fade-up"
                  className="mt-5 max-w-[38ch] text-sm leading-relaxed text-ink-soft"
                >
                  A request is not a booking. Tell the concierge what you have
                  in mind, and the house will answer with what is still open.
                </p>
              </div>

              <dl data-reveal-group className="mt-8 border-t border-ink/30">
                <div data-reveal-item className="border-b border-ink/20 py-4">
                  <dt className="folio text-gold-deep">By letter</dt>
                  <dd className="mt-1">
                    <a
                      href="mailto:concierge@advancedsphinx.example"
                      className="text-sm text-ink underline decoration-rubric/40 underline-offset-4 hover:text-rubric"
                    >
                      concierge@advancedsphinx.example
                    </a>
                  </dd>
                </div>
                <div data-reveal-item className="border-b border-ink/20 py-4">
                  <dt className="folio text-gold-deep">Reading days</dt>
                  <dd className="mt-1 text-sm text-ink-soft">
                    Monday to Friday, in the fiction.
                  </dd>
                </div>
                <div data-reveal-item className="border-b border-ink/20 py-4">
                  <dt className="folio text-gold-deep">Reply</dt>
                  <dd className="mt-1 text-pretty text-sm text-ink-soft">
                    Immediately, on this page. No message leaves the browser.
                  </dd>
                </div>
              </dl>

              <div className="mt-auto pt-10">
                <div className="border border-ink/30 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-display text-[2.2rem] leading-none">
                        AS
                      </p>
                      <p className="folio mt-2 text-gold-deep">
                        Concierge desk
                      </p>
                    </div>
                    <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-gold-deep">
                      MMXXVI
                    </p>
                  </div>
                  <p className="mt-5 border-t border-dashed border-ink/30 pt-3 text-xs leading-relaxed text-ink-soft">
                    Advanced Sphinx is a fictional demo. The address is
                    illustrative and uses a reserved domain. No payment,
                    account, or booking is created.
                  </p>
                </div>
              </div>
            </aside>

            <div className="border-t border-dashed border-ink/30 p-6 sm:p-9 lg:border-l lg:border-t-0 lg:p-12">
              {submitted ? (
                <div
                  ref={successPanelRef}
                  role="status"
                  aria-live="polite"
                  className="success-panel-enter scroll-mt-24"
                >
                  <p className="folio text-gold-deep">
                    Received · for the desk
                  </p>
                  <h2
                    ref={successRef}
                    tabIndex={-1}
                    className="mt-4 max-w-[16ch] font-display text-[clamp(2.2rem,4vw,3.3rem)] leading-[0.98] tracking-[-0.025em] outline-none"
                  >
                    Your letter is in the book.
                  </h2>
                  <p className="mt-5 max-w-[58ch] text-sm leading-relaxed text-ink-soft">
                    This is a demo acknowledgment. Nothing was sent, stored, or
                    charged. In the fiction, the concierge would reply with the
                    current programme and the seats still open.
                  </p>

                  <div className="mt-7 border-y border-ink/30 py-4">
                    <p className="break-words font-mono text-[0.6875rem] tracking-[0.14em] text-gold-deep">
                      REQUEST · {formData.subject.slice(0, 48)}
                    </p>
                    <p className="mt-2 break-words text-sm text-ink">
                      {formData.name} · {formData.email}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <span className="-rotate-2 border-2 border-rubric px-3 py-1 font-sans text-[0.6875rem] uppercase tracking-[0.18em] text-rubric">
                      Entered in the book
                    </span>
                    <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-gold-deep">
                      NO. 001
                    </p>
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={handleReset}
                      data-magnetic="0.08"
                      className="flex min-h-11 items-center justify-center border border-ink/35 px-5 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-paper"
                    >
                      Write another
                    </button>
                    <Link
                      to="/#program"
                      data-magnetic="0.08"
                      className="flex min-h-11 items-center justify-center bg-rubric px-5 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-paper transition-colors hover:bg-ink"
                    >
                      Back to the programme
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ink/30 pb-4">
                    <h2 className="font-display text-[1.7rem] leading-tight">
                      Request form
                    </h2>
                    <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-gold-deep">
                      NO. 001 · ILLUSTRATIVE
                    </p>
                  </div>
                  <p className="mt-4 max-w-[55ch] text-xs leading-relaxed text-ink-soft">
                    Write in the margin. The concierge reads by the book, not by
                    the clock.
                  </p>

                  <div className="mt-2">
                    <FieldFrame id="name" label="Name" error={errors.name}>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        maxLength={80}
                        value={formData.name}
                        onChange={(event) =>
                          updateField("name", event.target.value)
                        }
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "name-error" : undefined
                        }
                        className={fieldClass}
                        placeholder="A name the desk can use"
                      />
                    </FieldFrame>

                    <FieldFrame id="email" label="Email" error={errors.email}>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        maxLength={254}
                        value={formData.email}
                        onChange={(event) =>
                          updateField("email", event.target.value)
                        }
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "email-error" : undefined
                        }
                        className={fieldClass}
                        placeholder="you@example.com"
                      />
                    </FieldFrame>

                    <FieldFrame
                      id="subject"
                      label="Subject"
                      error={errors.subject}
                    >
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        required
                        maxLength={120}
                        value={formData.subject}
                        onChange={(event) =>
                          updateField("subject", event.target.value)
                        }
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={
                          errors.subject ? "subject-error" : undefined
                        }
                        className={fieldClass}
                        placeholder="Seat request, membership, or a question"
                      />
                    </FieldFrame>

                    <FieldFrame
                      id="message"
                      label="Message"
                      error={errors.message}
                    >
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        required
                        maxLength={2000}
                        value={formData.message}
                        onChange={(event) =>
                          updateField("message", event.target.value)
                        }
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? "message-error" : undefined
                        }
                        className={`${fieldClass} min-h-[9rem] resize-y leading-relaxed`}
                        placeholder="The room, table, or passage you have in mind."
                      />
                    </FieldFrame>
                  </div>

                  <div className="mt-6 flex flex-col gap-4 border-t border-ink/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-[42ch] text-xs leading-relaxed text-ink-soft">
                      No payment. No account. The form confirms in-page only.
                    </p>
                    <button
                      type="submit"
                      data-magnetic="0.08"
                      className="flex min-h-12 items-center justify-center bg-rubric px-6 text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-paper transition-colors hover:bg-ink"
                    >
                      Send the letter
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2 text-paper/60 sm:flex-row sm:items-center sm:justify-between">
            <p className="folio">
              No payment · no account · no message leaves the browser
            </p>
            <Link
              to="/terms"
              className="text-[0.6875rem] uppercase tracking-[0.16em] text-paper/70 underline decoration-gold/40 underline-offset-4 hover:text-gold"
            >
              Terms of the season
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
