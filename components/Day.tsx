import Link from "next/link";
import { PICO8_PALETTE } from "../lib/pico8";
import { getGameLink } from "../lib/games";

type DayProps = {
  month: number;
  day: number;
}

const Day = ({ month, day }: DayProps) => {
  const color = day % 2 === 0 ? PICO8_PALETTE.GREEN : PICO8_PALETTE.RED;

  return (
    <Link
      href={getGameLink(month, day)}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        aspectRatio: "1",
        borderRadius: "50%",
        background: color,
        color: PICO8_PALETTE.BLACK,
        fontWeight: "bold",
        fontSize: "1.1rem",
        textDecoration: "none",
      }}
    >
      {day}
    </Link>
  );
};

export default Day;
