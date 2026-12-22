import Ornament from "./Ornament/Ornament";
import { PICO8_PALETTE } from "../lib/pico8";

type DayProps = {
  day: number;
  setDay: (day: number) => void;
}

const Day = ({ day, setDay }: DayProps) => {
  return (
    <button
      type="button"
      onClick={() => setDay(day)}
      style={{
        border: "none",
        padding: 0,
        cursor: "pointer",
        background: "none",
      }}
    >
      <Ornament index={day}>
        <span
          style={{
            position: "relative",
            zIndex: 1,
            color: PICO8_PALETTE.WHITE,
            fontWeight: "bold",
            fontSize: "1rem",
          }}
        >
          {day}
        </span>
      </Ornament>
    </button>
  );
};

export default Day;
