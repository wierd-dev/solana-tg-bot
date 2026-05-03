import { Connection } from "@solana/web3.js";

const RPC_URL =
  process.env.RPC_URL ?? "https://api.mainnet-beta.solana.com";

// Single connection for the whole process. web3.js uses keep-alive
// internally so this is fine for moderate request volumes.
export const connection = new Connection(RPC_URL, "confirmed");

export function rpcLabel(): string {
  // Strip any api-key query param from log output so we don't leak
  // it on uncaught exceptions.
  try {
    const u = new URL(RPC_URL);
    return `${u.protocol}//${u.host}${u.pathname}`;
  } catch {
    return RPC_URL;
  }
}
