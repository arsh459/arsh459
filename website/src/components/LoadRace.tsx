"use client";

import { useState, type CSSProperties } from "react";

type LaneProps = {
  label: string;
  seconds: number;
  className: string;
};

const blocks = ["bar", "picture", "line", "line short", "tile", "tile", "tile"];

function Lane({ label, seconds, className }: LaneProps) {
  return (
    <div className={`window ${className}`} style={{ "--t": `${seconds}s` } as CSSProperties}>
      <div className="chrome">
        <span>{label}</span>
        <span className="done">Loaded</span>
      </div>
      <div className="progress" />
      <div className="screen">
        {blocks.map((block, index) => (
          <i
            key={index}
            className={block}
            style={{ "--at": (index + 1) / blocks.length } as CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}

export function LoadRace() {
  const [run, setRun] = useState(0);

  return (
    <figure className="race">
      <div className="lanes" key={run} aria-hidden="true">
        <Lane label="Before" seconds={3.6} className="before" />
        <Lane label="After" seconds={1.8} className="after" />
      </div>
      <figcaption>
        <span>Moving an OfBusiness app to React and Zustand cut load time by about half. Slowed down here so you can see it.</span>
        <button type="button" className="button dark" onClick={() => setRun((value) => value + 1)}>
          Race again
        </button>
      </figcaption>
    </figure>
  );
}
