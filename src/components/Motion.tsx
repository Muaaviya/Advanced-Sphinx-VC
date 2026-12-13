import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setLenis } from "@/lib/lenis";

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: "power3.out", duration: 0.85 });

const motionAllowed = () =>
  typeof window !== "undefined" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const pointerIsCoarse = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: coarse)").matches;

const splitWords = (element: HTMLElement) => {
  if (element.dataset.motionSplit === "true") return;

  const text = element.textContent?.trim() ?? "";
  if (!text) return;

  const parts = text.split(/(\s+)/);
  element.setAttribute("aria-label", text);
  element.textContent = "";

  let index = 0;
  parts.forEach((part) => {
    if (!part.trim()) {
      element.appendChild(document.createTextNode(part));
      return;
    }

    const mask = document.createElement("span");
    const word = document.createElement("span");

    mask.className = "motion-word-mask";
    mask.setAttribute("aria-hidden", "true");
    word.className = "motion-word";
    word.textContent = part;
    word.style.setProperty("--word-index", String(index));

    mask.appendChild(word);
    element.appendChild(mask);
    index += 1;
  });

  element.dataset.motionSplit = "true";
};

const initHero = (root: HTMLElement) => {
  const hero = root.querySelector<HTMLElement>("[data-hero]");
  if (!hero) return;

  const book = hero.querySelector<HTMLElement>("[data-hero-book]");
  const ribbon = hero.querySelector<HTMLElement>("[data-hero-ribbon]");
  const title = hero.querySelector<HTMLElement>("[data-hero-title]");
  const copy = hero.querySelector<HTMLElement>("[data-hero-copy]");
  const plate = hero.querySelector<HTMLElement>("[data-hero-plate]");
  const rows = hero.querySelectorAll<HTMLElement>("[data-hero-row]");
  const stub = hero.querySelector<HTMLElement>("[data-hero-stub]");
  const footnote = hero.querySelector<HTMLElement>("[data-hero-footnote]");

  if (!book) return;

  const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });

  timeline.from(book, {
    y: 34,
    autoAlpha: 0,
    scale: 0.992,
    duration: 1.05,
  });

  if (ribbon) {
    timeline.from(
      ribbon,
      { yPercent: -130, autoAlpha: 0, duration: 0.85, ease: "power3.out" },
      0.3,
    );
  }

  if (title) {
    timeline.fromTo(
      title,
      { y: 28, autoAlpha: 0, filter: "blur(10px)" },
      { y: 0, autoAlpha: 1, filter: "blur(0px)", duration: 0.95 },
      0.18,
    );
  }

  if (copy) {
    timeline.from(copy, { y: 18, autoAlpha: 0, duration: 0.8 }, 0.32);
  }

  if (plate) {
    timeline.fromTo(
      plate,
      { clipPath: "inset(0 0 100% 0)", scale: 1.03 },
      { clipPath: "inset(0 0 0% 0)", scale: 1, duration: 1 },
      0.35,
    );
  }

  if (rows.length) {
    timeline.from(
      rows,
      { y: 14, autoAlpha: 0, duration: 0.65, stagger: 0.055 },
      0.48,
    );
  }

  if (stub) {
    timeline.from(stub, { y: 18, autoAlpha: 0, duration: 0.8 }, 0.62);
  }

  if (footnote) {
    timeline.from(footnote, { autoAlpha: 0, duration: 0.6 }, 0.7);
  }

  gsap.to(book, {
    yPercent: -5,
    ease: "none",
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "bottom top",
      scrub: 1.2,
    },
  });
};

const initTextReveals = (root: HTMLElement) => {
  root
    .querySelectorAll<HTMLElement>("[data-motion-text='words']")
    .forEach((element) => {
      splitWords(element);
      const words = element.querySelectorAll<HTMLElement>(".motion-word");
      if (!words.length) return;

      gsap.fromTo(
        words,
        { yPercent: 110, autoAlpha: 0, filter: "blur(8px)" },
        {
          yPercent: 0,
          autoAlpha: 1,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.055,
          scrollTrigger: {
            trigger: element,
            start: "top 86%",
            once: true,
          },
        },
      );
    });
};

const revealPresets = {
  "fade-up": {
    from: { y: 30, autoAlpha: 0 },
    to: { y: 0, autoAlpha: 1 },
  },
  "blur-in": {
    from: { y: 18, autoAlpha: 0, filter: "blur(10px)" },
    to: { y: 0, autoAlpha: 1, filter: "blur(0px)" },
  },
  scale: {
    from: { scale: 0.97, autoAlpha: 0 },
    to: { scale: 1, autoAlpha: 1 },
  },
};

const initScrollReveals = (root: HTMLElement) => {
  root.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>("[data-reveal-item]");
    if (!items.length) return;

    gsap.from(items, {
      y: 26,
      autoAlpha: 0,
      duration: 0.85,
      stagger: 0.07,
      scrollTrigger: {
        trigger: group,
        start: "top 84%",
        once: true,
      },
    });
  });

  root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
    const preset =
      revealPresets[element.dataset.reveal as keyof typeof revealPresets] ??
      revealPresets["fade-up"];

    gsap.fromTo(element, preset.from, {
      ...preset.to,
      duration: 0.9,
      ease: "power4.out",
      delay: Number(element.dataset.revealDelay || 0),
      scrollTrigger: {
        trigger: element,
        start: "top 84%",
        once: true,
      },
    });
  });

  const batchItems = root.querySelectorAll<HTMLElement>("[data-batch-reveal]");
  if (!batchItems.length) return;

  gsap.set(batchItems, { y: 18, autoAlpha: 0 });
  ScrollTrigger.batch(batchItems, {
    start: "top 92%",
    once: true,
    onEnter: (elements) => {
      gsap.to(elements, {
        y: 0,
        autoAlpha: 1,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.06,
        overwrite: true,
      });
    },
  });
};

const initFooter = (footer: HTMLElement) => {
  const grid = footer.querySelector<HTMLElement>("[data-footer-grid]");
  const rule = footer.querySelector<HTMLElement>("[data-footer-rule]");
  const title = footer.querySelector<HTMLElement>("[data-footer-title]");
  const contents = footer.querySelector<HTMLElement>("[data-footer-contents]");
  const items = footer.querySelectorAll<HTMLElement>("[data-footer-item]");
  const wordmark = footer.querySelector<HTMLElement>("[data-footer-wordmark]");

  if (rule) {
    gsap.fromTo(
      rule,
      { scaleX: 0 },
      {
        scaleX: 1,
        transformOrigin: "left center",
        duration: 1.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: grid ?? footer,
          start: "top 88%",
          once: true,
        },
      },
    );
  }

  if (title) {
    gsap.fromTo(
      title,
      { y: 32, autoAlpha: 0, filter: "blur(8px)" },
      {
        y: 0,
        autoAlpha: 1,
        filter: "blur(0px)",
        duration: 1.05,
        ease: "power4.out",
        scrollTrigger: {
          trigger: title,
          start: "top 88%",
          once: true,
        },
      },
    );
  }

  if (contents) {
    gsap.from(contents, {
      y: 18,
      autoAlpha: 0,
      duration: 0.9,
      delay: 0.08,
      ease: "power4.out",
      scrollTrigger: {
        trigger: contents,
        start: "top 90%",
        once: true,
      },
    });
  }

  if (items.length) {
    gsap.from(items, {
      y: 22,
      autoAlpha: 0,
      duration: 0.9,
      stagger: 0.08,
      ease: "power4.out",
      scrollTrigger: {
        trigger: grid ?? footer,
        start: "top 84%",
        once: true,
      },
    });
  }

  if (wordmark) {
    gsap.from(wordmark, {
      yPercent: 18,
      autoAlpha: 0,
      duration: 1.15,
      ease: "power4.out",
      scrollTrigger: {
        trigger: wordmark,
        start: "top 96%",
        once: true,
      },
    });
  }
};

const initAccordions = (root: HTMLElement) => {
  const cleanups: Array<() => void> = [];
  const controllers: Array<{
    element: HTMLDetailsElement;
    isOpen: () => boolean;
    close: () => void;
  }> = [];

  root
    .querySelectorAll<HTMLDetailsElement>("[data-accordion]")
    .forEach((details) => {
      const summary = details.querySelector<HTMLElement>("summary");
      const content = details.querySelector<HTMLElement>(
        "[data-accordion-content]",
      );
      if (!summary || !content) return;

      let isOpen = details.open;

      details.dataset.accordionState = isOpen ? "open" : "closed";
      content.style.overflow = "hidden";

      const settle = (open: boolean) => {
        details.open = open;
        details.dataset.accordionState = open ? "open" : "closed";
        content.style.height = open ? "auto" : "";
        content.style.opacity = open ? "1" : "";
        content.style.willChange = "";
        ScrollTrigger.refresh();
      };

      const animate = (open: boolean) => {
        isOpen = open;
        details.dataset.accordionState = open ? "open" : "closed";
        content.style.willChange = "height, opacity";

        const wasClosed = !details.open;
        const currentHeight = wasClosed
          ? 0
          : content.getBoundingClientRect().height;
        const currentOpacity = wasClosed
          ? 0
          : Number.parseFloat(window.getComputedStyle(content).opacity) || 0;

        gsap.killTweensOf(content);

        if (open) {
          details.open = true;
          gsap.set(content, { height: currentHeight, opacity: currentOpacity });
        }

        gsap.fromTo(
          content,
          { height: currentHeight, opacity: currentOpacity },
          {
            height: open ? content.scrollHeight : 0,
            opacity: open ? 1 : 0,
            duration: 0.26,
            ease: "power2.out",
            overwrite: true,
            onComplete: () => settle(open),
          },
        );
      };

      controllers.push({
        element: details,
        isOpen: () => isOpen,
        close: () => animate(false),
      });

      const handleClick = (event: MouseEvent) => {
        event.preventDefault();

        if (!isOpen) {
          controllers.forEach((controller) => {
            if (controller.element !== details && controller.isOpen()) {
              controller.close();
            }
          });
        }

        animate(!isOpen);
      };

      summary.addEventListener("click", handleClick);

      cleanups.push(() => {
        summary.removeEventListener("click", handleClick);
        gsap.killTweensOf(content);
        content.style.willChange = "";
        gsap.set(content, { clearProps: "height,opacity,overflow" });
        delete details.dataset.accordionState;
      });
    });

  return () => cleanups.forEach((cleanup) => cleanup());
};

const initInteractive = (root: HTMLElement) => {
  if (pointerIsCoarse()) return () => {};

  const cleanups: Array<() => void> = [];

  root.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((element) => {
    const strength = Number(element.dataset.magnetic || 0.12);
    const xTo = gsap.quickTo(element, "x", {
      duration: 0.45,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(element, "y", {
      duration: 0.45,
      ease: "power3.out",
    });

    const handleMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      xTo((event.clientX - rect.left - rect.width / 2) * strength);
      yTo((event.clientY - rect.top - rect.height / 2) * strength);
    };

    const handleLeave = () => {
      xTo(0);
      yTo(0);
    };

    element.addEventListener("pointermove", handleMove);
    element.addEventListener("pointerleave", handleLeave);

    cleanups.push(() => {
      element.removeEventListener("pointermove", handleMove);
      element.removeEventListener("pointerleave", handleLeave);
      gsap.killTweensOf(element);
      gsap.set(element, { clearProps: "transform" });
    });
  });

  root
    .querySelectorAll<HTMLElement>("[data-mouse-parallax]")
    .forEach((section) => {
      const layers = Array.from(
        section.querySelectorAll<HTMLElement>("[data-mouse-depth]"),
      ).map((layer) => ({
        xTo: gsap.quickTo(layer, "x", {
          duration: 0.8,
          ease: "power3.out",
        }),
        yTo: gsap.quickTo(layer, "y", {
          duration: 0.8,
          ease: "power3.out",
        }),
        depth: Number(layer.dataset.mouseDepth || 0.04),
      }));

      if (!layers.length) return;

      const handleMove = (event: PointerEvent) => {
        const rect = section.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;

        layers.forEach(({ xTo, yTo, depth }) => {
          xTo(x * depth);
          yTo(y * depth);
        });
      };

      const handleLeave = () => {
        layers.forEach(({ xTo, yTo }) => {
          xTo(0);
          yTo(0);
        });
      };

      section.addEventListener("pointermove", handleMove);
      section.addEventListener("pointerleave", handleLeave);

      cleanups.push(() => {
        section.removeEventListener("pointermove", handleMove);
        section.removeEventListener("pointerleave", handleLeave);
        layers.forEach(({ xTo, yTo }) => {
          xTo(0);
          yTo(0);
        });
      });
    });

  return () => cleanups.forEach((cleanup) => cleanup());
};

const Motion = () => {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if (!motionAllowed()) return;

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      anchors: false,
      autoRaf: false,
      respectReducedMotion: true,
    });

    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh).catch(() => {});

    return () => {
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  useLayoutEffect(() => {
    if (!motionAllowed()) return;

    const root = document.getElementById("main-content");
    if (!root) return;

    const footer = document.querySelector<HTMLElement>("[data-footer]");

    let cleanupAccordions: (() => void) | undefined;
    let cleanupInteractive: (() => void) | undefined;

    const context = gsap.context(() => {
      initHero(root);
      initTextReveals(root);
      initScrollReveals(root);
      if (footer) initFooter(footer);
      cleanupAccordions = initAccordions(root);
      cleanupInteractive = initInteractive(document.body);
    }, root);

    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.cancelAnimationFrame(frame);
      cleanupAccordions?.();
      cleanupInteractive?.();
      context.revert();
    };
  }, [pathname]);

  return null;
};

export default Motion;
