import { Month } from "./months";

type Game = {
  pid: string;
  displayName: string;
};

const GAMES = {
  BOOT_IT: { pid: "boot_it", displayName: "Boot It" },
  SPECTRA: { pid: "project_spectra", displayName: "Project Spectra" },
  PONG: { pid: "pongtheanimation", displayName: "Pong: The Animation" },
  CAT_PHONE: { pid: "cat_phone", displayName: "Cat Phone" },
} satisfies Record<string, Game>;

export const BIRTHDAY_GAMES: Partial<Record<number, Record<number, Game>>> = {
  [Month.JANUARY]: {
    10: GAMES.CAT_PHONE,
  },
  [Month.MARCH]: {
    2: GAMES.SPECTRA,
  },
  [Month.APRIL]: {
    27: GAMES.PONG,
  },
  [Month.JULY]: {
    27: GAMES.BOOT_IT,
  },
};

export function getGame(month: number, day: number): Game | undefined {
  return BIRTHDAY_GAMES[month]?.[day];
}

export function getGameByPid(pid: string): Game | undefined {
  return Object.values(GAMES).find((game) => game.pid === pid);
}
