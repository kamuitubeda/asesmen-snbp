#!/usr/bin/env bash
# Backup harian database. Menyimpan 14 hari terakhir di /var/backups/asesmen.
# Kredensial dibaca dari /root/.my.cnf (lihat PANDUAN-DEPLOY.md), bukan ditulis di sini.
set -euo pipefail
TUJUAN=/var/backups/asesmen
mkdir -p "$TUJUAN"
chmod 700 "$TUJUAN"
FILE="$TUJUAN/asesmen_snbp-$(date +%F-%H%M).sql.gz"
mysqldump --single-transaction --quick asesmen_snbp | gzip > "$FILE"
chmod 600 "$FILE"
find "$TUJUAN" -name 'asesmen_snbp-*.sql.gz' -mtime +14 -delete
echo "Backup selesai: $FILE"
