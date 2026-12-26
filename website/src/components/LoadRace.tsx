"use client";

import { useState, type CSSProperties } from "react";

type LaneProps = {
  label: string;
  seconds: number;
  className: string;
};

const blocks = ["tile", "tile", "tile", "chart", "line", "line", "line short"];
const bars = [38, 56, 47, 68, 92, 74];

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
          >
            {block === "chart" &&
              bars.map((height) => <b key={height} style={{ "--h": `${height}%` } as CSSProperties} />)}
          </i>
        ))}
      </div>
    </div>
  );
}

export function LoadRace() {
  const [run, setRun] = useState(0);

  return (
    <div className="panel">
      <div className="lanes" key={run} aria-hidden="true">
        <Lane label="Before" seconds={3.6} className="before" />
        <Lane label="After" seconds={1.8} className="after" />
      </div>
      <button type="button" className="button" onClick={() => setRun((value) => value + 1)}>
        Race again
      </button>
    </div>
  );
}
