"use client";

import { useState } from "react";
import { CountdownTimer, type CountdownTimerProps } from "./countdown-timer";

export interface CountdownStageProps extends Omit<CountdownTimerProps, "onDone"> {
  /** Heading above the timer (e.g. "The event will start in"). Hidden once the countdown hits zero, per spec B1.2. */
  title: string;
}

/** Title + live countdown. The title disappears when the event has started. */
export function CountdownStage({ title, ...timer }: CountdownStageProps) {
  const [done, setDone] = useState(false);

  return (
    <div className="flex flex-col items-center gap-8 text-center">
      {!done ? (
        // Measured off the design render: 32px bold, 41px above the tiles.
        <h1
          className="text-2xl font-bold tracking-wide text-white sm:text-[32px] sm:leading-10"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          {title}
        </h1>
      ) : null}
      <CountdownTimer {...timer} onDone={setDone} />
    </div>
  );
}
