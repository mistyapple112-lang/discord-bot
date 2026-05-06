const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const TOKEN = process.env.TOKEN;

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'ordernumber') {
    const orderNumber = interaction.options.getString('number');

    try {
      await interaction.user.send(
        `📦 Order received: ${orderNumber}\n\nWait up to 48 hours for moderators.`
      );

      await interaction.reply({
        content: '📩 Check your Direct Messages.',
        ephemeral: true
      });

    } catch (err) {
      await interaction.reply({
        content: '❌ Could not DM you. Enable DMs.',
        ephemeral: true
      });
    }
  }
});

client.login(TOKEN);