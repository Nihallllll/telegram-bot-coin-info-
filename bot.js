const {Telegraf} = require('telegraf');
const dotenv = require('dotenv');
const axios = require('axios');
require('dotenv').config();
const bot = new Telegraf(process.env.BOT);

bot.start((ctx)=>{
    const query = "Get Coin real time data  use /coin For example : /coin BTC";

    ctx.reply(query);
})

bot.command("coin", async (ctx) => {
  const [_, symbolRaw] = ctx.message.text.split(" ");
  if (!symbolRaw) return ctx.reply("Please provide a symbol, like /coin BTC");

  const symbol = symbolRaw.toUpperCase();
  console.log("Requested symbol:", symbol);

  try {
    const res = await axios.get(
      `https://pro-api.coinmarketcap.com/v1/cryptocurrency/quotes/latest?symbol=${symbol}`,
      {
        headers: {
          "X-CMC_PRO_API_KEY": process.env.API,
        },
      }
    );

    const item = res.data.data[symbol];
    if (!item) return ctx.reply("Coin not found!");

    const price = item.quote?.USD?.price ?? "N/A";
    const message = `**${item.name} (${item.symbol})**\nPrice: $${price.toFixed(2)}`;
    ctx.replyWithMarkdownV2(message);

  } catch (err) {
    console.error("Error fetching price:", err);
    ctx.reply("Failed to fetch price. Please try again later.");
  }
});


bot.launch();