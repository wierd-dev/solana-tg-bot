// Tiny CoinGecko wrapper with an in-memory cache. Free tier is
// rate-limited; the cache prevents the bot from being chatty if
// many users hit /price within a few seconds.

const TTL_MS = 30_000;

type Cached = { price: number; ts: number };
const cache = new Map<string, Cached>();

export async function getSolPrice(): Promise<number> {
  const cached = cache.get("solana");
  if (cached && Date.now() - cached.ts < TTL_MS) {
    return cached.price;
  }

  const url =
    "https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd";
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`coingecko returned ${res.status}`);
  }
  const json = (await res.json()) as { solana?: { usd?: number } };
  const price = json.solana?.usd;
  if (typeof price !== "number") {
    throw new Error("coingecko returned no price");
  }
  cache.set("solana", { price, ts: Date.now() });
  return price;
}
