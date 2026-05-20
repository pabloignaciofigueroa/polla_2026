/**
 * Backend mock — usa LocalStorage para persistencia.
 */

import { PARTICIPANTS_MOCK, type Participant } from "@data/secplan/participants";

export const mockBackend = {
  async getParticipants(): Promise<Participant[]> {
    return PARTICIPANTS_MOCK;
  },
  async getOfficialResults(): Promise<[]> {
    return [];
  },
};
