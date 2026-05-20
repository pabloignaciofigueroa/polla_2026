import { gsap } from "gsap";

export function initPartidoFechaMotion(): void {
  const root = document.querySelector<HTMLElement>(".view-partido-fecha");
  if (!root) return;
  gsap.fromTo(
    root.querySelector<HTMLElement>(".view-partido-fecha__title"),
    { opacity: 0, scale: 0.85 },
    { opacity: 1, scale: 1, duration: 0.7, ease: "back.out(2)" },
  );
  const teams = root.querySelectorAll<HTMLElement>(".vs-card__team");
  if (teams.length === 2) {
    gsap.fromTo(
      teams[0]!,
      { opacity: 0, x: -60 },
      { opacity: 1, x: 0, duration: 0.6, ease: "power3.out", delay: 0.15 },
    );
    gsap.fromTo(
      teams[1]!,
      { opacity: 0, x: 60 },
      { opacity: 1, x: 0, duration: 0.6, ease: "power3.out", delay: 0.15 },
    );
  }
  const vs = root.querySelector<HTMLElement>(".vs-card__vs");
  if (vs) {
    gsap.fromTo(
      vs,
      { opacity: 0, scale: 0.4, rotate: -20 },
      { opacity: 1, scale: 1, rotate: 0, duration: 0.5, ease: "back.out(2.5)", delay: 0.35 },
    );
  }
}
