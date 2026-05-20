import { gsap } from "gsap";

export function initRankingMotion(): void {
  const root = document.querySelector<HTMLElement>(".view-ranking");
  if (!root) return;
  gsap.fromTo(
    root.querySelector<HTMLElement>(".view-ranking__title"),
    { opacity: 0, y: -10 },
    { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
  );

  const lock = root.querySelector<HTMLElement>(".ranking-gate__lock");
  if (lock) {
    gsap.fromTo(
      lock,
      { opacity: 0, scale: 0.5 },
      { opacity: 1, scale: 1, duration: 0.7, ease: "back.out(2)" },
    );
  }

  const steps = root.querySelectorAll<HTMLElement>(".podium__step");
  if (steps.length) {
    gsap.fromTo(
      steps,
      { y: 200, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power4.out", stagger: 0.12 },
    );
  }
}
