import Present from "./Present/Present";

type MonthProps = {
  name: string;
  month: number;
  index: number;
  setMonth: (month: number) => void;
}

const Month = ({ name, month, index, setMonth }: MonthProps) => {
  return (
    <button
      type="button"
      onClick={() => setMonth(month)}
      style={{
        border: "none",
        padding: 0,
        cursor: "pointer",
        background: "none",
      }}
    >
      <Present index={index + 1}>{name}</Present>
    </button>
  );
};

export default Month;
