import "dotenv/config";
import { Telegraf } from "telegraf";
import { priceCommand } from "./commands/price";
import { balanceCommand } from "./commands/balance";
import { txCommand } from "./commands/tx";
import { helpCommand, HELP_TEXT } from "./commands/help";

const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
if (!TOKEN) {
  console.error("TELEGRAM_BOT_TOKEN not set — see .env.example");
  process.exit(1);
}

const allowedChats = (process.env.ALLOWED_CHAT_IDS ?? "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const bot = new Telegraf(TOKEN);

// ── Access guard ──────────────────────────────────────────
// If ALLOWED_CHAT_IDS is set, reject messages from anyone else.
// If empty, the bot is open. Up to you which one suits your
// threat model — for personal use, lock it down.
bot.use(async (ctx, next) => {
  const chatId = String(ctx.chat?.id ?? "");
  if (allowedChats.length && !allowedChats.includes(chatId)) {
    console.warn(`rejected chat ${chatId}`);
    return; // silent drop
  }
  return next();
});

bot.start((ctx) => ctx.reply(HELP_TEXT));
bot.help(helpCommand);
bot.command("price", priceCommand);
bot.command("balance", balanceCommand);
bot.command("tx", txCommand);

// Generic error handler — Telegraf will retry on its own for
// network errors, but uncaught exceptions inside a handler will
// kill the polling loop without this.
bot.catch((err, ctx) => {
  console.error(`error handling update ${ctx.update.update_id}:`, err);
  ctx.reply("Something broke on my end. Try again in a moment.").catch(() => {});
});

bot.launch().then(() => console.log("bot started (polling mode)"));

// Graceful shutdown
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
