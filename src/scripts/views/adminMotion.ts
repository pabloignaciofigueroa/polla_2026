import { gsap } from "gsap";

export function initAdminMotion(): void {
  const root = document.querySelector<HTMLElement>(".view-admin");
  if (!root) return;
  gsap.fromTo(
    root.querySelector<HTMLElement>(".view-admin__title"),
    { opacity: 0, x: -20 },
    { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" },
  );
  const panels = root.querySelectorAll<HTMLElement>(".admin-panel");
  gsap.fromTo(
    panels,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.4, stagger: 0.06, ease: "power3.out", delay: 0.1 },
  );
}
