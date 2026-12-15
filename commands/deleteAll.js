const { PermissionsBitField, SlashCommandBuilder } = require('discord.js');
const {
  OWNER_COMMAND_CHANNEL,
  ensureOwnerCommandChannel,
} = require('./setupWarkop');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function execute(guild, onProgress) {
  let deletedChannels = 0;
  let skippedChannels = 0;
  let deletedRoles = 0;
  let skippedRoles = 0;

  const botMember = await guild.members.fetchMe();

  const preservedCmdChannel = await ensureOwnerCommandChannel(guild);

  const channels = await guild.channels.fetch();
  for (const [, channel] of channels) {
    if (!channel) continue;

    if (
      channel.id === preservedCmdChannel.id ||
      channel.name === OWNER_COMMAND_CHANNEL.name
    ) {
      skippedChannels++;
      continue;
    }

    try {
      await channel.delete('Delete all channels via Warkop bot');
      deletedChannels++;
      await sleep(300);
    } catch (err) {
      console.warn(`Gagal menghapus channel ${channel.name}:`, err.message);
      skippedChannels++;
    }
  }

  const finalCmdChannel = await ensureOwnerCommandChannel(guild);

  if (onProgress) {
    await onProgress(
      `Channel terhapus: **${deletedChannels}** (${finalCmdChannel} dipertahankan). Menghapus role...`
    );
  }

  const roles = await guild.roles.fetch();
  const deletableRoles = [...roles.values()]
    .filter((role) => role.id !== guild.id)
    .filter((role) => !role.managed)
    .filter(
      (role) => role.editable && role.position < botMember.roles.highest.position
    )
    .sort((a, b) => b.position - a.position);

  for (const role of deletableRoles) {
    try {
      await role.delete('Delete all roles via Warkop bot');
      deletedRoles++;
      await sleep(250);
    } catch (err) {
      console.warn(`Gagal menghapus role ${role.name}:`, err.message);
      skippedRoles++;
    }
  }

  skippedRoles += [...roles.values()].filter(
    (role) =>
      role.id !== guild.id &&
      (role.managed ||
        !role.editable ||
        role.position >= botMember.roles.highest.position)
  ).length;

  return {
    deletedChannels,
    skippedChannels,
    deletedRoles,
    skippedRoles,
    commandChannelId: finalCmdChannel.id,
  };
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName('delete-all')
    .setDescription(
      'Hapus semua channel (kecuali channel command Owner & Bot) dan role yang bisa dihapus bot'
    )
    .addStringOption((opt) =>
      opt
        .setName('konfirmasi')
        .setDescription('Ketik HAPUS untuk konfirmasi')
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionsBitField.Flags.Administrator),
  aliases: ['delete-all'],
  execute,
  async executeSlash(interaction) {
    const confirm = interaction.options.getString('konfirmasi', true);
    if (confirm !== 'HAPUS') {
      return interaction.reply({
        content: 'Dibatalkan. Isi `konfirmasi` dengan `HAPUS`.',
        ephemeral: true,
      });
    }

    await interaction.deferReply();
    const res = await execute(interaction.guild, async (msg) => {
      await interaction.editReply(`⏳ ${msg}`).catch(() => {});
    });
    await interaction.editReply(
      `🗑️ **Delete All Selesai!**\n• Channel terhapus: **${res.deletedChannels}** (dipertahankan/terlewat: **${res.skippedChannels}**, termasuk <#${res.commandChannelId}>)\n• Role terhapus: **${res.deletedRoles}** (terlewat: **${res.skippedRoles}**)`
    );
  },
  async executePrefix(message, args) {
    if (args[0] !== 'HAPUS') {
      return message.reply(
        '⚠️ Ketik `!delete-all HAPUS` untuk menghapus semua channel dan role.'
      );
    }

    const statusMsg = await message.reply(
      '⏳ Menghapus semua channel (kecuali channel command Owner & Bot) dan role...'
    );
    const res = await execute(message.guild, async (msg) => {
      await statusMsg.edit(`⏳ ${msg}`).catch(() => {});
    });
    await statusMsg.edit(
      `🗑️ **Delete All Selesai!**\n• Channel terhapus: **${res.deletedChannels}** (dipertahankan/terlewat: **${res.skippedChannels}**, termasuk <#${res.commandChannelId}>)\n• Role terhapus: **${res.deletedRoles}** (terlewat: **${res.skippedRoles}**)`
    );
  },
};
