/** Logros / medallas desbloqueables. */

export interface Achievement {
  code: string;
  title: string;
  description: string;
  icon: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  { code: "first-blood", title: "Primera Sangre", description: "Primer marcador exacto del torneo.", icon: "🩸" },
  { code: "lone-wolf", title: "The Lone Wolf", description: "Único en acertar un marcador.", icon: "🐺" },
  { code: "hot-streak", title: "Racha Caliente", description: "5 aciertos consecutivos.", icon: "🔥" },
  { code: "underdog", title: "El Pateadura", description: "Acertaste resultado con cuota >5.0.", icon: "🎯" },
  { code: "perfect-group", title: "Grupo Perfecto", description: "Aciertas los 6 marcadores de un grupo.", icon: "💎" },
  { code: "lord-of-the-cup", title: "Señor de la Copa", description: "Campeón de la Polla.", icon: "🏆" },
];
