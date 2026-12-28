// Helper pencarian sekolah & pemetaan ranking otomatis
// Sumber: Zebracross Top 1000 UTBK (LTMPT) & SIMT Kemendikdasmen Top 1000 Prestasi SMA
import dataRaw from "~/data/sekolah.json";

export interface DataSekolah {
  n: string; // NPSN
  s: string; // Nama sekolah
  p: string; // Provinsi (kosong jika hanya dari SIMT)
  u: number | null; // Peringkat UTBK (Zebracross) 1–1000
  t: number | null; // Peringkat Prestasi (SIMT Kemendikdasmen) 1–1000
}

export const DAFTAR_SEKOLAH = dataRaw as DataSekolah[];

export const LABEL_TIDAK_TOP_1000 = "Tidak Masuk 1000 Besar";

/** Normalisasi nama sekolah agar "SMA Negeri 1", "SMAN 1", "SMA N 1" mudah cocok. */
export function normalisasiSekolah(s: string): string {
  return String(s || "")
    .toLowerCase()
    .replace(/[.,/()\-_]/g, " ")
    .replace(/\bsma\s+negeri\b/g, "sman")
    .replace(/\bsma\s+n\b/g, "sman")
    .replace(/\bsmk\s+negeri\b/g, "smkn")
    .replace(/\bsmk\s+n\b/g, "smkn")
    .replace(/\bsmas\b/g, "sma")
    .replace(/\bsma\s+swasta\b/g, "sma")
    .replace(/\bman\s+insan\s+cendekia\b/g, "man ic")
    .replace(/\bkatolik\b/g, "k")
    .replace(/\bsanto\b/g, "st")
    .replace(/\bsanta\b/g, "st")
    .replace(/\s+/g, " ")
    .trim();
}

/** Peringkat terbaik (angka terkecil) dari UTBK & SIMT. */
export function peringkatTerbaik(item: DataSekolah): number {
  return Math.min(item.u ?? 9999, item.t ?? 9999);
}

/** Ubah peringkat 1–1000 menjadi label opsi ranking pada asesmen. */
export function kategoriRanking(peringkat: number | null): string {
  if (!peringkat || peringkat > 1000) return LABEL_TIDAK_TOP_1000;
  if (peringkat <= 100) return "1-100";
  if (peringkat <= 500) return "101-500";
  if (peringkat <= 750) return "501-750";
  return "751-1000";
}

/** Label ringkas peringkat untuk ditampilkan di dropdown & info deteksi. */
export function labelSumber(item: DataSekolah): string {
  const parts: string[] = [];
  if (item.u !== null) parts.push(`UTBK #${item.u}`);
  if (item.t !== null) parts.push(`SIMT #${item.t}`);
  return parts.join(" · ");
}

/** Cari sekolah berdasarkan nama atau NPSN. */
export function cariSekolah(query: string, limit = 8): DataSekolah[] {
  const qRaw = String(query || "").trim();
  if (qRaw.length < 2) return [];
  const q = normalisasiSekolah(qRaw);
  const tokens = q.split(" ").filter(Boolean);
  if (!tokens.length) return [];

  const hasil: { item: DataSekolah; skor: number }[] = [];
  for (const item of DAFTAR_SEKOLAH) {
    const namaNorm = normalisasiSekolah(item.s);
    const provNorm = normalisasiSekolah(item.p);
    let skor = 0;

    if (item.n === qRaw) skor = 1000;
    else if (item.n.startsWith(qRaw)) skor = 700;
    else if (namaNorm === q) skor = 900;
    else if (namaNorm.startsWith(q)) skor = 500;
    else if (namaNorm.includes(q)) skor = 350;
    else if (tokens.every(tok => namaNorm.includes(tok) || provNorm.includes(tok))) {
      skor = 200;
    }

    if (skor > 0) {
      // Tie-break dengan peringkat terbaik agar sekolah populer muncul lebih atas
      skor -= peringkatTerbaik(item) / 10000;
      hasil.push({ item, skor });
    }
  }

  return hasil
    .sort((a, b) => b.skor - a.skor)
    .slice(0, limit)
    .map(x => x.item);
}

/** Cari kecocokan persis (setelah normalisasi) dari teks yang diketik user. */
export function cocokPersisSekolah(query: string): DataSekolah | null {
  const qRaw = String(query || "").trim();
  if (!qRaw) return null;
  const q = normalisasiSekolah(qRaw);
  return (
    DAFTAR_SEKOLAH.find(item => item.n === qRaw || normalisasiSekolah(item.s) === q) ?? null
  );
}
