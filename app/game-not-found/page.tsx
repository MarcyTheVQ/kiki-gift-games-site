import HomeButton from "@/components/HomeButton/HomeButton";

const GameNotFound = () => {
  return (
    <main style={{ fontFamily: "sans-serif", textAlign: "center", marginTop: "4rem" }}>
      <h1>Game Not Found</h1>
      <p>No game exists for that birthday yet.</p>
      <div style={{ marginTop: "1rem" }}>
        <HomeButton />
      </div>
    </main>
  );
};

export default GameNotFound;
