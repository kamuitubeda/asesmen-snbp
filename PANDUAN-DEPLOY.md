# Panduan Deploy ke VPS (Ubuntu 24.04)

Target: VPS 1 vCPU, 3 GB RAM, 20 GB NVMe, IP `217.216.146.9`. Hasil akhirnya:

```
Pengunjung ──HTTPS──▶ Nginx (port 443) ──▶ Nuxt/Node (127.0.0.1:3000, dijalankan PM2) ──▶ MariaDB (localhost)
```

Semua komponen gratis. Ganti `DOMAINKAMU.COM` dengan domainmu di setiap langkah.

## 0. Arahkan domain ke VPS

Di panel DNS penyedia domain, buat dua record:

| Tipe | Nama | Nilai |
| --- | --- | --- |
| A | `@` | `217.216.146.9` |
| A | `www` | `217.216.146.9` |

Tunggu beberapa menit sampai `ping DOMAINKAMU.COM` menunjukkan IP itu.

## 1. Siapkan server

Masuk ke VPS lewat SSH, lalu:

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y nginx mariadb-server git unzip unattended-upgrades
# Firewall: hanya SSH dan web yang dibuka
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
# Swap 2 GB supaya proses build tidak kehabisan memori
sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

Pasang Node.js 22 dan PM2:

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
node --version   # harus v22.13 atau lebih baru
```

Buat pengguna khusus aplikasi (jangan jalankan aplikasi sebagai root):

```bash
sudo adduser --disabled-password --gecos "" asesmen
```

## 2. Siapkan database

```bash
sudo mariadb-secure-installation   # jawab Y untuk semua pertanyaan keamanan
sudo mariadb
```

Di dalam konsol MariaDB (ganti password-nya dengan yang panjang dan acak):

```sql
CREATE DATABASE asesmen_snbp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'asesmen'@'localhost' IDENTIFIED BY 'GANTI_PASSWORD_PANJANG';
GRANT ALL PRIVILEGES ON asesmen_snbp.* TO 'asesmen'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

Tabel dibuat otomatis oleh aplikasi saat pertama berjalan.

## 3. Unggah dan build aplikasi

Cara paling rapi: simpan proyek di repositori GitHub privat, lalu di VPS:

```bash
sudo -iu asesmen
git clone https://github.com/NAMAKAMU/asesmen-snbp.git app
cd app
```

Tanpa GitHub: di komputermu, kompres folder proyek **tanpa** `node_modules`, `.nuxt`, `.output`, dan `.env`, unggah dengan `scp asesmen.zip asesmen@217.216.146.9:~`, lalu `unzip asesmen.zip -d app` di VPS.

Lalu buat file `.env`:

```bash
cp .env.example .env
nano .env
```

Isi minimal:

- `NUXT_DB_PASSWORD`: password database dari langkah 2.
- `NUXT_RAHASIA`: hasil perintah `openssl rand -hex 32`.
- `NUXT_ADMIN_EMAILS`: email Google-mu, untuk membuka `/admin`.
- `NUXT_GOOGLE_CLIENT_ID` dan `NUXT_PUBLIC_GOOGLE_CLIENT_ID`: dari langkah 5 (keduanya diisi nilai yang sama).
- Pengaturan SMTP dari langkah 6.
- Harga paket dan link Lynk.id/Trakteer.

Biarkan `NUXT_COOKIE_SECURE` dan `NUXT_OTP_KE_KONSOL` tidak diisi di server.

Build dan jalankan:

```bash
chmod 600 .env
npm ci
npm run build
pm2 start deploy/ecosystem.config.cjs
pm2 save
exit
```

Supaya PM2 menyala lagi setelah VPS restart (jalankan sebagai pengguna dengan sudo):

```bash
sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u asesmen --hp /home/asesmen
```

Cek: `curl http://127.0.0.1:3000/api/auth/saya` harus menjawab `{"masuk":false}`.

## 4. Nginx dan HTTPS

```bash
sudo cp /home/asesmen/app/deploy/nginx-asesmen.conf /etc/nginx/sites-available/asesmen
sudo sed -i 's/DOMAINKAMU.COM/domainmu.com/g' /etc/nginx/sites-available/asesmen
sudo ln -s /etc/nginx/sites-available/asesmen /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
# Sertifikat HTTPS gratis dari Let's Encrypt, diperpanjang otomatis
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d domainmu.com -d www.domainmu.com --redirect
```

Buka `https://domainmu.com`. Halaman masuk harus tampil.

## 5. Aktifkan "Masuk dengan Google"

1. Buka Google Cloud Console, buat proyek baru (misalnya "Asesmen SNBP").
2. **APIs & Services → OAuth consent screen**: pilih *External*, isi nama aplikasi, email dukungan, dan domain. Lalu **Publish app** supaya semua akun Google bisa masuk.
3. **APIs & Services → Credentials → Create credentials → OAuth client ID**:
   - Application type: *Web application*
   - Authorized JavaScript origins: `https://domainmu.com` (dan `https://www.domainmu.com` kalau dipakai)
4. Salin **Client ID** ke `NUXT_GOOGLE_CLIENT_ID` dan `NUXT_PUBLIC_GOOGLE_CLIENT_ID` di `.env`.
5. Muat ulang aplikasi: `pm2 reload asesmen`. Tidak perlu build ulang.

Hanya ID token yang dikirim ke server, lalu diverifikasi ke Google. Aplikasi tidak pernah melihat password Google siswa.

## 6. Email OTP (cadangan untuk siswa tanpa akun Google)

Pilihan gratis:

- **Gmail dengan App Password.** Aktifkan verifikasi 2 langkah di akun Gmail pengirim, lalu buat *App Password* di pengaturan keamanan akun Google. Isi `NUXT_SMTP_HOST=smtp.gmail.com`, `NUXT_SMTP_PORT=587`, user = alamat Gmail, pass = app password 16 huruf. Gmail membatasi jumlah email per hari, jadi cek batas terbarunya di bantuan Google.
- **Layanan SMTP dengan paket gratis** (misalnya Brevo atau Resend). Biasanya pengirimannya lebih stabil dan bisa memakai alamat dari domainmu sendiri. Batas hariannya ikuti ketentuan layanannya.

Kalau SMTP kosong, tombol "Kirim kode" menampilkan pesan agar siswa masuk dengan Google.

Setiap kali mengubah `.env`, cukup jalankan `pm2 reload asesmen`. Build ulang hanya perlu kalau kodenya berubah.

## 7. Backup database

```bash
# Simpan kredensial untuk mysqldump (hanya bisa dibaca root)
sudo bash -c 'printf "[client]\nuser=asesmen\npassword=GANTI_PASSWORD_PANJANG\n" > /root/.my.cnf && chmod 600 /root/.my.cnf'
sudo cp /home/asesmen/app/deploy/backup-db.sh /usr/local/bin/backup-asesmen && sudo chmod 700 /usr/local/bin/backup-asesmen
sudo /usr/local/bin/backup-asesmen          # coba sekali
echo '0 2 * * * root /usr/local/bin/backup-asesmen >> /var/log/backup-asesmen.log 2>&1' | sudo tee /etc/cron.d/backup-asesmen
```

Backup tersimpan di `/var/backups/asesmen` selama 14 hari. Sesekali unduh salinannya ke luar VPS, misalnya dengan `scp` ke komputermu, supaya data aman kalau VPS bermasalah.

## 8. Memperbarui aplikasi

```bash
sudo -iu asesmen
cd app
git pull            # atau unggah ulang file yang berubah
npm ci
npm run build
pm2 reload asesmen
```

## 9. Pemakaian sehari-hari

- **Admin:** buka `https://domainmu.com/admin` setelah masuk dengan email admin. Di sana kamu bisa:
  - mengaktifkan, memperpanjang, atau mencabut langganan per email
  - mereset trial
  - membuat kode akses
  - melihat riwayat perhitungan dan prodi paling sering dicek
- **Setelah ada pembelian di Lynk.id/Trakteer:** aktifkan email pembeli di halaman admin. Atau buat kode akses lalu kirim ke pembeli.
- **Log aplikasi:** `sudo -iu asesmen pm2 logs asesmen`.
- **Cek pemakaian memori:** `free -h`, `pm2 monit`.

## Kapasitas

Dengan 1 vCPU dan 3 GB RAM:

- **Pemakaian memori:** aplikasi sekitar 100–150 MB, MariaDB sekitar 200–400 MB.
- **Kecepatan:** perhitungan skor butuh kurang dari 5 ms. Ratusan siswa yang mengisi bersamaan masih aman.
- **Kalau mulai lambat di puncak musim SNBP:** cek `pm2 monit` dan `top`. Langkah pertama yang biasanya cukup adalah menaikkan VPS ke 2 vCPU.

## Keamanan yang sudah disiapkan

- Aplikasi hanya mendengarkan di `127.0.0.1`, jadi dari luar hanya bisa diakses lewat Nginx dengan HTTPS.
- Cookie sesi `httpOnly` + `secure` + `SameSite=Lax`. Token sesi dan kode OTP disimpan dalam bentuk hash.
- Batas percobaan per IP untuk OTP, login, dan kode akses. OTP hangus setelah 5 kali salah.
- Firewall hanya membuka SSH, HTTP, dan HTTPS. Pembaruan keamanan Ubuntu dipasang otomatis (`unattended-upgrades`).

Saran tambahan: masuk SSH memakai kunci (SSH key), lalu matikan login dengan password (`PasswordAuthentication no` di `/etc/ssh/sshd_config`).
