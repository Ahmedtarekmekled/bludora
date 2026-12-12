import { useEffect, type RefObject } from "react";
import { useMediaQuery } from "./useMediaQuery";

/** Enhance the visible HTML once per section, without hiding text before hydration. */
export function useSectionEntrances(scope: RefObject<HTMLElement>, route: string) {
  const motionAllowed = useMediaQuery("(prefers-reduced-motion: no-preference)");
  useEffect(() => {
    if (!motionAllowed || !scope.current || !("IntersectionObserver" in window)) return;
    const animations = new Set<Animation>();
    const start = performance.now();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target;
        observer.unobserve(element);
        // Content already on screen at load stays put: no flash after the prerendered HTML paints.
        if (performance.now() - start < 200) continue;
        const line = element.hasAttribute("data-process-line");
        const frames = line
          ? [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }]
          : [{ opacity: 0, transform: "translateY(26px)", filter: "blur(6px)" }, { opacity: 1, transform: "translateY(0)", filter: "blur(0)" }];
        const animation = element.animate(frames, {
          duration: line ? 900 : 720,
          delay: Number(element.getAttribute("data-delay") ?? 0),
          easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards",
        });
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      }
    }, { rootMargin: "0px 0px -60px 0px" });
    // Animate the heading of long sections and individual cards as they arrive.
    const root = scope.current;
    // Stagger the children of any [data-stagger] list.
    root.querySelectorAll("[data-stagger]").forEach(list => Array.from(list.children).forEach((child, i) => {
      child.setAttribute("data-enter", ""); child.setAttribute("data-delay", String(i * 70));
    }));
    const targets = root.querySelectorAll("section h1, section h2, section .section-lede, main header h1, [data-enter], [data-process-line], footer [data-enter]");
    targets.forEach(element => observer.observe(element));
    return () => {
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
    };
  }, [scope, route, motionAllowed]);
}
