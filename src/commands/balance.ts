import { Context } from "telegraf";
import { PublicKey } from "@solana/web3.js";
import { connection } from "../lib/rpc";
import { formatSol, shortAddr } from "../lib/format";

export async function balanceCommand(ctx: Context) {
  // ctx.message.text is the full string including "/balance"; split
  // off the rest as the address. Telegraf typings on `text` are a
  // bit loose, so cast.
  const text = (ctx.message as any)?.text as string | undefined;
  const arg = text?.split(/\s+/).slice(1).join(" ").trim();

  if (!arg) {
    await ctx.reply("Usage: `/balance <address>`", { parse_mode: "Markdown" });
    return;
  }

  let pk: PublicKey;
  try {
    pk = new PublicKey(arg);
  } catch {
    await ctx.reply(`\`${arg}\` doesn't look like a valid pubkey.`, {
      parse_mode: "Markdown",
    });
    return;
  }

  try {
    const lamports = await connection.getBalance(pk);
    await ctx.reply(`${shortAddr(pk.toBase58())} → ${formatSol(lamports)}`);
  } catch (err) {
    console.error("balance command failed:", err);
    await ctx.reply("RPC call failed. Try again in a moment.");
  }
}
