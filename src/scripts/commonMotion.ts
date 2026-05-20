/**
 * Microanimaciones compartidas: hover de cards, atajos de teclado, etc.
 */

import { gsap } from "gsap";

let initialized = false;

export function initCommonMotion(): void {
  if (initialized) return;
  initialized = true;

  // Hover universal en .interactive
  document.addEventListener("pointerenter", (e) => {
    const t = e.target as HTMLElement | null;
    if (!t || !t.classList?.contains("interactive")) return;
    gsap.to(t, { y: -3, duration: 0.2, ease: "power2.out" });
  }, true);

  document.addEventListener("pointerleave", (e) => {
    const t = e.target as HTMLElement | null;
    if (!t || !t.classList?.contains("interactive")) return;
    gsap.to(t, { y: 0, duration: 0.25, ease: "power2.inOut" });
  }, true);
}
