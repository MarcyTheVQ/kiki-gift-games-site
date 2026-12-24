import PageHeader from "@/components/PageHeader/PageHeader";

const GameNotFound = () => {
  return (
    <main style={{ fontFamily: "sans-serif", textAlign: "center", marginTop: "4rem" }}>
      <div style={{ paddingInline: "1rem" }}>
        <PageHeader title="Game Not Found" />
      </div>
      <p>No game exists for that birthday yet.</p>
    </main>
  );
};

export default GameNotFound;
