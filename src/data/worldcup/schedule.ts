/**
 * Eventos clave del cronograma del Mundial 2026.
 */

export interface ScheduleEvent {
  id: string;
  title: string;
  /** ISO date */
  date: string;
  description?: string;
}

export const SCHEDULE: ScheduleEvent[] = [
  { id: "open", title: "Partido inaugural", date: "2026-06-11T20:00:00Z", description: "México (Azteca)" },
  { id: "group-end", title: "Fin fase de grupos", date: "2026-06-27T23:00:00Z" },
  { id: "ro32-start", title: "Comienza dieciseisavos", date: "2026-06-29T16:00:00Z" },
  { id: "ro16-start", title: "Octavos de final", date: "2026-07-04T16:00:00Z" },
  { id: "qf-start", title: "Cuartos de final", date: "2026-07-09T16:00:00Z" },
  { id: "sf-start", title: "Semifinales", date: "2026-07-14T20:00:00Z" },
  { id: "final", title: "Final del mundo", date: "2026-07-19T20:00:00Z", description: "MetLife Stadium" },
];

export function getNextEvent(reference: Date = new Date()): ScheduleEvent | null {
  const now = reference.getTime();
  return SCHEDULE.find((e) => new Date(e.date).getTime() > now) ?? null;
}
