import styles from "./Snowflake.module.scss";

const snowflakeRand = (ceil: number) => { return Math.floor(Math.random() * ceil) }

const Snowflake = () => {
  return (
    <div
      className={styles.snowflake}
      style={{
        "--left": `${snowflakeRand(100)}vw`,
        "--left-ini": `${snowflakeRand(20) - 10}vw`,
        "--left-end": `${snowflakeRand(20) - 10}vw`,
        "--speed": `${5 + snowflakeRand(15)}s`,
        "--size": `${snowflakeRand(5) * 0.2}vw`,
        "--delay": `-${snowflakeRand(15)}s`,
      } as React.CSSProperties}
    />
  );
};

export default Snowflake;
