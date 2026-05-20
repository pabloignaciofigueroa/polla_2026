import { gsap } from "gsap";

export function initReglasMotion(): void {
  const root = document.querySelector<HTMLElement>(".view-reglas");
  if (!root) return;
  const cards = root.querySelectorAll<HTMLElement>(".rules-card");
  gsap.fromTo(
    root.querySelector<HTMLElement>(".view-reglas__title"),
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
  );
  if (cards.length) {
    gsap.fromTo(
      cards,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.55, stagger: 0.1, ease: "power3.out", delay: 0.2 },
    );
  }
}
