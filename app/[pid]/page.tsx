import { BIRTHDAY_GAMES } from "@/lib/games";

export const dynamicParams = false;

export const generateStaticParams = () => {
  const pids = new Set<string>();
  for (const days of Object.values(BIRTHDAY_GAMES)) {
    for (const pid of Object.values(days ?? {})) {
      pids.add(pid);
    }
  }
  return [...pids].map((pid) => ({ pid }));
};

const Game = async ({ params }: { params: Promise<{ pid: string }> }) => {
  const { pid } = await params;

  return (
    <main>
      <iframe
        src={`https://www.lexaloffle.com/bbs/widget.php?pid=${pid}`}
        allowFullScreen
        width="621"
        height="513"
        style={{ border: "none", overflow: "hidden" }}
      />
    </main>
  );
};

export default Game;
