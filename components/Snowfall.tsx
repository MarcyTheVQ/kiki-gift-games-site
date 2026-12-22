'use client';

import Snowflake from "./Snowflake";
import styles from "./Snowfall.module.scss";

const Snowfall = () => {
  return (
    <div className={styles.snowfall} aria-hidden="true">
      {Array.from({ length: 50 }, (_, i) => (
        <Snowflake key={i} />
      ))}
    </div>
  );
};

export default Snowfall;
