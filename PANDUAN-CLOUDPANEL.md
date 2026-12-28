# Panduan Deploy dengan CloudPanel (Ubuntu 24.04)

CloudPanel adalah panel server gratis. Ia memasang dan mengatur Nginx, MySQL/MariaDB, sertifikat HTTPS, firewall, dan backup lewat tampilan web. Panduan ini **menggantikan** [PANDUAN-DEPLOY.md](PANDUAN-DEPLOY.md). Jangan ikuti keduanya di server yang sama.

VPS-mu (1 vCPU, 3 GB RAM, 20 GB) memenuhi kebutuhan minimum CloudPanel.

## 1. Pasang CloudPanel

CloudPanel **harus dipasang di VPS yang masih bersih**. Kalau kamu sudah sempat memasang Nginx atau MariaDB secara manual, instal ulang OS VPS dari panel penyedia VPS terlebih dahulu.

1. Arahkan domain ke VPS di panel DNS: record **A** `@` dan `www` → `217.216.146.9`.
2. Masuk SSH sebagai root, lalu:
   ```bash
   apt update && apt -y upgrade && apt -y install curl wget sudo
   ```
3. Buka dokumentasi resmi CloudPanel (cloudpanel.io → Docs → Getting Started → Ubuntu 24.04). Salin **perintah instalasinya persis seperti di sana**, karena perintah itu menyertakan pemeriksaan checksum. Saat memilih database, pilih **MariaDB** atau **MySQL 8**. Aplikasi ini cocok dengan keduanya.
4. Setelah selesai, buka `https://217.216.146.9:8443` dan segera buat akun admin. Browser akan memperingatkan soal sertifikat di tahap ini, dan itu normal.

## 2. Amankan panel

- **Admin Area → Security → Firewall:** port 8443 (panel) sebaiknya hanya dibuka untuk IP rumah/kantormu. Port 80 dan 443 tetap terbuka untuk semua.
- Aktifkan **Two-Factor Authentication** untuk akun admin CloudPanel.

## 3. Buat situs Node.js

**Sites → Add Site → Create a Node.js Site**

| Isian | Nilai |
| --- | --- |
| Domain Name | `domainmu.com` |
| Node.js Version | 22 |
| App Port | `3000` |
| Site User / Password | misalnya `asesmen` dengan password acak |

CloudPanel otomatis membuat konfigurasi Nginx yang meneruskan domain ke `127.0.0.1:3000`.

**Perbaikan kecil di Vhost (penting untuk pembatas percobaan login):** buka situs → tab **Vhost**, cari baris

```
proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
```

lalu ganti menjadi

```
proxy_set_header X-Forwarded-For $remote_addr;
```

dan simpan. Tanpa perubahan ini, pengunjung bisa memalsukan alamat IP-nya untuk melewati batas percobaan OTP.

## 4. Buat database

Buka situs → tab **Databases → Add Database**:

- Database Name: `asesmen_snbp`
- Database User Name: `asesmen`
- Password: klik generate, lalu **salin** untuk `.env`

Tabel dibuat otomatis oleh aplikasi saat pertama berjalan.

## 5. Unggah, atur, dan build aplikasi

Masuk SSH sebagai **site user** (bukan root):

```bash
ssh asesmen@217.216.146.9
cd ~/htdocs/domainmu.com
```

Unggah proyek ke folder itu, pilih salah satu:

- **Dengan GitHub privat:** `git clone https://github.com/NAMAKAMU/asesmen-snbp.git .` (folder harus kosong; hapus dulu file bawaan kalau ada).
- **Tanpa GitHub:** unggah zip proyek (tanpa `node_modules`, `.nuxt`, `.output`, `.env`) lewat menu **File Manager** CloudPanel, lalu ekstrak.

Buat `.env`:

```bash
cp .env.example .env
nano .env
```

Isi seperti di [.env.example](.env.example), dengan catatan:

- `PORT=3000` (sama dengan App Port) dan `HOST=127.0.0.1`
- `NUXT_DB_HOST=127.0.0.1`, `NUXT_DB_USER=asesmen`, `NUXT_DB_PASSWORD=` password dari langkah 4, `NUXT_DB_NAME=asesmen_snbp`
- `NUXT_RAHASIA=` hasil `openssl rand -hex 32`
- `NUXT_ADMIN_EMAILS=` email Google-mu
- Client ID Google, SMTP, harga, dan link Lynk.id/Trakteer: lihat bagian 5 dan 6 di [PANDUAN-DEPLOY.md](PANDUAN-DEPLOY.md) (caranya sama persis)

Build dan jalankan dengan PM2:

```bash
chmod 600 .env
node --version          # pastikan v22
npm install -g pm2
npm ci
npm run build
pm2 start deploy/ecosystem.config.cjs
pm2 save
```

Supaya aplikasi menyala lagi setelah VPS restart, tambahkan tugas terjadwal di situs → tab **Cron Jobs**. Kalau menu itu tidak menerima `@reboot`, jalankan `crontab -e` sebagai site user dan tambahkan:

```
@reboot bash -lc 'cd ~/htdocs/domainmu.com && pm2 resurrect'
```

Cek: `curl http://127.0.0.1:3000/api/auth/saya` harus menjawab `{"masuk":false}`.

## 6. HTTPS

Situs → tab **SSL/TLS → Actions → New Let's Encrypt Certificate**. Centang `domainmu.com` dan `www.domainmu.com`, lalu Create. Sertifikat diperpanjang otomatis.

Buka `https://domainmu.com`. Halaman masuk harus tampil.

## 7. Backup

- **Admin Area → Backups:** cek bahwa backup database harian aktif.
- Disarankan juga mengatur **Remote Backup** (misalnya ke Google Drive atau penyimpanan S3), supaya salinan data tetap ada kalau VPS bermasalah.
- Skrip `deploy/backup-db.sh` dan konfigurasi `deploy/nginx-asesmen.conf` **tidak dipakai** di CloudPanel.

## 8. Memperbarui aplikasi

```bash
ssh asesmen@217.216.146.9
cd ~/htdocs/domainmu.com
git pull               # atau unggah ulang file yang berubah
npm ci
npm run build
pm2 reload asesmen
```

Mengubah `.env` saja cukup diikuti `pm2 reload asesmen`.

## Ringkasan perbedaan dengan panduan manual

| Bagian di PANDUAN-DEPLOY.md | Di CloudPanel |
| --- | --- |
| 1. Siapkan server (Nginx, MariaDB, ufw) | Dipasang installer CloudPanel |
| 2. Database lewat SQL | Tab Databases |
| 3. Build + PM2 | Sama, dijalankan sebagai site user |
| 4. Nginx + Certbot | Dibuat otomatis + tab SSL/TLS (ingat ubah X-Forwarded-For) |
| 5–6. Google & SMTP | Sama |
| 7. Backup | Admin Area → Backups |
