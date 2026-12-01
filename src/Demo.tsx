"use client";

import { useMemo, useState } from "react";
import { demoScenarios, organic } from "./wash";

export function Demo() {
  const scenarios = useMemo(() => demoScenarios(), []);
  const [index, setIndex] = useState(0);
  const current = scenarios[index] ?? scenarios[0];
  const row = organic(current.sales);

  return (
    <main className="wrap">
      <p className="kicker">Educational reference</p>
      <h1>Round trips leave the organic side</h1>
      <p className="lede">
        100 one way and 40 back. Wash is 80. Organic is 60. Residual on the larger leg is 60.
        No market is scanned. There is no clock — see{" "}
        <a href="https://github.com/pixel-journey/wax-nft-wash-trading-pattern-flag">
          pattern-flag
        </a>{" "}
        for a time window.
      </p>

      <label>
        Scenario
        <select
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
        >
          {scenarios.map((s, i) => (
            <option key={s.title} value={i}>
              {s.title}
            </option>
          ))}
        </select>
      </label>

      {row.ok ? (
        <section>
          <p>
            gross <strong>{row.gross}</strong>, wash <strong>{row.wash}</strong>, organic{" "}
            <strong>{row.organic}</strong>, wash share{" "}
            <strong>{(row.washShare * 100).toFixed(1)}%</strong>
            {row.selfTrades > 0 ? `, self ${row.selfTrades}` : ""}
          </p>
          {row.pairs.length > 0 ? (
            <ul>
              {row.pairs.map((p) => (
                <li key={`${p.low}-${p.high}`}>
                  {p.low}↔{p.high}: {p.forward} / {p.back} → wash {p.wash}, residual{" "}
                  {p.residual}
                </li>
              ))}
            </ul>
          ) : (
            <p>No two-way pair volume in this list.</p>
          )}
        </section>
      ) : (
        <p>{row.reason}</p>
      )}
    </main>
  );
}
