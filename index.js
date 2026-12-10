
const mineflayer = require("mineflayer");

const config = {
  host: process.env.MC_HOST || "chaosmp.skymc.io",
  port: Number(process.env.MC_PORT || 25565),
  username: process.env.BOT_USERNAME || "SkyAFK_Bot",
  version: "1.21.8"
};

let bot;
let reconnectTimer;

function connect() {
  console.log("Minecraft sunucusuna bağlanılıyor...");

  bot = mineflayer.createBot(config);

  bot.once("login", () => {
    console.log("Bot sunucuya giriş yaptı!");
  });

  bot.once("spawn", () => {
    console.log("Bot dünyaya doğdu ve çevrimiçi.");
  });

bot.on("kicked", (reason, loggedIn) => {
  console.log("Atılma nedeni:", JSON.stringify(reason, null, 2));
  console.log("Giriş tamamlandı mı?:", loggedIn);
});
  bot.on("error", err => {
    console.log("Bağlantı hatası:", err.message);
  });

  bot.on("end", () => {
    console.log("Bağlantı kesildi. 15 saniye sonra tekrar denenecek.");

    clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(connect, 15000);
  });
}

connect();
