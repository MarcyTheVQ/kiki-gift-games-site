'use client';

import Snowflake from "./Snowflake";

const Snowfall = () => {
  return (
    <div className="snowfall" aria-hidden="true">
      {Array.from({ length: 50 }, (_, i) => (
        <Snowflake key={i} />
      ))}
    </div>
  );
};

export default Snowfall;
