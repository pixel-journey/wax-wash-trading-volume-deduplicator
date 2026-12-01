# API usage

`organic()` is pure integer subtraction on sales you already hold. It does not call AtomicMarket.

If a later adapter maps sold sales into `{ seller, buyer, amount }`, use a **bounded** sample and convert price units carefully (this engine expects integer amounts, not free-text WAX strings):

```http
GET https://wax.api.atomicassets.io/atomicmarket/v1/sales?state=3&limit=20&order=desc&sort=updated
```

Custom origin: `https` only, no path. Pairing and wash subtraction stay local. Do not treat organic volume as a legal finding.

Time-window reverse flags: [wax-nft-wash-trading-pattern-flag](https://github.com/pixel-journey/wax-nft-wash-trading-pattern-flag). Unsent builders: `src/api.ts` / `src/usecases.ts`.
