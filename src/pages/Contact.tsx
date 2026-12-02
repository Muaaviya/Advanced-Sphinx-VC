import { useEffect, useRef, useState } from "react";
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
        <div className="mx-auto grid max-w-[1180px] items-start gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
          <aside className="text-paper lg:sticky lg:top-24">
            <h1
              data-motion-text="words"
              className="max-w-[9ch] font-display text-[clamp(3rem,5.8vw,5.1rem)] leading-[0.9] tracking-[-0.035em]"
            >
              Write to the house
            </h1>
            <p
              data-reveal="fade-up"
              className="mt-5 max-w-[38ch] text-sm leading-relaxed text-paper/75"
            >
              A request is not a booking. Tell the concierge what you have in
              mind, and the house will answer with what is still open.
            </p>

            <dl data-reveal-group className="mt-8 border-t border-gold/35">
              <div data-reveal-item className="border-b border-gold/20 py-4">
                <dt className="folio text-gold">By letter</dt>
                <dd className="mt-1">
                  <a
                    href="mailto:concierge@advancedsphinx.example"
                    className="text-sm text-paper underline decoration-gold/50 underline-offset-4 hover:text-gold"
                  >
                    concierge@advancedsphinx.example
                  </a>
                </dd>
              </div>
              <div data-reveal-item className="border-b border-gold/20 py-4">
                <dt className="folio text-gold">Reading days</dt>
                <dd className="mt-1 text-sm text-paper/70">
                  Monday to Friday, in the fiction.
                </dd>
              </div>
              <div data-reveal-item className="border-b border-gold/20 py-4">
                <dt className="folio text-gold">Reply</dt>
                <dd className="mt-1 text-pretty text-sm text-paper/70">
                  Immediately, on this page. No message leaves the browser.
                </dd>
              </div>
            </dl>

            <p
              data-reveal="fade-up"
              data-reveal-delay="0.06"
              className="mt-5 max-w-[36ch] text-xs leading-relaxed text-paper/65"
            >
              Advanced Sphinx is a fictional demo. The address is illustrative
              and uses a reserved domain. No payment, account, or booking is
              created.
            </p>
          </aside>

          <div
            data-reveal="fade-up"
            className="bg-paper text-ink shadow-[0_28px_70px_rgba(0,0,0,0.35)]"
          >
            <div className="p-6 sm:p-9">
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

                  <div className="mt-6 grid gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-ink"
                      >
                        Name
                      </label>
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
                        className="mt-2 min-h-11 w-full border border-ink/35 bg-transparent px-3 text-sm text-ink transition-colors placeholder:text-ink-soft/85 focus:border-rubric focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rubric"
                        placeholder="A name the desk can use"
                      />
                      {errors.name && (
                        <p
                          id="name-error"
                          className="mt-1.5 text-xs text-rubric"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-ink"
                      >
                        Email
                      </label>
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
                        className="mt-2 min-h-11 w-full border border-ink/35 bg-transparent px-3 text-sm text-ink transition-colors placeholder:text-ink-soft/85 focus:border-rubric focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rubric"
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          className="mt-1.5 text-xs text-rubric"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-ink"
                      >
                        Subject
                      </label>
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
                        className="mt-2 min-h-11 w-full border border-ink/35 bg-transparent px-3 text-sm text-ink transition-colors placeholder:text-ink-soft/85 focus:border-rubric focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rubric"
                        placeholder="Seat request, membership, or a question"
                      />
                      {errors.subject && (
                        <p
                          id="subject-error"
                          className="mt-1.5 text-xs text-rubric"
                        >
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-ink"
                      >
                        Message
                      </label>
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
                        className="mt-2 w-full resize-y border border-ink/35 bg-transparent px-3 py-3 text-sm leading-relaxed text-ink transition-colors placeholder:text-ink-soft/85 focus:border-rubric focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rubric"
                        placeholder="The room, table, or passage you have in mind."
                      />
                      {errors.message && (
                        <p
                          id="message-error"
                          className="mt-1.5 text-xs text-rubric"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>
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
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
