const { PermissionsBitField, SlashCommandBuilder } = require('discord.js');
const deleteAllCmd = require('./deleteAll');
const setupWarkopCmd = require('./setupWarkop');

async function execute(guild, onProgress) {
  const delRes = await deleteAllCmd.execute(guild, onProgress);
  const setupRes = await setupWarkopCmd.execute(guild, onProgress);
  return { delRes, setupRes };
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName('reset-warkop')
    .setDescription(
      'Hapus semua (kecuali channel command Owner & Bot) lalu bangun ulang struktur WARKOP ZeroHistory'
    )
    .addStringOption((opt) =>
      opt
        .setName('konfirmasi')
        .setDescription('Ketik RESET untuk konfirmasi')
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionsBitField.Flags.Administrator),
  aliases: ['reset-warkop'],
  execute,
  async executeSlash(interaction) {
    const confirm = interaction.options.getString('konfirmasi', true);
    if (confirm !== 'RESET') {
      return interaction.reply({
        content: 'Dibatalkan. Isi `konfirmasi` dengan `RESET`.',
        ephemeral: true,
      });
    }

    await interaction.deferReply();
    const { delRes, setupRes } = await execute(
      interaction.guild,
      async (msg) => {
        await interaction.editReply(`⏳ ${msg}`).catch(() => {});
      }
    );
    await interaction.editReply(
      `🔄 **Reset Selesai!**\n• Channel command dipertahankan: <#${setupRes.commandChannelId}>\n• Channel terhapus: **${delRes.deletedChannels}** | Role terhapus: **${delRes.deletedRoles}**\n• Role baru dibuat: **${setupRes.roleCount}** | Kategori & channel baru: **${setupRes.channelCount}**`
    );
  },
  async executePrefix(message, args) {
    if (args[0] !== 'RESET') {
      return message.reply(
        '⚠️ Ketik `!reset-warkop RESET` untuk menghapus lalu membangun ulang server.'
      );
    }

    const statusMsg = await message.reply(
      '⏳ Mereset server **WARKOP ZeroHistory**...'
    );
    const { delRes, setupRes } = await execute(message.guild, async (msg) => {
      await statusMsg.edit(`⏳ ${msg}`).catch(() => {});
    });
    await statusMsg.edit(
      `🔄 **Reset Selesai!**\n• Channel command dipertahankan: <#${setupRes.commandChannelId}>\n• Channel terhapus: **${delRes.deletedChannels}** | Role terhapus: **${delRes.deletedRoles}**\n• Role baru dibuat: **${setupRes.roleCount}** | Kategori & channel baru: **${setupRes.channelCount}**`
    );
  },
};
