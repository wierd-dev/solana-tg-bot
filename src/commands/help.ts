import { Context } from "telegraf";

export const HELP_TEXT = [
  "Read-only Solana lookup bot.",
  "",
  "/price — current SOL/USD",
  "/balance <address> — SOL balance for a pubkey",
  "/tx <signature> — transaction summary",
  "/help — this message",
].join("\n");

export async function helpCommand(ctx: Context) {
  await ctx.reply(HELP_TEXT);
}
