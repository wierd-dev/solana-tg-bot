// Pretty-printers shared across commands.

export function shortAddr(addr: string): string {
  if (addr.length <= 12) return addr;
  return `${addr.slice(0, 4)}…${addr.slice(-4)}`;
}

export function formatSol(lamports: number | bigint): string {
  const n = typeof lamports === "bigint" ? Number(lamports) : lamports;
  const sol = n / 1_000_000_000;
  if (sol >= 1) return `${sol.toFixed(3)} SOL`;
  return `${sol.toFixed(6)} SOL`;
}

export function formatUsd(usd: number): string {
  if (usd >= 1) {
    return `$${usd.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
  return `$${usd.toFixed(4)}`;
}
