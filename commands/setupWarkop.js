const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  ChannelType,
  OverwriteType,
} = require('discord.js');

const OWNER_COMMAND_CHANNEL = {
  name: '🎛️・owner-command',
  topic: 'Channel khusus pengendalian perintah bot admin & reset server WARKOP ZeroHistory.',
};

const ROLE_CONFIG = [
  {
    name: '👑・Juragan Warkop',
    color: 0xe67e22,
    hoist: true,
    permissions: [PermissionFlagsBits.Administrator],
  },
  {
    name: '🛡️・Barista / Kasir',
    color: 0x3498db,
    hoist: true,
    permissions: [
      PermissionFlagsBits.ManageMessages,
      PermissionFlagsBits.KickMembers,
      PermissionFlagsBits.MuteMembers,
      PermissionFlagsBits.MoveMembers,
      PermissionFlagsBits.ModerateMembers,
    ],
  },
  {
    name: '🏴・ZeroHistory',
    color: 0xe74c3c,
    hoist: true,
    permissions: [],
  },
  {
    name: '⚔️・Komandan War',
    color: 0xf1c40f,
    hoist: true,
    permissions: [
      PermissionFlagsBits.PrioritySpeaker,
      PermissionFlagsBits.MoveMembers,
      PermissionFlagsBits.MuteMembers,
    ],
  },
  {
    name: '☕・Warga Warkop',
    color: 0x95a5a6,
    hoist: true,
    permissions: [
      PermissionFlagsBits.ViewChannel,
      PermissionFlagsBits.SendMessages,
      PermissionFlagsBits.EmbedLinks,
      PermissionFlagsBits.AttachFiles,
      PermissionFlagsBits.AddReactions,
      PermissionFlagsBits.UseExternalEmojis,
      PermissionFlagsBits.ReadMessageHistory,
      PermissionFlagsBits.Connect,
      PermissionFlagsBits.Speak,
      PermissionFlagsBits.Stream,
      PermissionFlagsBits.UseVAD,
    ],
  },
  {
    name: '🎥・Streamer',
    color: 0xe91e63,
    hoist: false,
    permissions: [],
  },
  {
    name: '🔔・Ping War',
    color: 0xd35400,
    hoist: false,
    permissions: [],
  },
];

function buildStructure(rolesByName, channelIds) {
  const rStreamer = rolesByName.get('🎥・Streamer')?.id;

  const chAmbilRole = channelIds.get('🎭・ambil-role');
  const chNgobrol = channelIds.get('💬・ngobrol-santai');
  const chGameLain = channelIds.get('🎮・game-lainnya');
  const chWtb = channelIds.get('🛒・wtb-cari-barang');
  const chWts = channelIds.get('🏷️・wts-jual-barang');
  const chUpgrade = channelIds.get('🔧・upgrade-item');
  const chKasGuild = channelIds.get('💎・kas-guild');

  const mention = (id, fallback) => (id ? `<#${id}>` : `**#${fallback}**`);

  return [
    {
      category: '┌── ☕┃MEJA KASIR ──┐',
      channels: [
        {
          name: '🚪・pintu-depan',
          type: ChannelType.GuildText,
          topic: 'Sambutan member baru yang merapat ke WARKOP ZeroHistory.',
          pinMessage: null, // Ditangani Carl-bot Welcome Embed
        },
        {
          name: '🚪・pintu-belakang',
          type: ChannelType.GuildText,
          topic: 'Catatan member yang pamit meninggalkan WARKOP ZeroHistory.',
          pinMessage: null, // Khusus log member keluar / goodbye
        },
        {
          name: '📜・rules-dan-info',
          type: ChannelType.GuildText,
          topic: 'Aturan utama & panduan singkat tongkrongan WARKOP ZeroHistory.',
          pinMessage: [
            '📜 **ATURAN & INFO — WARKOP ZEROHISTORY**',
            'Selamat datang di basecamp kami! Supaya suasana warkop tetap asik, aman, dan nyaman untuk semua member, silakan patuhi ketentuan berikut:',
            '',
            '📌 **Aturan Utama**',
            '1. **Saling Menghargai:** Dilarang keras rasisme, SARA, *hate speech*, penghinaan personal, atau memancing keributan antar-member.',
            '2. **Konten Aman:** Dilarang menyebarkan konten NSFW/pornografi, *gore*/kekerasan ekstrem, *scam*/penipuan, *phishing*, *malware*, atau tautan mencurigakan.',
            '3. **Jaga Ketertiban Chat:** Hindari *spam*, *flooding* pesan/emoji/sticker, *caps lock* berlebihan, serta penyalahgunaan `@everyone` atau `@here`.',
            '4. **Jual-Beli Tertib:** Gunakan lapak yang sesuai di area **PASAR & TRADE** dan hindari penipuan dalam bentuk apa pun.',
            '5. **Keputusan Pengurus:** Keputusan **Juragan Warkop** & **Barista / Kasir** bersifat final demi menjaga ketertiban server.',
            '',
            '☕ **Panduan Cepat Warkop**',
            `• Ambil role member, notifikasi war, atau streamer di ${mention(chAmbilRole, '🎭・ambil-role')}`,
            `• Ngobrol santai bareng warga warkop di ${mention(chNgobrol, '💬・ngobrol-santai')}`,
            `• Cari teman mabar game lain di ${mention(chGameLain, '🎮・game-lainnya')}`,
            `• Cek transparansi kas guild di ${mention(chKasGuild, '💎・kas-guild')} atau info upgrade di ${mention(chUpgrade, '🔧・upgrade-item')}`,
            '',
            '*Dengan berada di server ini, kamu dianggap menyetujui seluruh aturan di atas.*',
          ].join('\n'),
        },
        {
          name: '🎭・ambil-role',
          type: ChannelType.GuildText,
          topic: 'Pilih role Warga Warkop, Ping War, dan Streamer.',
          pinMessage: [
            '🎭 **AMBIL ROLE — WARKOP ZEROHISTORY**',
            'Pilih dan klik tombol/reaction di bawah sesuai identitas, kebutuhan info, maupun aktivitasmu di warkop:',
            '',
            '☕ **Status Member** *(wajib ambil untuk tanda resmi warga warkop)*',
            '☕ — **Warga Warkop** *(Member resmi WARKOP ZeroHistory)*',
            '',
            '🔔 **Notifikasi & Kreator** *(boleh ambil lebih dari satu)*',
            '🔔 — **Ping War** *(Notifikasi jadwal Chip War, PB, & panggilan perang)*',
            '🎥 — **Streamer** *(Info live stream & akses voice Room Streamer)*',
            '',
            '💡 *Role guild **ZeroHistory** & **Komandan War** diberikan langsung oleh pengurus. Klik ulang tombol/reaction yang sama jika ingin melepas role.*',
          ].join('\n'),
        },
      ],
    },
    {
      category: '┌── 🍜┃AREA NONGKRONG ──┐',
      channels: [
        {
          name: '💬・ngobrol-santai',
          type: ChannelType.GuildText,
          topic: 'Meja utama obrolan santai, keseharian, dan ngopi bareng.',
          pinMessage: [
            '💬 **NGOBROL SANTAI — WARKOP ZEROHISTORY**',
            'Meja utama warkop sudah dibuka! Silakan duduk, pesan kopi, dan mulai obrolan santai di sini.',
            '',
            '• Bahas keseharian, musik, film, atau sekadar menyapa sesama member',
            '• Diskusi ringan seputar RF Online maupun topik bebas yang tetap sopan & asik',
            '• Hindari pembahasan SARA, politik berat, atau drama personal',
            '',
            'Kopinya sudah siap, silakan mulai ngobrol! ☕🔥',
          ].join('\n'),
        },
        {
          name: '🎮・game-lainnya',
          type: ChannelType.GuildText,
          topic: 'Cari teman mabar dan diskusi game selain RF Online.',
          pinMessage: [
            '🎮 **GAME LAINNYA — WARKOP ZEROHISTORY**',
            'Lagi rehat dari RF Online atau mau cari teman mabar game lain? Di sinilah tempatnya!',
            '',
            '• Cari party / mabar (*Valorant*, *RuneScape: Dragonwilds*, *Dragon Nest*, MOBA, RPG, dll.)',
            '• Share *ID / Nickname / Room Code* buat main bareng',
            '• Diskusi *patch*, *build*, *setting*, atau rekomendasi game seru',
            '',
            'Tulis nama game, mode, dan jam mainmu biar gampang ketemu teman mabar! 🎯🕹️',
          ].join('\n'),
        },
        {
          name: '🎥・streamer-dan-live',
          type: ChannelType.GuildText,
          topic: 'Etalase tautan live stream kreator WARKOP ZeroHistory.',
          pinMessage: [
            '🎥 **STREAMER & LIVE — WARKOP ZEROHISTORY**',
            'Etalase bagi para kreator dan streamer warkop yang sedang *live*!',
            '',
            `• Ambil role **Streamer** di ${mention(chAmbilRole, '🎭・ambil-role')} untuk mulai membagikan tautan *live stream* kamu di sini`,
            '• Sertakan judul singkat & platform (*YouTube / TikTok / Twitch / Kick*) saat membagikan link',
            '• Ramaikan & dukung sesama kreator warkop yang sedang mengudara!',
          ].join('\n'),
        },
        {
          name: '📸・media-dan-clip',
          type: ChannelType.GuildText,
          topic: 'Screenshot, klip war, momen lucu, dan meme komunitas.',
          pinMessage: [
            '📸 **MEDIA & CLIP — WARKOP ZEROHISTORY**',
            'Tempat berbagi tangkapan layar (*screenshot*), klip war epic, momen lucu, foto setup, hingga meme komunitas.',
            '',
            '📌 **Aturan Singkat:**',
            '• Dilarang keras mengirim konten NSFW, *gore*, atau menyinggung SARA/pribadi member lain',
            '• Untuk video berdurasi panjang/ukuran besar, disarankan menggunakan tautan YouTube/Streamable/Clip',
          ].join('\n'),
        },
        {
          name: '🤖・bot-playground',
          type: ChannelType.GuildText,
          topic: 'Area khusus menjalankan perintah bot utilitas, musik, atau mini-games.',
          pinMessage: [
            '🤖 **BOT PLAYGROUND — WARKOP ZEROHISTORY**',
            'Gunakan channel ini khusus untuk menjalankan perintah bot (musik, cek profil, level, mini-games, atau utilitas bot lainnya) agar channel obrolan utama tetap bersih dari spam command.',
          ].join('\n'),
        },
      ],
    },
    {
      category: '┌── 🛒┃PASAR & TRADE ──┐',
      channels: [
        {
          name: '🛒・wtb-cari-barang',
          type: ChannelType.GuildText,
          topic: 'Lapak khusus Want To Buy (WTB) / mencari item, equip, atau jasa.',
          pinMessage: [
            '🛒 **WTB — CARI BARANG (WARKOP ZEROHISTORY)**',
            'Channel khusus bagi kamu yang sedang **mencari (Want To Buy)** item, equip, senjata, Dalant/CP, atau jasa di RF Online.',
            '',
            '📝 **Format Posting yang Disarankan:**',
            '• **[WTB]** Nama Item / Kebutuhan',
            '• **Spesifikasi & Budget:** Opsi/tempaan yang dicari & kisaran harga',
            '• **Kontak:** Tag Discord atau Nickname In-Game',
            '',
            `💡 *Ingin menawarkan dagangan? Gunakan ${mention(chWts, '🏷️・wts-jual-barang')}. Selalu berhati-hati dalam bertransaksi dan gunakan rekber/perantara terpercaya bila perlu.*`,
          ].join('\n'),
        },
        {
          name: '🏷️・wts-jual-barang',
          type: ChannelType.GuildText,
          topic: 'Lapak khusus Want To Sell (WTS) / menjual item, equip, atau jasa.',
          pinMessage: [
            '🏷️ **WTS — JUAL BARANG (WARKOP ZEROHISTORY)**',
            'Channel khusus bagi kamu yang ingin **menjual (Want To Sell)** item, equip, senjata, Dalant/CP, atau jasa *crafting/upgrade* di RF Online.',
            '',
            '📝 **Format Posting yang Disarankan:**',
            '• **[WTS]** Nama Item / Jasa',
            '• **Detail & Harga:** Kondisi item (+berapa, opsi, slot) & harga yang ditawarkan',
            '• **Kontak:** Tag Discord atau Nickname In-Game',
            '',
            `💡 *Sedang mencari barang tertentu? Posting di ${mention(chWtb, '🛒・wtb-cari-barang')}. Pihak admin tidak bertanggung jawab atas kelalaian transaksi pribadi.*`,
          ].join('\n'),
        },
      ],
    },
    {
      category: '┌── ⚔️┃ZONA PVP & GUILD ──┐',
      channels: [
        {
          name: '🔧・upgrade-item',
          type: ChannelType.GuildText,
          topic: 'Informasi, diskusi, dan pengajuan upgrade/tempa item.',
          pinMessage: [
            '🔧 **UPGRADE ITEM — WARKOP ZEROHISTORY**',
            'Channel khusus untuk diskusi, info mekanisme, dan pengajuan **upgrade / tempa item**.',
            '',
            '📝 **Format Laporan / Pengajuan Upgrade:**',
            '• **Nickname / ID Akun:**',
            '• **Nama & Detail Item:** *(jenis item, slot, upgrade/opsi saat ini)*',
            '• **Target Upgrade / Catatan:** *(target +berapa / opsi / bahan yang disiapkan)*',
            '• **Bukti / Screenshot:** *(lampirkan gambar bila diperlukan)*',
            '',
            '⚠️ *Pastikan seluruh syarat & ketentuan upgrade sudah sesuai sebelum mengajukan.*',
          ].join('\n'),
        },
        {
          name: '💝・donasi-backup',
          type: ChannelType.GuildText,
          topic: 'Konfirmasi donasi dukungan & data backup akun/aset/server.',
          pinMessage: [
            '💝 **DONASI & BACKUP — WARKOP ZEROHISTORY**',
            'Channel khusus untuk konfirmasi **donasi** serta pencatatan **backup** data/aset sesuai ketentuan yang berlaku.',
            '',
            '📝 **Format Konfirmasi Donasi / Backup:**',
            '• **Jenis Pengajuan:** *Donasi* / *Backup* / *Donasi & Backup*',
            '• **Nickname / ID Akun:**',
            '• **Rincian / Nominal / Data Backup:** *(tuliskan detail dengan jelas)*',
            '• **Bukti Transfer / Screenshot:** *(sertakan bukti valid)*',
            '',
            '🙏 *Terima kasih atas dukungan dan partisipasimu untuk WARKOP ZeroHistory!*',
          ].join('\n'),
        },
        {
          name: '⚠️・item-salah',
          type: ChannelType.GuildText,
          topic: 'Pelaporan kendala item salah beli, salah tempa, salah slot, atau salah kirim.',
          pinMessage: [
            '⚠️ **PELAPORAN ITEM SALAH — WARKOP ZEROHISTORY**',
            'Gunakan channel ini untuk melaporkan kendala **item salah** (salah beli, salah tempa, salah slot, atau salah kirim).',
            '',
            '📝 **Format Laporan Item Salah:**',
            '• **Nickname / ID Akun:**',
            '• **Jenis Kesalahan:** *(salah beli / salah tempa / salah slot / salah kirim / lainnya)*',
            '• **Item Bermasalah & Item yang Dimaksud:**',
            '• **Kronologi Singkat & Bukti Screenshot:**',
            '',
            '📌 *Sertakan bukti yang jelas dan hindari spam laporan sambil menunggu tindak lanjut pengurus.*',
          ].join('\n'),
        },
        {
          name: '🔄・move-race',
          type: ChannelType.GuildText,
          topic: 'Pengajuan & informasi perpindahan bangsa (Move Race).',
          pinMessage: [
            '🔄 **MOVE RACE — WARKOP ZEROHISTORY**',
            'Channel khusus untuk informasi dan pengajuan **perpindahan bangsa (Move Race)**.',
            '',
            '📝 **Format Pengajuan Move Race:**',
            '• **Nickname / ID Akun:**',
            '• **Bangsa Saat Ini:** *(Accretia / Bellato / Cora)*',
            '• **Bangsa Tujuan:** *(Accretia / Bellato / Cora)*',
            '• **Catatan / Keterangan Tambahan:** *(status guild/item/syarat terkait)*',
            '',
            '⚠️ *Periksa kembali syarat & konsekuensi pindah bangsa sebelum mengajukan.*',
          ].join('\n'),
        },
        {
          name: '🔁・change-item',
          type: ChannelType.GuildText,
          topic: 'Pengajuan & informasi penukaran/konversi item (Change Item).',
          pinMessage: [
            '🔁 **CHANGE ITEM — WARKOP ZEROHISTORY**',
            'Channel khusus untuk informasi dan pengajuan **penukaran / konversi item (Change Item)**.',
            '',
            '📝 **Format Pengajuan Change Item:**',
            '• **Nickname / ID Akun:**',
            '• **Item Asal:** *(nama, status +/opsi/slot item saat ini)*',
            '• **Item Tujuan:** *(nama/jenis item pengganti yang diinginkan)*',
            '• **Bukti / Screenshot Item:** *(lampirkan gambar item di inventory/bank)*',
            '',
            '📌 *Pastikan item yang akan ditukar memenuhi ketentuan Change Item yang berlaku.*',
          ].join('\n'),
        },
        {
          name: '💎・kas-guild',
          type: ChannelType.GuildText,
          topic: 'Laporan cash flow (pemasukan, pengeluaran, saldo) & bukti keuangan guild demi transparansi member.',
          pinMessage: [
            '💎 **KAS GUILD & TRANSPARANSI KEUANGAN — WARKOP ZEROHISTORY**',
            'Channel laporan resmi **Cash Flow** serta **bukti keuangan guild** agar seluruh pemasukan, pengeluaran, dan saldo guild dapat dipantau secara transparan oleh member.',
            '',
            '📊 **Prinsip Transparansi Kas:**',
            '• Setiap pemasukan maupun pengeluaran kas dicatat beserta tanggal, nominal/item, dan keterangan jelas',
            '• Setiap mutasi **wajib** disertai bukti transaksi (screenshot transfer/mutasi/drop/log/nota) yang valid',
            '• Saldo berjalan diperbarui secara berkala agar member dapat mengecek kondisi kas kapan saja',
            '',
            '📝 **Format Pencatatan Cash Flow:**',
            '• **Tanggal:** DD/MM/YYYY',
            '• **Tipe Transaksi:** 🟢 *Pemasukan (Cash In)* / 🔴 *Pengeluaran (Cash Out)*',
            '• **Nominal / Aset:** *(contoh: Rp150.000 / 500M Dalant / 10x Item X)*',
            '• **Keterangan:** *(sumber pemasukan atau tujuan penggunaan dana/aset)*',
            '• **Saldo Kas Terkini:** *(saldo sebelum → saldo sesudah transaksi)*',
            '• **Bukti Keuangan:** *(wajib lampirkan gambar/screenshot bukti transaksi)*',
          ].join('\n'),
        },
      ],
    },
    {
      category: '┌── 🎙️┃ADU SUARA ──┐',
      channels: [
        {
          name: '🔊・PERANG ER EF',
          type: ChannelType.GuildVoice,
          topic: 'Voice koordinasi utama saat Chip War, Pit Boss, dan rusuh.',
          pinMessage: null,
        },
        {
          name: '🎮・MABAR GAME LAIN',
          type: ChannelType.GuildVoice,
          topic: 'Voice chat mabar game di luar RF Online.',
          pinMessage: null,
        },
        {
          name: '🎥・ROOM STREAMER',
          type: ChannelType.GuildVoice,
          topic: 'Voice khusus streamer & live mabar.',
          permissionOverwrites: rStreamer
            ? [
                {
                  id: rStreamer,
                  type: OverwriteType.Role,
                  allow: [
                    PermissionFlagsBits.ViewChannel,
                    PermissionFlagsBits.Connect,
                    PermissionFlagsBits.Speak,
                    PermissionFlagsBits.Stream,
                  ],
                },
              ]
            : [],
          pinMessage: null,
        },
        {
          name: '🍺・NGOBROL SANTAI',
          type: ChannelType.GuildVoice,
          topic: 'Voice santai nongkrong ngopi bareng.',
          pinMessage: null,
        },
        {
          name: '🛌・HILANG KESADARAN (AFK)',
          type: ChannelType.GuildVoice,
          isAfkChannel: true,
          topic: 'Channel AFK otomatis untuk member yang ketiduran di warkop.',
          pinMessage: null,
        },
      ],
    },
  ];
}

async function ensureOwnerCommandChannel(guild) {
  let channel = guild.channels.cache.find(
    (c) => c.type === ChannelType.GuildText && c.name === OWNER_COMMAND_CHANNEL.name
  );

  if (!channel) {
    channel = await guild.channels.create({
      name: OWNER_COMMAND_CHANNEL.name,
      type: ChannelType.GuildText,
      topic: OWNER_COMMAND_CHANNEL.topic,
      permissionOverwrites: [
        {
          id: guild.roles.everyone.id,
          type: OverwriteType.Role,
          deny: [PermissionFlagsBits.ViewChannel],
        },
      ],
      reason: 'Memastikan channel perintah owner/reset tersedia',
    });
  }

  return channel;
}

async function ensureRole(guild, spec) {
  const existing = guild.roles.cache.find((r) => r.name === spec.name);
  if (existing) {
    await existing
      .edit({
        color: spec.color,
        hoist: spec.hoist,
        permissions: spec.permissions || [],
        reason: 'Sinkronisasi role WARKOP ZeroHistory',
      })
      .catch(() => {});
    return existing;
  }

  return guild.roles.create({
    name: spec.name,
    color: spec.color,
    hoist: spec.hoist,
    permissions: spec.permissions || [],
    reason: 'Setup WARKOP ZeroHistory',
  });
}

async function ensureCategory(guild, name) {
  const existing = guild.channels.cache.find(
    (c) => c.type === ChannelType.GuildCategory && c.name === name
  );
  if (existing) return existing;

  return guild.channels.create({
    name,
    type: ChannelType.GuildCategory,
    reason: 'Setup kategori WARKOP ZeroHistory',
  });
}

async function ensureChannel(guild, category, spec) {
  const existing = guild.channels.cache.find(
    (c) => c.parentId === category.id && c.name === spec.name
  );

  const overwrites = spec.permissionOverwrites || [];

  if (existing) {
    if (overwrites.length > 0) {
      await existing.permissionOverwrites.set(overwrites).catch(() => {});
    }
    if (spec.isAfkChannel && existing.type === ChannelType.GuildVoice) {
      await guild.setAFKChannel(existing.id).catch(() => {});
    }
    return existing;
  }

  const channel = await guild.channels.create({
    name: spec.name,
    type: spec.type,
    parent: category.id,
    topic: spec.type === ChannelType.GuildText ? spec.topic : undefined,
    permissionOverwrites: overwrites,
    reason: 'Setup channel WARKOP ZeroHistory',
  });

  if (spec.isAfkChannel && channel.type === ChannelType.GuildVoice) {
    await guild.setAFKChannel(channel.id).catch(() => {});
  }

  return channel;
}

async function syncPinMessage(channel, pinMessage) {
  if (!pinMessage || channel.type !== ChannelType.GuildText) return;

  const pinned = await channel.messages.fetchPinned().catch(() => null);
  const alreadyPinned = pinned?.some((m) => m.content === pinMessage);

  if (!alreadyPinned) {
    const sent = await channel.send({ content: pinMessage });
    await sent.pin().catch(() => {});
  }
}

async function execute(guild, onProgress) {
  const rolesByName = new Map();

  for (const roleSpec of ROLE_CONFIG) {
    const role = await ensureRole(guild, roleSpec);
    rolesByName.set(role.name, role);
  }

  if (onProgress) {
    await onProgress('Role disinkronkan. Membuat kategori & channel...');
  }

  const initialStructure = buildStructure(rolesByName, new Map());
  const channelMap = new Map();

  for (const catSpec of initialStructure) {
    const category = await ensureCategory(guild, catSpec.category);
    for (const chSpec of catSpec.channels) {
      const channel = await ensureChannel(guild, category, chSpec);
      channelMap.set(chSpec.name, channel);
    }
  }

  const resolvedIds = new Map(
    Array.from(channelMap.entries()).map(([name, ch]) => [name, ch.id])
  );
  const finalStructure = buildStructure(rolesByName, resolvedIds);

  let pinnedCount = 0;
  for (const catSpec of finalStructure) {
    for (const chSpec of catSpec.channels) {
      const channel = channelMap.get(chSpec.name);
      if (channel && chSpec.pinMessage) {
        await syncPinMessage(channel, chSpec.pinMessage);
        pinnedCount += 1;
      }
    }
  }

  return {
    rolesCount: ROLE_CONFIG.length,
    categoriesCount: finalStructure.length,
    channelsCount: channelMap.size,
    pinnedCount,
  };
}

module.exports = {
  OWNER_COMMAND_CHANNEL,
  ensureOwnerCommandChannel,
  execute,
  data: new SlashCommandBuilder()
    .setName('setup-warkop')
    .setDescription('Membuat & menyinkronkan struktur kategori, channel, role, dan teks panduan WARKOP ZeroHistory')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async executeSlash(interaction) {
    if (!interaction.guild) {
      return interaction.reply({
        content: 'Perintah ini hanya bisa dijalankan di dalam server.',
        ephemeral: true,
      });
    }

    await interaction.deferReply({ ephemeral: true });
    const res = await execute(interaction.guild, async (msg) => {
      await interaction.editReply(`⏳ ${msg}`).catch(() => {});
    });

    return interaction.editReply({
      content: [
        '✅ **Setup WARKOP ZeroHistory selesai!**',
        `• Role disinkronkan: **${res.rolesCount}**`,
        `• Kategori diproses: **${res.categoriesCount}**`,
        `• Total channel dibuat/dicek: **${res.channelsCount}**`,
        `• Channel teks diisi panduan & di-pin: **${res.pinnedCount}**`,
        `• Channel AFK diatur ke: **🛌・HILANG KESADARAN (AFK)**`,
      ].join('\n'),
    });
  },
  async executePrefix(message) {
    if (!message.guild) return;

    const statusMsg = await message.reply('⏳ Menjalankan setup WARKOP ZeroHistory...');
    const res = await execute(message.guild, async (msg) => {
      await statusMsg.edit(`⏳ ${msg}`).catch(() => {});
    });

    await statusMsg.edit({
      content: [
        '✅ **Setup WARKOP ZeroHistory selesai!**',
        `• Role disinkronkan: **${res.rolesCount}**`,
        `• Kategori diproses: **${res.categoriesCount}**`,
        `• Total channel dibuat/dicek: **${res.channelsCount}**`,
        `• Channel teks diisi panduan & di-pin: **${res.pinnedCount}**`,
        `• Channel AFK diatur ke: **🛌・HILANG KESADARAN (AFK)**`,
      ].join('\n'),
    });
  },
};
