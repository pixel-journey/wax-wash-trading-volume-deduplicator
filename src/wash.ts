/**
 * Gross volume minus both legs of a two-way sale.
 * The sales are arguments. No market is scanned.
 */

const NAME = /^(?!.*\.\.)(?!\.)(?!.*\.$)[a-z1-5.]{1,12}$/;

export type Sale = { seller: string; buyer: string; amount: number };

export type PairWash = {
  low: string;
  high: string;
  forward: number;
  back: number;
  /** 2 * min(forward, back) — both legs counted in wash. */
  wash: number;
  /** Unmatched remainder on the larger direction (not counted as wash). */
  residual: number;
};

export type OrganicOk = {
  ok: true;
  gross: number;
  wash: number;
  organic: number;
  /** wash / gross when gross > 0, else 0. */
  washShare: number;
  /** Per unordered account pair that had both directions. */
  pairs: PairWash[];
  selfTrades: number;
};

export type OrganicResult = { ok: false; reason: string } | OrganicOk;

export function organic(sales: readonly Sale[]): OrganicResult {
  if (sales.length < 1 || sales.length > 30) {
    return { ok: false, reason: "pass 1 to 30 sales" };
  }
  const dir = new Map<string, number>();
  let gross = 0;
  let wash = 0;
  let selfTrades = 0;
  for (const sale of sales) {
    if (!NAME.test(sale.seller) || !NAME.test(sale.buyer)) {
      return { ok: false, reason: "seller and buyer must be Antelope names" };
    }
    if (
      !Number.isInteger(sale.amount) ||
      sale.amount < 1 ||
      sale.amount > 1_000_000_000_000
    ) {
      return { ok: false, reason: "amount must be an integer from 1 to 1000000000000" };
    }
    gross += sale.amount;
    if (sale.seller === sale.buyer) {
      wash += sale.amount;
      selfTrades += sale.amount;
      continue;
    }
    const key = `${sale.seller}|${sale.buyer}`;
    dir.set(key, (dir.get(key) ?? 0) + sale.amount);
  }
  const pairs: PairWash[] = [];
  const seen = new Set<string>();
  for (const key of dir.keys()) {
    const [seller, buyer] = key.split("|");
    const low = seller < buyer ? seller : buyer;
    const high = seller < buyer ? buyer : seller;
    const pairKey = `${low}|${high}`;
    if (seen.has(pairKey)) continue;
    seen.add(pairKey);
    const forward = dir.get(`${low}|${high}`) ?? 0;
    const back = dir.get(`${high}|${low}`) ?? 0;
    if (forward > 0 && back > 0) {
      const matched = Math.min(forward, back);
      const pairWash = 2 * matched;
      wash += pairWash;
      pairs.push({
        low,
        high,
        forward,
        back,
        wash: pairWash,
        residual: Math.abs(forward - back),
      });
    }
  }
  pairs.sort((a, b) => b.wash - a.wash);
  return {
    ok: true,
    gross,
    wash,
    organic: gross - wash,
    washShare: gross === 0 ? 0 : wash / gross,
    pairs,
    selfTrades,
  };
}

/**
 * Two sale lists side by side. washDelta is a.wash - b.wash.
 * Not a market scan.
 */
export function compareOrganic(
  a: readonly Sale[],
  b: readonly Sale[]
):
  | { ok: false; reason: string }
  | { ok: true; a: OrganicOk; b: OrganicOk; washDelta: number; aMoreWash: boolean } {
  const left = organic(a);
  if (!left.ok) return left;
  const right = organic(b);
  if (!right.ok) return right;
  const washDelta = left.wash - right.wash;
  return { ok: true, a: left, b: right, washDelta, aMoreWash: washDelta > 0 };
}

/** README fixture: 100 one way, 40 back → wash 80, organic 60. */
export function demoSales(): Sale[] {
  return [
    { seller: "alice", buyer: "bob", amount: 100 },
    { seller: "bob", buyer: "alice", amount: 40 },
  ];
}

/** Extra cases for the demo table. */
export function demoScenarios(): { title: string; sales: Sale[] }[] {
  return [
    {
      title: "100 forward, 40 back",
      sales: demoSales(),
    },
    {
      title: "One direction only",
      sales: [{ seller: "alice", buyer: "bob", amount: 50 }],
    },
    {
      title: "Self-trade 10",
      sales: [{ seller: "alice", buyer: "alice", amount: 10 }],
    },
    {
      title: "Two pairs",
      sales: [
        { seller: "alice", buyer: "bob", amount: 100 },
        { seller: "bob", buyer: "alice", amount: 40 },
        { seller: "carol", buyer: "dave", amount: 20 },
        { seller: "dave", buyer: "carol", amount: 20 },
      ],
    },
  ];
}
