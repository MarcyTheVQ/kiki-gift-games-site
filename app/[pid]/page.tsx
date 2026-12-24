import { BIRTHDAY_GAMES, getGameByPid } from "@/lib/games";
import PageHeader from "@/components/PageHeader/PageHeader";
import styles from "./page.module.scss";

export const dynamicParams = false;

export const generateStaticParams = () => {
  const pids = new Set<string>();
  for (const days of Object.values(BIRTHDAY_GAMES)) {
    for (const { pid } of Object.values(days ?? {})) {
      pids.add(pid);
    }
  }
  return [...pids].map((pid) => ({ pid }));
};

const Game = async ({ params }: { params: Promise<{ pid: string }> }) => {
  const { pid } = await params;

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <PageHeader
          title={getGameByPid(pid)?.displayName ?? pid}
          subtitle="Tap the game twice to start it"
          touchOnlySubtitle
        />
      </div>
      <div className={styles.frame}>
        <iframe
          src={`https://www.lexaloffle.com/bbs/widget.php?pid=${pid}`}
          allowFullScreen
          className={styles.game}
        />
      </div>
    </main>
  );
};

export default Game;
