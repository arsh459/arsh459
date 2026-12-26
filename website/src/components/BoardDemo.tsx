"use client";

import { useState, type CSSProperties } from "react";

const columns = [
  { stage: "Applied", cards: [{ company: "Lumen", role: "UI" }, { company: "Alder", role: "Frontend" }] },
  { stage: "Interviewing", cards: [{ company: "Fieldnote", role: "Web" }] },
  { stage: "Offer", cards: [{ company: "Harbour", role: "React" }] },
];

export function BoardDemo() {
  const [stage, setStage] = useState(0);

  return (
    <div className="demo">
      <div className="board" style={{ "--stage": stage } as CSSProperties}>
        {columns.map((column) => (
          <div key={column.stage}>
            <p className="column">{column.stage}</p>
            <div className="slot" />
            {column.cards.map((card) => (
              <div key={card.company} className="ticket">
                <strong>{card.company}</strong>
                <span>{card.role}</span>
              </div>
            ))}
          </div>
        ))}
        <div className="ticket live">
          <strong>Northwind</strong>
          <span>Frontend</span>
        </div>
      </div>
      <label className="composer" htmlFor="board-stage">
        Move Northwind to
        <select id="board-stage" value={stage} onChange={(event) => setStage(Number(event.target.value))}>
          {columns.map((column, index) => (
            <option key={column.stage} value={index}>
              {column.stage}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
