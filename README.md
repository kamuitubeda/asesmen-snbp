# Asesmen Mandiri SNBP

Aplikasi web gratis berbasis **Nuxt 4** untuk membantu siswa menghitung perkiraan peluang lolos SNBP (1–3 prodi) — **tanpa login dan tanpa database** — sekaligus mengarahkan pembaca secara halus ke halaman **Panduan & E-book** (`/ebook`).

## Fitur Utama

- **Langsung pakai tanpa login** — pengunjung langsung mengisi formulir dan bisa membandingkan 1 sampai 3 prodi secara gratis.
- **Rumus skor tetap di server** — perhitungan dijalankan melalui endpoint `POST /api/skor` sehingga logika skor tidak dikirim ke browser.
- **Funnel e-book yang natural** — setelah hasil asesmen keluar, muncul rekomendasi bacaan yang relevan menuju `/ebook` tanpa nada *hard-selling*.
- **Ringan & mudah di-deploy** — tidak memerlukan MySQL, SQLite, SMTP, atau konfigurasi Google OAuth.

## Struktur Folder

```text
app/
  pages/
    index.vue          # Halaman utama: formulir → hasil asesmen (1–3 prodi)
    ebook.vue          # Halaman Panduan & E-book (SNBP, Kuliah, Karier)
  components/
    FormLangkah.vue    # Formulir bertahap
    HasilAsesmen.vue   # Perbandingan prodi, analisis, & rekomendasi bacaan
  utils/
    ebook.ts           # Daftar e-book, deskripsi, FAQ, dan link default
    langkah.ts         # Daftar pertanyaan formulir
    analisis.ts        # Teks interpretasi hasil
    api.ts             # Helper pemanggil API
  assets/css/main.css  # Gaya tampilan (terang & gelap otomatis)
shared/
  utils/opsi.ts        # Pilihan jawaban (dipakai browser dan server)
server/
  api/skor.post.ts     # Endpoint hitung skor (rate limit 40 req/menit/IP)
  utils/skor.ts        # Rumus skor dan validasi jawaban
```

## Menjalankan di Komputer Lokal

Pastikan sudah terpasang **Node.js 22.13+**.

```bash
npm install
npm run dev
```

Lalu buka:
- **Asesmen:** `http://localhost:3000`
- **Panduan & E-book:** `http://localhost:3000/ebook`

## Mengatur Daftar & Link E-book

Semua judul, ringkasan, daftar isi, FAQ, dan link default berada di `app/utils/ebook.ts`.

Jika ingin mengganti link tanpa mengubah kode, salin `.env.example` menjadi `.env` lalu isi variabel berikut (opsional):

| Variabel `.env` | Kegunaan |
| --- | --- |
| `NUXT_PUBLIC_LINKS_KATALOG_LYNK` | Link katalog lengkap Lynk.id |
| `NUXT_PUBLIC_LINKS_EBOOK_BEDAH_DATA` | E-book Bedah Data SNBP 2026 |
| `NUXT_PUBLIC_LINKS_EBOOK_NAIK_BUS` | E-book Jangan Asal Naik Bus |
| `NUXT_PUBLIC_LINKS_EBOOK_ERA_AI` | E-book Kuliah di Era AI |
| `NUXT_PUBLIC_LINKS_EBOOK_WAWANCARA` | E-book 100 Pertanyaan Wawancara Kerja |
| `NUXT_PUBLIC_LINKS_KOMUNITAS` | Link komunitas (opsional) |

## API

Saat ini hanya ada satu endpoint:

- **`POST /api/skor`**
  - Request: `{ "answers": { ... } }`
  - Response sukses: `{ "ok": true, "results": [ ... ] }`
  - Error: `400 INVALID_INPUT` (input tidak valid / > 3 prodi), `429 RATE_LIMIT` (> 40 permintaan/menit/IP)

## Deployment

### Cloudflare Pages (default)

Preset bawaan di `nuxt.config.ts` sudah diatur ke `cloudflare-pages`.

1. Hubungkan repository ke **Cloudflare Pages**.
2. Atur konfigurasi build:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Endpoint `POST /api/skor` otomatis berjalan sebagai **Cloudflare Pages Function**.
4. *(Opsional)* Tambahkan variabel `NUXT_PUBLIC_LINKS_*` di dashboard Cloudflare Pages → *Settings → Environment variables* jika ingin mengubah link tanpa edit kode.
5. *(Opsional)* Untuk proteksi anti-spam tambahan di luar rate limit in-memory, aktifkan *Rate Limiting Rules* di dashboard Cloudflare.

### Server Node.js / VPS (alternatif)

Jika ingin menjalankan di VPS sendiri, ubah `nitro.preset` di `nuxt.config.ts` menjadi `"node-server"`, lalu jalankan:

```bash
npm run build
npm run start
```

Untuk panduan Nginx/PM2/CloudPanel, lihat `PANDUAN-DEPLOY.md` dan `PANDUAN-CLOUDPANEL.md` *(abaikan bagian setup database, SMTP, dan Google OAuth karena sudah tidak digunakan)*.
