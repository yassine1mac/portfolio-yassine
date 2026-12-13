import { useEffect } from "react";

export default function useFinish(paused) {
  useEffect(() => {
    if (paused || !matchMedia("(hover:hover) and (pointer:fine)").matches)
      return;
    const spot = document.querySelector(".spot");
    let current, frame;
    function clear() {
      current?.style.removeProperty("--mx");
      current?.style.removeProperty("--my");
      current = null;
    }
    function move({ clientX, clientY, target }) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        spot.style.transform =
          "translate3d(" + clientX + "px," + clientY + "px,0)";
        const el = target.closest(".btn,.row");
        if (current !== el) clear();
        if (!el) return;
        current = el;
        const rect = el.getBoundingClientRect();
        el.style.setProperty(
          "--mx",
          ((clientX - rect.left) / rect.width - 0.5).toFixed(3),
        );
        el.style.setProperty(
          "--my",
          ((clientY - rect.top) / rect.height - 0.5).toFixed(3),
        );
      });
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", clear, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      clear();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", clear);
    };
  }, [paused]);
}
