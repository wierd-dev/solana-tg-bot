import { Context } from "telegraf";
import { connection } from "../lib/rpc";
import { formatSol, shortAddr } from "../lib/format";

export async function txCommand(ctx: Context) {
  const text = (ctx.message as any)?.text as string | undefined;
  const sig = text?.split(/\s+/).slice(1).join(" ").trim();

  if (!sig) {
    await ctx.reply("Usage: `/tx <signature>`", { parse_mode: "Markdown" });
    return;
  }

  try {
    const tx = await connection.getParsedTransaction(sig, {
      maxSupportedTransactionVersion: 0,
    });
    if (!tx) {
      await ctx.reply("Not found (or older than the RPC's history window).");
      return;
    }

    const slot = tx.slot;
    const fee = tx.meta?.fee ?? 0;
    const status = tx.meta?.err ? "FAILED" : "OK";
    const signer = tx.transaction.message.accountKeys.find((a) => a.signer)?.pubkey
      ?.toBase58();

    const lines = [
      `*${status}* — slot ${slot}`,
      `signer: \`${signer ? shortAddr(signer) : "(unknown)"}\``,
      `fee: ${formatSol(fee)}`,
    ];
    if (tx.meta?.err) {
      lines.push(`error: \`${JSON.stringify(tx.meta.err)}\``);
    }
    await ctx.reply(lines.join("\n"), { parse_mode: "Markdown" });
  } catch (err) {
    console.error("tx command failed:", err);
    await ctx.reply("Lookup failed. Try again in a moment.");
  }
}
