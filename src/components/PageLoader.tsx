import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { getLenis } from "@/lib/lenis";

const motionAllowed = () =>
  typeof window !== "undefined" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const statusFor = (value: number) => {
  if (value < 28) return "Gathering signatures";
  if (value < 54) return "Sewing the spine";
  if (value < 80) return "Stamping the crest";
  if (value < 100) return "Opening the season";
  return "The season is set";
};

const PageLoader = () => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      window.location.pathname === "/" &&
      !window.location.hash &&
      motionAllowed()
    );
  });

  const overlayRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);
  const crestRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const exitStartedRef = useRef(false);

  useLayoutEffect(() => {
    if (!visible) return;

    const overlay = overlayRef.current;
    const frame = frameRef.current;
    const stage = stageRef.current;
    const float = floatRef.current;
    const tilt = tiltRef.current;
    const page = pageRef.current;
    const cover = coverRef.current;
    const ribbon = ribbonRef.current;
    const crest = crestRef.current;
    const title = titleRef.current;
    const progressBar = progressRef.current;
    const counter = counterRef.current;
    const status = statusRef.current;

    if (
      !overlay ||
      !frame ||
      !stage ||
      !float ||
      !tilt ||
      !page ||
      !cover ||
      !ribbon ||
      !crest ||
      !title ||
      !progressBar ||
      !counter ||
      !status
    ) {
      return;
    }

    const html = document.documentElement;
    const body = document.body;
    const compact = window.matchMedia("(max-width: 639px)").matches;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const scrollFrame = window.requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      getLenis()?.stop();
    });

    const progress = { value: 0 };
    const updateProgress = () => {
      const value = Math.round(progress.value);
      counter.textContent = String(value).padStart(2, "0");
      status.textContent = statusFor(progress.value);
      gsap.set(progressBar, { scaleX: progress.value / 100 });
    };

    const context = gsap.context(() => {
      gsap.set(overlay, { clipPath: "inset(0% 0% 0% 0%)" });
      gsap.set(tilt, { rotateX: 5, rotateY: -7 });
      updateProgress();

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

      intro
        .from(frame, { autoAlpha: 0, scale: 0.965, duration: 0.9 }, 0)
        .from(
          overlay.querySelectorAll("[data-loader-chrome]"),
          { y: 10, autoAlpha: 0, duration: 0.65, stagger: 0.1 },
          0.12,
        )
        .from(stage, { autoAlpha: 0, y: 34, duration: 0.95 }, 0.05)
        .from(
          tilt,
          {
            rotateX: 18,
            rotateY: -22,
            y: 22,
            duration: 1.15,
            ease: "power4.out",
          },
          0.1,
        )
        .from(ribbon, { yPercent: -120, autoAlpha: 0, duration: 0.8 }, 0.48)
        .from(
          crest,
          {
            scale: 1.35,
            rotate: -10,
            autoAlpha: 0,
            filter: "blur(6px)",
            duration: 0.75,
            ease: "power4.out",
          },
          0.6,
        )
        .from(
          title.children,
          {
            yPercent: 115,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.08,
          },
          0.62,
        )
        .to(
          progress,
          {
            value: 88,
            duration: 1.05,
            ease: "power2.inOut",
            onUpdate: updateProgress,
          },
          0.45,
        );

      gsap.to(float, {
        y: -7,
        duration: 2.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, overlay);

    let removePointer: (() => void) | undefined;

    if (!window.matchMedia("(pointer: coarse)").matches) {
      const rotateY = gsap.quickTo(tilt, "rotateY", {
        duration: 0.8,
        ease: "power3.out",
      });
      const rotateX = gsap.quickTo(tilt, "rotateX", {
        duration: 0.8,
        ease: "power3.out",
      });

      const handlePointer = (event: PointerEvent) => {
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;
        rotateY(-7 + x * 12);
        rotateX(5 - y * 8);
      };

      overlay.addEventListener("pointermove", handlePointer);
      removePointer = () => {
        overlay.removeEventListener("pointermove", handlePointer);
        gsap.killTweensOf(tilt);
      };
    }

    const centerSpread = () => {
      const currentX = Number(gsap.getProperty(tilt, "x")) || 0;
      const coverRect = cover.getBoundingClientRect();
      const pageRect = page.getBoundingClientRect();
      const stageRect = stage.getBoundingClientRect();
      const spreadCenter =
        (Math.min(coverRect.left, pageRect.left) +
          Math.max(coverRect.right, pageRect.right)) /
        2;
      const targetCenter = stageRect.left + stageRect.width / 2;
      const nextX = Math.max(0, currentX + targetCenter - spreadCenter);
      gsap.set(tilt, { x: nextX });
    };

    const finish = () => {
      if (exitStartedRef.current) return;
      exitStartedRef.current = true;

      removePointer?.();
      removePointer = undefined;
      gsap.killTweensOf(tilt);

      const exit = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => setVisible(false),
      });

      exit
        .to(progress, {
          value: 100,
          duration: 0.28,
          ease: "power2.out",
          onUpdate: updateProgress,
        })
        .to(
          ribbon,
          { y: -220, autoAlpha: 0, duration: 0.45, ease: "power2.in" },
          0.04,
        )
        .to(
          cover,
          {
            rotateY: -158,
            duration: 0.64,
            ease: "power4.inOut",
            onUpdate: centerSpread,
          },
          0.14,
        )
        .to(
          tilt,
          {
            rotateY: compact ? 5 : 9,
            rotateX: 1,
            scale: compact ? 0.8 : 1.04,
            duration: 0.64,
            ease: "power3.inOut",
            onComplete: centerSpread,
          },
          0.14,
        )
        .to({}, { duration: 0.26 }, 0.78)
        .to(
          stage,
          { autoAlpha: 0, y: -28, duration: 0.48, ease: "power2.in" },
          1.04,
        )
        .to(
          overlay,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 0.76,
            ease: "power4.inOut",
          },
          1.04,
        );
    };

    const minimumTime = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 1500);
    });

    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    const pageReady = new Promise<void>((resolve) => {
      if (document.readyState === "complete") {
        resolve();
        return;
      }
      window.addEventListener("load", () => resolve(), { once: true });
    });

    const assetsReady = Promise.all([
      fontsReady.catch(() => undefined),
      pageReady,
    ]);

    const fallback = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 4500);
    });

    let cancelled = false;
    Promise.race([Promise.all([minimumTime, assetsReady]), fallback]).then(
      () => {
        if (!cancelled) finish();
      },
    );

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(scrollFrame);
      removePointer?.();
      context.revert();
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
      getLenis()?.start();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      data-page-loader
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[100] overflow-hidden bg-wine-deep text-paper"
    >
      <span className="sr-only">Opening the season book.</span>

      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_44%,rgba(194,162,90,0.16),transparent_56%)]" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(243,234,214,0.022)_0_1px,transparent_1px_3px)]" />

        <div
          ref={frameRef}
          className="absolute inset-3 border border-gold/25 sm:inset-5"
        >
          <span className="absolute -left-px -top-px block h-3 w-3 border-l border-t border-gold/80" />
          <span className="absolute -right-px -top-px block h-3 w-3 border-r border-t border-gold/80" />
          <span className="absolute -bottom-px -left-px block h-3 w-3 border-b border-l border-gold/80" />
          <span className="absolute -bottom-px -right-px block h-3 w-3 border-b border-r border-gold/80" />
        </div>

        <div className="absolute inset-x-6 top-6 flex items-start justify-between gap-4 sm:inset-x-10 sm:top-9">
          <p data-loader-chrome className="folio text-paper/60">
            Advanced Sphinx
          </p>
          <p data-loader-chrome className="folio text-gold">
            Season book · MMXXVI
          </p>
        </div>

        <div className="absolute inset-0 flex items-center justify-center px-6 pb-32 pt-28">
          <div ref={stageRef} className="loader-stage">
            <div ref={floatRef} className="loader-float">
              <div ref={tiltRef} className="loader-tilt">
                <div className="loader-book">
                  <div className="loader-book-shadow" />
                  <div className="loader-spine" />
                  <div className="loader-page-edge" />

                  <div ref={pageRef} className="loader-page">
                    <div className="flex h-full flex-col px-5 py-6 sm:px-7 sm:py-8">
                      <p className="folio text-gold-deep">Plate I</p>

                      <div className="mt-auto">
                        <p className="font-display text-[clamp(1.5rem,2.4vw,2.35rem)] leading-[0.94] tracking-[-0.035em] text-ink">
                          The art of
                          <br />
                          <em className="text-rubric">arriving</em>
                        </p>
                        <span className="mt-4 block h-px w-12 bg-gold-deep/70" />
                        <p className="mt-3 font-sans text-[0.6rem] uppercase leading-relaxed tracking-[0.16em] text-ink-soft">
                          A season of rare rooms
                          <br />
                          and private tables
                        </p>
                      </div>

                      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                        <span className="folio text-ink-soft">
                          Members&rsquo; edition
                        </span>
                        <span className="font-mono text-[0.6rem] text-gold-deep">
                          1
                        </span>
                      </div>
                    </div>
                  </div>

                  <div ref={coverRef} className="loader-cover">
                    <div className="loader-cover-face loader-cover-front">
                      <div className="absolute inset-2 border border-ink/45" />
                      <div className="absolute inset-3 border border-gold/55" />

                      <div className="relative flex h-full flex-col items-center justify-between px-5 py-6 text-ink sm:px-7 sm:py-8">
                        <p className="folio self-start text-gold-deep">
                          <span className="hidden sm:inline">The </span>season
                          book
                        </p>

                        <div className="flex flex-1 flex-col items-center justify-center">
                          <div
                            ref={crestRef}
                            className="flex h-12 w-12 items-center justify-center border border-gold-deep/70 bg-paper-deep/60 sm:h-14 sm:w-14"
                          >
                            <span className="font-display text-lg tracking-[0.08em] text-ink sm:text-xl">
                              AS
                            </span>
                          </div>

                          <div
                            ref={titleRef}
                            className="mt-5 text-center font-display text-[clamp(1.55rem,2.6vw,2.5rem)] leading-[0.92] tracking-[-0.04em]"
                          >
                            <span className="block">Advanced</span>
                            <span className="block italic text-rubric">
                              Sphinx
                            </span>
                          </div>

                          <span className="mt-4 block h-px w-14 bg-gold-deep/60" />
                          <p className="mt-3 font-sans text-[0.58rem] uppercase tracking-[0.18em] text-ink-soft">
                            Private edition
                          </p>
                        </div>

                        <p className="font-mono text-[0.6rem] tracking-[0.14em] text-gold-deep">
                          MMXXVI
                        </p>
                      </div>
                    </div>

                    <div className="loader-cover-face loader-cover-back">
                      <div className="absolute inset-2 border border-gold-deep/30" />
                      <div className="relative flex h-full flex-col items-center justify-center gap-4 px-6 text-ink">
                        <p className="folio text-gold-deep">Ex libris</p>
                        <span className="font-display text-3xl tracking-[0.08em]">
                          AS
                        </span>
                        <span className="block h-px w-12 bg-gold-deep/60" />
                        <p className="folio text-ink-soft">Advanced Sphinx</p>
                      </div>
                    </div>
                  </div>

                  <div ref={ribbonRef} className="loader-ribbon" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-6 bottom-7 sm:inset-x-10 sm:bottom-10">
          <div className="flex items-end justify-between gap-4 border-b border-gold/20 pb-3">
            <p
              ref={statusRef}
              className="folio text-paper/55"
              data-loader-status
            >
              Gathering signatures
            </p>
            <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-gold">
              <span ref={counterRef} data-loader-counter>
                00
              </span>
              <span className="text-paper/40"> / 100</span>
            </p>
          </div>

          <div className="mt-3 h-px overflow-hidden bg-gold/20">
            <div
              ref={progressRef}
              className="h-px w-full origin-left scale-x-0 bg-gold"
            />
          </div>

          <div className="mt-3 flex items-center justify-between gap-4">
            <p data-loader-chrome className="folio text-paper/40">
              A season in print
            </p>
            <p data-loader-chrome className="folio text-paper/40">
              Please wait
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageLoader;
