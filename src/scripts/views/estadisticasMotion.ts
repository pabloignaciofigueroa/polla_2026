import { gsap } from "gsap";

export function initEstadisticasMotion(): void {
  const root = document.querySelector<HTMLElement>(".view-estadisticas");
  if (!root) return;
  gsap.fromTo(
    root.querySelector<HTMLElement>(".view-estadisticas__title"),
    { opacity: 0, y: -10 },
    { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
  );
  const panels = root.querySelectorAll<HTMLElement>(".data-panel");
  gsap.fromTo(
    panels,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: "power3.out", delay: 0.15 },
  );
}
