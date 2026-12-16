import { Month } from "./months";

export const BIRTHDAY_GAMES: Partial<Record<number, Record<number, string>>> = {
  [Month.JANUARY]: {
    1: "/test-name",
  },
};

export function getGameLink(month: number, day: number): string {
  return BIRTHDAY_GAMES[month]?.[day] ?? "/game-not-found";
}
