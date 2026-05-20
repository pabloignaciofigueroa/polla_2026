/**
 * Validación de predicciones mediante zod.
 */

import { z } from "zod";

export const MatchPredictionSchema = z.object({
  matchId: z.string().min(1),
  homeScore: z.number().int().min(0).max(20),
  awayScore: z.number().int().min(0).max(20),
});

export const GroupPredictionSchema = z.object({
  groupCode: z.string().length(1),
  firstPlaceTeamId: z.string(),
  secondPlaceTeamId: z.string(),
}).refine((g) => g.firstPlaceTeamId !== g.secondPlaceTeamId, {
  message: "1° y 2° no pueden ser el mismo equipo",
});

export const PredictionStateSchema = z.object({
  participantId: z.string(),
  characterId: z.string(),
  predictions: z.array(MatchPredictionSchema),
  groupPredictions: z.array(GroupPredictionSchema),
  confirmedAt: z.string().optional(),
  isLocked: z.boolean(),
});

export type PredictionStateValid = z.infer<typeof PredictionStateSchema>;
