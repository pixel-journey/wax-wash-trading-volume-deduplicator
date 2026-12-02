import { describe, expect, it } from "vitest";
import { compareOrganic, demoSales, organic } from "./wash";

describe("organic", () => {
  it("100 and 40 round-trip → wash 80 organic 60", () => {
    const row = organic(demoSales());
    expect(row.ok).toBe(true);
    if (!row.ok) return;
    expect(row.gross).toBe(140);
    expect(row.wash).toBe(80);
    expect(row.organic).toBe(60);
    expect(row.washShare).toBeCloseTo(80 / 140);
    expect(row.pairs).toHaveLength(1);
    expect(row.pairs[0].wash).toBe(80);
    expect(row.pairs[0].residual).toBe(60);
  });

  it("one direction is not wash", () => {
    const row = organic([{ seller: "alice", buyer: "bob", amount: 50 }]);
    expect(row.ok).toBe(true);
    if (!row.ok) return;
    expect(row.wash).toBe(0);
    expect(row.organic).toBe(50);
    expect(row.pairs).toHaveLength(0);
  });

  it("self-trade is wash", () => {
    const row = organic([{ seller: "alice", buyer: "alice", amount: 10 }]);
    expect(row.ok).toBe(true);
    if (!row.ok) return;
    expect(row.wash).toBe(10);
    expect(row.selfTrades).toBe(10);
    expect(row.washShare).toBe(1);
  });

  it("compareOrganic ranks the round trip above a one-way sale", () => {
    const row = compareOrganic(demoSales(), [{ seller: "alice", buyer: "bob", amount: 50 }]);
    expect(row.ok).toBe(true);
    if (!row.ok) return;
    expect(row.aMoreWash).toBe(true);
    expect(row.washDelta).toBe(80);
    expect(row.b.wash).toBe(0);
  });
});
