import { describe, expect, it } from "vitest";
import { scoreParticipant, POINTS } from "./scoringEngine";
import type {
  GroupOfficialResult,
  GroupPrediction,
  MatchOfficialResult,
  MatchPrediction,
} from "./scoringTypes";

function mp(participantId: string, matchId: string, h: number, a: number): MatchPrediction {
  return { participantId, matchId, homeScore: h, awayScore: a };
}

function mr(matchId: string, h: number, a: number): MatchOfficialResult {
  return { matchId, homeScore: h, awayScore: a };
}

const EMPTY_GROUPS: GroupPrediction[] = [];
const EMPTY_GROUP_RESULTS: GroupOfficialResult[] = [];

describe("scoringEngine", () => {
  it("acierto exacto da 3 puntos cuando hay otros que también aciertan", () => {
    const all = [mp("A", "M001", 2, 1), mp("B", "M001", 2, 1)];
    const br = scoreParticipant({
      participantId: "A",
      matchPredictions: [mp("A", "M001", 2, 1)],
      groupPredictions: EMPTY_GROUPS,
      allMatchPredictions: all,
      officialResults: [mr("M001", 2, 1)],
      officialGroupResults: EMPTY_GROUP_RESULTS,
    });
    expect(br.total).toBe(POINTS.exact);
    expect(br.hits[0]!.kind).toBe("exact");
  });

  it("Lone Wolf otorga 5 puntos (en vez de 3) cuando es el único que acierta", () => {
    const all = [
      mp("A", "M001", 2, 1),
      mp("B", "M001", 1, 0),
      mp("C", "M001", 2, 2),
    ];
    const br = scoreParticipant({
      participantId: "A",
      matchPredictions: [mp("A", "M001", 2, 1)],
      groupPredictions: EMPTY_GROUPS,
      allMatchPredictions: all,
      officialResults: [mr("M001", 2, 1)],
      officialGroupResults: EMPTY_GROUP_RESULTS,
    });
    expect(br.total).toBe(POINTS.loneWolf);
    expect(br.hits[0]!.kind).toBe("lone-wolf");
  });

  it("Tendencia correcta da 1 punto cuando solo acierta ganador", () => {
    const all = [mp("A", "M001", 3, 1)];
    const br = scoreParticipant({
      participantId: "A",
      matchPredictions: [mp("A", "M001", 3, 1)],
      groupPredictions: EMPTY_GROUPS,
      allMatchPredictions: all,
      officialResults: [mr("M001", 2, 0)],
      officialGroupResults: EMPTY_GROUP_RESULTS,
    });
    expect(br.total).toBe(POINTS.trend);
    expect(br.hits[0]!.kind).toBe("trend");
  });

  it("Empate predicho y empate real da tendencia (1 punto)", () => {
    const all = [mp("A", "M001", 1, 1)];
    const br = scoreParticipant({
      participantId: "A",
      matchPredictions: [mp("A", "M001", 1, 1)],
      groupPredictions: EMPTY_GROUPS,
      allMatchPredictions: all,
      officialResults: [mr("M001", 0, 0)],
      officialGroupResults: EMPTY_GROUP_RESULTS,
    });
    expect(br.total).toBe(POINTS.trend);
  });

  it("Tendencia equivocada da 0 puntos (miss)", () => {
    const all = [mp("A", "M001", 2, 0)];
    const br = scoreParticipant({
      participantId: "A",
      matchPredictions: [mp("A", "M001", 2, 0)],
      groupPredictions: EMPTY_GROUPS,
      allMatchPredictions: all,
      officialResults: [mr("M001", 0, 2)],
      officialGroupResults: EMPTY_GROUP_RESULTS,
    });
    expect(br.total).toBe(0);
    expect(br.hits[0]!.kind).toBe("miss");
  });

  it("Lone Wolf NO se suma con exact: el participante recibe 5 totales, no 8", () => {
    const all = [mp("A", "M001", 2, 1)];
    const br = scoreParticipant({
      participantId: "A",
      matchPredictions: [mp("A", "M001", 2, 1)],
      groupPredictions: EMPTY_GROUPS,
      allMatchPredictions: all,
      officialResults: [mr("M001", 2, 1)],
      officialGroupResults: EMPTY_GROUP_RESULTS,
    });
    expect(br.total).toBe(5);
    expect(br.hits.length).toBe(1);
  });

  it("1° de grupo correcto da 1 punto", () => {
    const br = scoreParticipant({
      participantId: "A",
      matchPredictions: [],
      groupPredictions: [
        { participantId: "A", groupCode: "A", firstPlaceTeamId: "ARG", secondPlaceTeamId: "MEX" },
      ],
      allMatchPredictions: [],
      officialResults: [],
      officialGroupResults: [
        { groupCode: "A", firstPlaceTeamId: "ARG", secondPlaceTeamId: "POL" },
      ],
    });
    expect(br.total).toBe(POINTS.groupFirst);
    expect(br.hits[0]!.kind).toBe("group-first");
  });

  it("2° de grupo correcto da 3 puntos", () => {
    const br = scoreParticipant({
      participantId: "A",
      matchPredictions: [],
      groupPredictions: [
        { participantId: "A", groupCode: "A", firstPlaceTeamId: "MEX", secondPlaceTeamId: "POL" },
      ],
      allMatchPredictions: [],
      officialResults: [],
      officialGroupResults: [
        { groupCode: "A", firstPlaceTeamId: "ARG", secondPlaceTeamId: "POL" },
      ],
    });
    expect(br.total).toBe(POINTS.groupSecond);
    expect(br.hits[0]!.kind).toBe("group-second");
  });

  it("Acierta 1° y 2° del grupo da 1+3=4 puntos", () => {
    const br = scoreParticipant({
      participantId: "A",
      matchPredictions: [],
      groupPredictions: [
        { participantId: "A", groupCode: "A", firstPlaceTeamId: "ARG", secondPlaceTeamId: "POL" },
      ],
      allMatchPredictions: [],
      officialResults: [],
      officialGroupResults: [
        { groupCode: "A", firstPlaceTeamId: "ARG", secondPlaceTeamId: "POL" },
      ],
    });
    expect(br.total).toBe(POINTS.groupFirst + POINTS.groupSecond);
  });

  it("Mezcla: exacto + tendencia + grupo da suma correcta", () => {
    const all: MatchPrediction[] = [
      mp("A", "M001", 2, 1),
      mp("A", "M002", 1, 0),
      mp("B", "M001", 2, 1),
    ];
    const br = scoreParticipant({
      participantId: "A",
      matchPredictions: [mp("A", "M001", 2, 1), mp("A", "M002", 1, 0)],
      groupPredictions: [
        { participantId: "A", groupCode: "B", firstPlaceTeamId: "BRA", secondPlaceTeamId: "URU" },
      ],
      allMatchPredictions: all,
      officialResults: [mr("M001", 2, 1), mr("M002", 3, 1)],
      officialGroupResults: [
        { groupCode: "B", firstPlaceTeamId: "BRA", secondPlaceTeamId: "URU" },
      ],
    });
    // M001: exact (no lone wolf, B también acertó) = 3
    // M002: tendencia = 1
    // Group B: 1+3 = 4
    expect(br.total).toBe(3 + 1 + 1 + 3);
  });

  it("Partido sin resultado oficial no genera hits", () => {
    const all = [mp("A", "M001", 2, 1)];
    const br = scoreParticipant({
      participantId: "A",
      matchPredictions: [mp("A", "M001", 2, 1)],
      groupPredictions: EMPTY_GROUPS,
      allMatchPredictions: all,
      officialResults: [],
      officialGroupResults: EMPTY_GROUP_RESULTS,
    });
    expect(br.total).toBe(0);
    expect(br.hits.length).toBe(0);
  });

  it("Lone Wolf único vs misma tendencia: solo el que tiene marcador exacto gana 5", () => {
    const all = [
      mp("A", "M001", 2, 1), // exacto único
      mp("B", "M001", 3, 1), // misma tendencia, distinto marcador
      mp("C", "M001", 1, 0), // misma tendencia, distinto marcador
    ];

    const a = scoreParticipant({
      participantId: "A",
      matchPredictions: [mp("A", "M001", 2, 1)],
      groupPredictions: EMPTY_GROUPS,
      allMatchPredictions: all,
      officialResults: [mr("M001", 2, 1)],
      officialGroupResults: EMPTY_GROUP_RESULTS,
    });
    const b = scoreParticipant({
      participantId: "B",
      matchPredictions: [mp("B", "M001", 3, 1)],
      groupPredictions: EMPTY_GROUPS,
      allMatchPredictions: all,
      officialResults: [mr("M001", 2, 1)],
      officialGroupResults: EMPTY_GROUP_RESULTS,
    });

    expect(a.total).toBe(POINTS.loneWolf);
    expect(b.total).toBe(POINTS.trend);
  });
});
