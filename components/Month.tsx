import { PICO8_PALETTE } from "../lib/pico8";

type MonthProps = {
  name: string;
  month: number;
  index: number;
  setMonth: (month: number) => void;
}

const Month = ({ name, month, index, setMonth }: MonthProps) => {
  const color = index % 2 === 0 ? PICO8_PALETTE.GREEN : PICO8_PALETTE.RED;

  return (
    <div
      onClick={() => setMonth(month)}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0.5rem 1rem",
        borderRadius: "0.25rem",
        background: color,
        color: PICO8_PALETTE.BLACK,
        fontWeight: "bold",
        fontSize: "1.1rem",
        cursor: "pointer",
      }}
    >
      {name}
    </div>
  );
};

export default Month;
