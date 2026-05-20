/**
 * Sistema de transición entre páginas con GSAP.
 *
 * Cómo funciona:
 *  - Al cargar la página, se ejecuta enterTimeline() — el contenido aparece
 *    con un fade + slide + escala leve + blur en salida.
 *  - Cuando el usuario hace click en un link interno (mismo origen, no Cmd+click),
 *    interceptamos el evento, ejecutamos exitTimeline() y luego navegamos.
 *
 * No usamos Astro View Transitions del shell para evitar conflictos con
 * el remount del islotes React (preferimos navegación tradicional rápida).
 */

import { gsap } from "gsap";

const TRANSITION_ATTR = "data-page-transition";
const ROOT_SELECTOR = "#page-transition";
const ANIMATING_FLAG = "secplan-animating";

function getRoot(): HTMLElement | null {
  return document.querySelector<HTMLElement>(ROOT_SELECTOR);
}

function isInternalLink(a: HTMLAnchorElement): boolean {
  if (!a.href) return false;
  try {
    const url = new URL(a.href, window.location.href);
    return url.origin === window.location.origin;
  } catch {
    return false;
  }
}

function shouldInterceptClick(e: MouseEvent, a: HTMLAnchorElement): boolean {
  if (e.defaultPrevented) return false;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
  if (e.button !== 0) return false;
  if (a.target === "_blank") return false;
  if (a.hasAttribute("download")) return false;
  if (!isInternalLink(a)) return false;
  if (a.dataset["noTransition"] === "true") return false;
  const url = new URL(a.href, window.location.href);
  // Ignorar links a la misma URL exacta
  if (url.pathname === window.location.pathname && url.search === window.location.search) {
    return false;
  }
  return true;
}

function enterTimeline(root: HTMLElement): gsap.core.Timeline {
  const tl = gsap.timeline({
    onComplete: () => {
      sessionStorage.removeItem(ANIMATING_FLAG);
    },
  });
  // Background sweep
  const accent = getComputedStyle(document.documentElement)
    .getPropertyValue("--section-accent")
    .trim();
  tl.fromTo(
    root,
    { opacity: 0, y: 24, scale: 0.985, filter: "blur(14px)" },
    { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 0.72, ease: "power3.out" },
  );
  // Pulso del item activo del topbar
  const activeLink = document.querySelector<HTMLElement>(".topbar__link--active");
  if (activeLink) {
    tl.fromTo(
      activeLink,
      { scale: 0.85, opacity: 0.6 },
      { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)" },
      "<0.1",
    );
  }
  if (accent) {
    document.documentElement.style.setProperty("--section-accent", accent);
  }
  return tl;
}

function exitTimeline(root: HTMLElement, then: () => void): gsap.core.Timeline {
  sessionStorage.setItem(ANIMATING_FLAG, "1");
  return gsap.timeline({ onComplete: then }).to(root, {
    opacity: 0,
    y: -20,
    scale: 0.985,
    filter: "blur(10px)",
    duration: 0.34,
    ease: "power2.in",
  });
}

let initialized = false;

export function initPageTransitions(): void {
  if (initialized) return;
  initialized = true;

  const root = getRoot();
  if (!root) return;

  root.setAttribute(TRANSITION_ATTR, "ready");
  enterTimeline(root);

  document.addEventListener("click", (e) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    const anchor = target.closest<HTMLAnchorElement>("a[href]");
    if (!anchor) return;
    if (!shouldInterceptClick(e, anchor)) return;
    e.preventDefault();
    const href = anchor.href;
    const root2 = getRoot();
    if (!root2) {
      window.location.assign(href);
      return;
    }
    exitTimeline(root2, () => {
      window.location.assign(href);
    });
  });
}
