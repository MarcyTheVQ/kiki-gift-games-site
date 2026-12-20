import Ornament from "./Ornament/Ornament";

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
      <Ornament>
        <span
          style={{
            position: "relative",
            zIndex: 1,
            color: "white",
            fontWeight: "bold",
            fontSize: "2rem",
          }}
        >
          {day}
        </span>
      </Ornament>
    </button>
  );
};

export default Day;
