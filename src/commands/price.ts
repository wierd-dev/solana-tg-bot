import { Context } from "telegraf";
import { getSolPrice } from "../lib/coingecko";
import { formatUsd } from "../lib/format";

export async function priceCommand(ctx: Context) {
  try {
    const price = await getSolPrice();
    await ctx.reply(`SOL: ${formatUsd(price)}`);
  } catch (err) {
    console.error("price command failed:", err);
    await ctx.reply("Couldn't fetch SOL price right now. Try again in a bit.");
  }
}
