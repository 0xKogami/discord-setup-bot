require('dotenv').config();
const fs = require('node:fs');
const path = require('node:path');
const {
  Client,
  Collection,
  GatewayIntentBits,
  PermissionsBitField,
  REST,
  Routes,
} = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const { DISCORD_TOKEN, GUILD_ID, OWNER_ID } = process.env;
const PREFIX = '!';
const busyGuilds = new Set();

client.commands = new Collection();
const prefixMap = new Map();

function isServerOwner(guild, userId) {
  if (!guild || !userId) return false;
  if (OWNER_ID && userId === OWNER_ID) return true;
  return guild.ownerId === userId;
}

const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs
  .readdirSync(commandsPath)
  .filter((file) => file.endsWith('.js'));

const slashCommandsJson = [];

for (const file of commandFiles) {
  const filePath = path.join(commandsPath, file);
  const command = require(filePath);

  if (!command.data || !command.execute) {
    console.warn(`Command di ${file} tidak lengkap (wajib ada data & execute).`);
    continue;
  }

  client.commands.set(command.data.name, command);
  slashCommandsJson.push(command.data.toJSON());

  const aliases = command.aliases || [command.data.name];
  for (const alias of aliases) {
    prefixMap.set(alias.toLowerCase(), command);
  }
}

client.once('ready', async () => {
  console.log(`Bot utama online sebagai ${client.user.tag}`);

  const rest = new REST({ version: '10' }).setToken(DISCORD_TOKEN);
  try {
    if (GUILD_ID) {
      await rest.put(
        Routes.applicationGuildCommands(client.user.id, GUILD_ID),
        { body: slashCommandsJson }
      );
      console.log(`Slash commands terdaftar instan di guild ${GUILD_ID}.`);
    } else {
      await rest.put(Routes.applicationCommands(client.user.id), {
        body: slashCommandsJson,
      });
      console.log('Slash commands terdaftar secara global.');
    }
  } catch (err) {
    console.error('Gagal mendaftarkan slash commands:', err);
  }
});

client.on('interactionCreate', async (interaction) => {
  if (interaction.isButton() && interaction.customId.startsWith('role_toggle:')) {
    const setupCmd = client.commands.get('setup-warkop');
    if (setupCmd?.handleRoleButton) {
      await setupCmd.handleRoleButton(interaction).catch((err) => {
        console.error('Error tombol take role:', err);
      });
    }
    return;
  }

  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);
  if (!command) return;

  if (!interaction.inGuild()) {
    return interaction.reply({
      content: 'Command ini hanya bisa dipakai di dalam server.',
      ephemeral: true,
    });
  }

  if (GUILD_ID && interaction.guildId !== GUILD_ID) {
    return interaction.reply({
      content: 'Command ini tidak diizinkan di server ini.',
      ephemeral: true,
    });
  }

  const hasAdmin = interaction.memberPermissions?.has(
    PermissionsBitField.Flags.Administrator
  );
  if (!hasAdmin && !isServerOwner(interaction.guild, interaction.user.id)) {
    return interaction.reply({
      content:
        'Hanya **Owner** atau **Administrator** yang boleh menjalankan command ini.',
      ephemeral: true,
    });
  }

  if (busyGuilds.has(interaction.guildId)) {
    return interaction.reply({
      content: '⏳ Sedang ada perintah setup/delete yang berjalan di server ini.',
      ephemeral: true,
    });
  }

  busyGuilds.add(interaction.guildId);
  try {
    await command.executeSlash(interaction);
  } catch (err) {
    console.error(`Error pada /${interaction.commandName}:`, err);
    if (interaction.deferred || interaction.replied) {
      await interaction
        .editReply(`❌ Gagal: \`${err.message}\``)
        .catch(() => {});
    } else {
      await interaction
        .reply({ content: `❌ Gagal: \`${err.message}\``, ephemeral: true })
        .catch(() => {});
    }
  } finally {
    busyGuilds.delete(interaction.guildId);
  }
});

client.on('messageCreate', async (message) => {
  if (message.author.bot || !message.guild) return;
  if (!message.content.startsWith(PREFIX)) return;

  const args = message.content.slice(PREFIX.length).trim().split(/\s+/);
  const cmdName = args.shift()?.toLowerCase();
  if (!cmdName) return;

  const command = prefixMap.get(cmdName);
  if (!command) return;

  if (GUILD_ID && message.guild.id !== GUILD_ID) {
    return message.reply('Command ini tidak diizinkan di server ini.');
  }

  const hasAdmin = message.member?.permissions.has(
    PermissionsBitField.Flags.Administrator
  );
  if (!hasAdmin && !isServerOwner(message.guild, message.author.id)) {
    return message.reply(
      'Hanya **Owner** atau **Administrator** yang boleh menjalankan command ini.'
    );
  }

  if (busyGuilds.has(message.guild.id)) {
    return message.reply(
      '⏳ Sedang ada perintah setup/delete yang berjalan di server ini.'
    );
  }

  busyGuilds.add(message.guild.id);
  try {
    await command.executePrefix(message, args);
  } catch (err) {
    console.error(`Error pada ${PREFIX}${cmdName}:`, err);
    await message.reply(`❌ Gagal: \`${err.message}\``).catch(() => {});
  } finally {
    busyGuilds.delete(message.guild.id);
  }
});

client.login(DISCORD_TOKEN);
