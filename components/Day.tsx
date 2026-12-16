import { PICO8_PALETTE } from "../lib/pico8";
          
type DayProps = {
  day: number;
}

const Day = ({ day }: DayProps) => {
  const color = day % 2 === 0 ? PICO8_PALETTE.GREEN : PICO8_PALETTE.RED;

  return (
    <div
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
      }}
    >
      {day}
    </div>
  );
};

export default Day;