import { gsap } from "gsap";

export function initPrediccionesMotion(): void {
  const root = document.querySelector<HTMLElement>(".view-predicciones");
  if (!root) return;

  const title = root.querySelector<HTMLElement>(".view-predicciones__title");
  const subtitle = root.querySelector<HTMLElement>(".view-predicciones__subtitle");
  const cards = root.querySelectorAll<HTMLElement>(".character-card");

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  if (title) {
    tl.fromTo(
      title,
      { opacity: 0, y: -20, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "back.out(1.6)" },
    );
  }

  if (subtitle) {
    tl.fromTo(subtitle, { opacity: 0 }, { opacity: 1, duration: 0.5 }, "<0.1");
  }

  if (cards.length) {
    tl.fromTo(
      cards,
      { opacity: 0, y: 60, rotateX: -20 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: "back.out(1.4)",
      },
      "<0.1",
    );
  }
}
