# Discord Setup Bot

Bot otomatisasi administrasi server Discord berbasis **Node.js** (`discord.js`) untuk setup, sinkronisasi, dan pembersihan struktur server.

![Discord Setup Bot](./assets/banner.jpeg)

Daripada membuat puluhan channel, mengonfigurasi *permission*, dan mengetik pesan *pin* satu per satu secara manual setiap kali server dirombak, seluruh arsitektur server ini dapat dibangun secara instan melalui satu perintah.

---

## 🚀 Yang Dikerjakan Bot Ini

- **Auto-Setup (`setupWarkop.js`)**
  Membuat dan menyinkronkan **7 role utama** lengkap dengan warna, status terpisah (*hoist*), dan hak aksesnya, lalu membangun **5 kategori beserta seluruh channel teks dan voice**. Eksekusi berjalan dua tahap: channel dibuat terlebih dahulu agar ID terkumpul, kemudian pesan panduan, aturan, dan format laporan dikirim dan di-*pin* dengan mention channel yang valid (`<#ID>`).
- **Safe Reset & Wipe (`deleteAll.js` & `resetWarkop.js`)**
  Menghapus channel dan role buatan server secara aman tanpa menyentuh channel `🎛️・owner-command` agar bot tetap memiliki ruang kontrol saat proses reset berjalan.
- **AFK Channel Binding**
  Otomatis mengaitkan channel `🛌・HILANG KESADARAN (AFK)` sebagai *AFK Voice Channel* resmi server pada pengaturan Discord.

---

## 📂 Struktur Server

```text
┌── ☕┃MEJA KASIR ──┐
├── 🚪・pintu-depan          # Channel sambutan member baru
├── 🚪・pintu-belakang       # Log member keluar
├── 📜・rules-dan-info       # Aturan & navigasi server (pinned)
└── 🎭・ambil-role           # Panduan & daftar role server (pinned)

┌── 🍜┃AREA NONGKRONG ──┐
├── 💬・ngobrol-santai       # Meja obrolan santai member
├── 🎮・game-lainnya         # Mabar game 
├── 🎥・streamer-dan-live    # Etalase live stream kreator
├── 📸・media-dan-clip       # Tangkapan layar, klip, & meme
└── 🤖・bot-playground       # Area khusus perintah bot

┌── 🛒┃PASAR & TRADE ──┐
├── 🛒・wtb-cari-barang      # Lapak Want To Buy (WTB)
└── 🏷️・wts-jual-barang      # Lapak Want To Sell (WTS)

┌── ⚔️┃ZONA PVP & GUILD ──┐
├── 🔧・upgrade-item         # Request & diskusi upgrade item
├── 💝・donasi-backup        # Konfirmasi donasi & backup data
├── ⚠️・item-salah           # Laporan salah beli/tempa/kirim
├── 🔄・move-race            # Pengajuan pindah bangsa
├── 🔁・change-item          # Penukaran / konversi item
└── 💎・kas-guild            # Laporan cash flow & bukti kas guild

┌── 🎙️┃ADU SUARA ──┐
├── 🔊・PERANG ER EF         # Voice utama
├── 🎮・MABAR GAME LAIN      # Voice mabar game bebas
├── 🎥・ROOM STREAMER        # Ruang khusus streamer (role Streamer)
├── 🍺・NGOBROL SANTAI       # Tongkrongan voice chat santai
└── 🛌・HILANG KESADARAN (AFK) # Channel AFK resmi server
```
## 👑 Hierarki & Peran Role

Urutan role dari atas ke bawah (pastikan posisi role bot berada tepat di bawah `👑・Juragan Warkop` agar dapat mengelola role di bawahnya):

1. **`👑・Juragan Warkop`** — Administrator penuh server.
2. **`🛡️・Barista / Kasir`** — Moderator harian (*Manage Messages*, *Kick*, *Mute*, *Move*, *Moderate*).
3. **`🏴・ZeroHistory`** — Penanda anggota resmi / inti guild ZeroHistory.
4. **`⚔️・Komandan War`** — Pemimpin komando perang (*Priority Speaker*, *Move Members*, *Mute Members*).
5. **`☕・Warga Warkop`** — Role member standar dengan izin teks & voice dasar.
6. **`🎥・Streamer`** — Role kreator, akses voice `🎥・ROOM STREAMER` & promosi live.
7. **`🔔・Ping War`** — Role mention khusus jadwal Chip War & Pit Boss.

---

## 🛠️ Cara Pakai

### 1. Setup Environment

Clone repository, install dependensi, lalu siapkan file `.env` di folder root:

```bash
git clone [https://github.com/0xKogami/](https://github.com/0xKogami/)<nama-repo>.git
cd <nama-repo>
npm install
```
Isi file `.env`:

```env
DISCORD_TOKEN=your_bot_token
CLIENT_ID=your_application_id
GUILD_ID=your_server_id
PREFIX=!
```

### 2. Permission & Posisi Role

* Berikan izin **Administrator** atau minimal **Manage Channels**, **Manage Roles**, **Send Messages**, **Pin Messages**, dan **Move Members** pada bot.
* Di **Server Settings → Roles**, letakkan role bot di bawah `👑・Juragan Warkop` dan di atas role `🛡️・Barista / Kasir` hingga `🔔・Ping War`.

### 3. Jalankan Bot

```bash
node index.js
```
> **Catatan discord.js:** Bot ini menggunakan event `clientReady` alih-alih `ready` untuk kompatibilitas penuh dan menghindari *deprecation warning* pada konsol.

### 4. Perintah Tersedia

| Command | Prefix / Alias | Fungsi |
| :--- | :--- | :--- |
| `/setup-warkop` | `!setup-warkop` | Membangun/menyinkronkan role, kategori, channel, AFK binding, dan pesan *pin*. |
| `/delete-all` | `!delete-all HAPUS` | Menghapus semua channel dan role (kecuali `🎛️・owner-command` & role bot). |
| `/reset-warkop` | `!reset-warkop RESET` | Melakukan pembersihan total lalu otomatis setup ulang struktur server. |


---

Struktur channel, daftar role, maupun teks pesan *pin* di dalam `setupWarkop.js` bersifat modular — silakan sesuaikan atau modifikasi langsung dengan kebutuhan server masing-masing.

