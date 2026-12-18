import Link from "next/link";

const GameNotFound = () => {
  return (
    <main style={{ fontFamily: "sans-serif", textAlign: "center", marginTop: "4rem" }}>
      <h1>Game Not Found</h1>
      <p>No game exists for that birthday yet.</p>
      <Link
        href="/"
        style={{
          display: "inline-block",
          marginTop: "1rem",
          padding: "0.5rem 1.25rem",
          borderRadius: "0.5rem",
          border: "2px solid #c0392b",
          background: "#fdf3e3",
          color: "#c0392b",
          fontWeight: "bold",
          textDecoration: "none",
        }}
      >
        Back to home
      </Link>
    </main>
  );
};

export default GameNotFound;
