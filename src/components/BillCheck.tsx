"use client";

import { useState } from "react";

const lines = [
  { item: "Steel rods, 12 mm", ordered: 40, billed: 40 },
  { item: "Cement bags", ordered: 200, billed: 220 },
  { item: "Binding wire", ordered: 15, billed: 15 },
];

export function BillCheck() {
  const [checked, setChecked] = useState(false);
  const mismatches = lines.filter((line) => line.ordered !== line.billed).length;

  return (
    <div className={checked ? "bill checked" : "bill"}>
      <table>
        <caption>Sample bill</caption>
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th scope="col">Ordered</th>
            <th scope="col">Billed</th>
          </tr>
        </thead>
        <tbody>
          {lines.map((line) => (
            <tr key={line.item} className={line.ordered === line.billed ? undefined : "wrong"}>
              <td>{line.item}</td>
              <td>{line.ordered}</td>
              <td>{line.billed}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="verdict">
        <p role="status">{checked ? `${mismatches} line doesn’t match the order` : "Not checked yet"}</p>
        <button type="button" className="button dark" onClick={() => setChecked((value) => !value)}>
          {checked ? "Start over" : "Check the bill"}
        </button>
      </div>
    </div>
  );
}
