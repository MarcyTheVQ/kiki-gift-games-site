import { BIRTHDAY_GAMES } from "@/lib/games";
import HomeButton from "@/components/HomeButton/HomeButton";
import styles from "./page.module.scss";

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
    <main className={styles.main}>
      <HomeButton />
      <div className={styles.frame}>
        <iframe
          src={`https://www.lexaloffle.com/bbs/widget.php?pid=${pid}`}
          allowFullScreen
          allow="autoplay; fullscreen"
          className={styles.game}
        />
      </div>
    </main>
  );
};

export default Game;
