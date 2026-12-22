import { Month } from "./months";

enum GameNames {
  BOOT_IT = "boot_it",
  SPECTRA = "project_spectra",
  PONG = "pongtheanimation",
  CAT_PHONE = "cat_phone",
}

export const BIRTHDAY_GAMES: Partial<Record<number, Record<number, string>>> = {
  [Month.JANUARY]: {
    10: GameNames.CAT_PHONE,
  },
  [Month.MARCH]: {
    2: GameNames.SPECTRA,
  },
  [Month.APRIL]: {
    27: GameNames.PONG,
  },
  [Month.JULY]: {
    27: GameNames.BOOT_IT,
  },
};

export function getGame(month: number, day: number): string | undefined {
  return BIRTHDAY_GAMES[month]?.[day];
}
