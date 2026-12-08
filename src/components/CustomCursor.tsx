import { useEffect, useRef, useState } from "react";

const FINE_POINTER_QUERY = "(pointer: fine) and (hover: hover)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const INTERACTIVE_SELECTOR = [
  "a[href]:not([aria-disabled='true'])",
  "button:not(:disabled):not([aria-disabled='true'])",
  "[role='button']:not([aria-disabled='true'])",
  "summary",
  "label[for]",
  "[tabindex='0']",
  "[data-cursor='interactive']",
].join(",");

const NATIVE_SELECTOR = [
  "input",
  "textarea",
  "select",
  "[contenteditable='true']",
  "[data-cursor='native']",
].join(",");

type CursorState = "default" | "interactive" | "native";

const useCursorEnabled = () => {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia(FINE_POINTER_QUERY);
    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);

    const update = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    update();
    finePointer.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);

    return () => {
      finePointer.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  return enabled;
};

const CustomCursor = () => {
  const enabled = useCursorEnabled();
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [state, setState] = useState<CursorState>("default");
  const [pressed, setPressed] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);

  useEffect(() => {
    if (!enabled) return;

    const root = rootRef.current;
    if (!root) return;

    const html = document.documentElement;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let haloX = x;
    let haloY = y;
    let frame = 0;
    let armed = false;
    let visibleNow = false;
    let stateNow: CursorState = "default";

    const paint = () => {
      root.style.setProperty("--cursor-x", `${x}px`);
      root.style.setProperty("--cursor-y", `${y}px`);
      root.style.setProperty("--cursor-halo-x", `${haloX}px`);
      root.style.setProperty("--cursor-halo-y", `${haloY}px`);
    };

    const loop = () => {
      haloX += (x - haloX) * 0.18;
      haloY += (y - haloY) * 0.18;
      paint();
      frame = window.requestAnimationFrame(loop);
    };

    const arm = () => {
      if (armed) return;
      armed = true;
      html.classList.add("has-custom-cursor");
    };

    const show = () => {
      if (visibleNow) return;
      visibleNow = true;
      setVisible(true);
    };

    const updateState = (target: EventTarget | null) => {
      let next: CursorState = "default";

      if (target instanceof Element) {
        if (target.closest(NATIVE_SELECTOR)) {
          next = "native";
        } else if (target.closest(INTERACTIVE_SELECTOR)) {
          next = "interactive";
        }
      }

      if (next === stateNow) return;
      stateNow = next;
      setState(next);
    };

    const onMove = (event: PointerEvent) => {
      arm();
      x = event.clientX;
      y = event.clientY;
      show();
      updateState(event.target);
    };

    const onOver = (event: PointerEvent) => {
      updateState(event.target);
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      arm();
      x = event.clientX;
      y = event.clientY;
      show();
      updateState(event.target);
      setPressed(true);
      setPulseKey((value) => value + 1);
    };

    const onUp = () => {
      setPressed(false);
    };

    const onLeave = () => {
      visibleNow = false;
      setVisible(false);
      setPressed(false);
    };

    const onEnter = (event: MouseEvent) => {
      if (!armed) return;
      x = event.clientX;
      y = event.clientY;
      haloX = x;
      haloY = y;
      paint();
      show();
    };

    const onBlur = () => {
      visibleNow = false;
      setVisible(false);
      setPressed(false);
    };

    paint();
    frame = window.requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("blur", onBlur);
    html.addEventListener("mouseleave", onLeave);
    html.addEventListener("mouseenter", onEnter);

    return () => {
      window.cancelAnimationFrame(frame);
      html.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("blur", onBlur);
      html.removeEventListener("mouseleave", onLeave);
      html.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={rootRef}
      className="cursor"
      data-visible={visible}
      data-state={state}
      data-pressed={pressed}
      aria-hidden="true"
    >
      <span className="cursor__halo">
        <span className="cursor__halo-mark" />
      </span>
      <span className="cursor__seal">
        <span className="cursor__seal-mark">
          <span className="cursor__monogram">A</span>
        </span>
      </span>
      <span className="cursor__pin">
        <span className="cursor__pin-mark" />
      </span>
      {pulseKey > 0 && (
        <span key={pulseKey} className="cursor__pulse">
          <span className="cursor__pulse-mark" />
        </span>
      )}
    </div>
  );
};

export default CustomCursor;
