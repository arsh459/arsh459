"use client";

import { useState, type CSSProperties } from "react";

const colours = [
  { name: "Yellow", value: "#ffe27a" },
  { name: "Blue", value: "#a9d3ff" },
  { name: "Green", value: "#b4e6b0" },
];

const screens = [
  { title: "Orders", text: "Steel rods", action: "Track order" },
  { title: "Payments", text: "Due on Friday", action: "Pay now" },
  { title: "Quotes", text: "3 new replies", action: "Compare" },
];

export function ComponentKit() {
  const [radius, setRadius] = useState(10);
  const [colour, setColour] = useState(colours[0]!.value);

  return (
    <div className="panel" style={{ "--r": `${radius}px`, "--c": colour } as CSSProperties}>
      <div className="controls">
        <label htmlFor="kit-radius">
          Corners
          <input
            id="kit-radius"
            type="range"
            min={0}
            max={22}
            value={radius}
            onChange={(event) => setRadius(Number(event.target.value))}
          />
        </label>
        <fieldset>
          <legend>Colour</legend>
          {colours.map((option) => (
            <label key={option.name} className="swatch" style={{ "--s": option.value } as CSSProperties}>
              <input
                type="radio"
                name="kit-colour"
                value={option.value}
                checked={colour === option.value}
                onChange={() => setColour(option.value)}
              />
              <span className="hidden">{option.name}</span>
            </label>
          ))}
        </fieldset>
      </div>
      <ul className="screens" aria-label="Sample screens">
        {screens.map((screen) => (
          <li key={screen.title}>
            <strong>{screen.title}</strong>
            <span>{screen.text}</span>
            <em>{screen.action}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}
