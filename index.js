require('dotenv').config(); // Load .env variables

const { Client, GatewayIntentBits, Partials, ChannelType } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
  partials: [Partials.Channel, Partials.Message],
});

// ✅ Bot ready
client.once("ready", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

// 📌 Trigger on channel creation
client.on("channelCreate", async (channel) => {
  try {
    // Only process if it's a text channel in a guild
    if (channel.type !== ChannelType.GuildText || !channel.guild) return;

    // Fetch the first message (wait a bit for message to be sent)
    const messages = await channel.messages.fetch({ limit: 1 });
    const firstMessage = messages.first();

    if (!firstMessage) return;

    // Get first mentioned user in message
    const firstMention = firstMessage.mentions.users.first();
    if (!firstMention) return;

    // Send DM to user
    const dm = await firstMention.send(
      `✅ A channel has been created for you: ${channel.url}`
    );

    console.log(`DM sent to ${firstMention.tag}: ${dm.content}`);
  } catch (err) {
    console.error("Error handling channelCreate:", err);
  }
});

client.login(process.env.DISCORD_TOKEN).catch((error) => {
  console.error("❌ Login failed:", error)});
; // Replace with your actual bot token; // Uses token from .env

