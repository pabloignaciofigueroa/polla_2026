/**
 * Catálogo de sonidos arcade — carga lazy con Howler.
 * Si los archivos no existen aún, el play() falla silenciosamente.
 */

import { Howl } from "howler";

export type SoundKey =
  | "click"
  | "hover"
  | "selectCharacter"
  | "scorePick"
  | "confirm"
  | "lockIn"
  | "unlock"
  | "stadiumAmbience"
  | "whistle";

const URLS: Record<SoundKey, string> = {
  click: "/sounds/click.mp3",
  hover: "/sounds/hover.mp3",
  selectCharacter: "/sounds/select.mp3",
  scorePick: "/sounds/score.mp3",
  confirm: "/sounds/confirm.mp3",
  lockIn: "/sounds/lockin.mp3",
  unlock: "/sounds/unlock.mp3",
  stadiumAmbience: "/sounds/stadium.mp3",
  whistle: "/sounds/whistle.mp3",
};

const cache: Partial<Record<SoundKey, Howl>> = {};

function getHowl(key: SoundKey, opts: { loop?: boolean; volume?: number } = {}): Howl | null {
  if (typeof window === "undefined") return null;
  const cached = cache[key];
  if (cached) return cached;
  try {
    const h = new Howl({
      src: [URLS[key]],
      loop: opts.loop ?? false,
      volume: opts.volume ?? 0.6,
      html5: true,
      preload: false,
    });
    cache[key] = h;
    return h;
  } catch {
    return null;
  }
}

export function playSound(key: SoundKey, opts: { volume?: number; loop?: boolean } = {}): void {
  const muted = (() => {
    try {
      const raw = window.localStorage.getItem("secplan2026::audio");
      if (!raw) return true;
      const parsed = JSON.parse(raw) as { state?: { muted?: boolean } };
      return parsed.state?.muted ?? true;
    } catch {
      return true;
    }
  })();
  if (muted) return;

  const h = getHowl(key, opts);
  if (!h) return;
  try {
    h.play();
  } catch {
    /* silencioso */
  }
}

export function stopSound(key: SoundKey): void {
  const h = cache[key];
  if (h) h.stop();
}
