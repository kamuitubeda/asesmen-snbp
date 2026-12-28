// Daftar langkah formulir asesmen.
// Urutan sengaja meminta PTN & Prodi lebih dulu sebelum input nilai rapor,
// agar keterangan Mata Pelajaran Pendukung menyesuaikan Kepmendikdasmen Nomor 102/M/2025.
import { jumlahProdi, statusTka, type Jawaban } from "#shared/utils/opsi";

export interface Item {
  k: string; label: string; type: "text" | "num" | "choice"; opt?: string;
  ph?: string; min?: number; max?: number; optional?: boolean; small?: string; inline?: boolean;
  show?: (a: Jawaban) => boolean;
}
export interface Langkah {
  id: string; tag: string; title: string | ((a: Jawaban) => string); help?: string; prodi?: number; cls?: string;
  show?: (a: Jawaban) => boolean; items: Item[];
}

const pilihan = (k: string, label: string, opt: string, extra: Partial<Item> = {}): Item => ({ k, label, type: "choice", opt, ...extra });
const tkaAda = (a: Jawaban) => statusTka(a) !== "tidak";
const namaProdi = (a: Jawaban, i: number) => {
  const prodi = a["prodi" + i];
  const ptn = a["ptn" + i];
  if (prodi && ptn) return `${prodi} – ${ptn}`;
  return prodi || `prodi pilihan ${i + 1}`;
};
const tautan = (href: string, teks: string) => `<a href="${href}" target="_blank" rel="noopener">${teks}</a>`;

export function buatLangkah(links: { rankingSekolah: string; prediksiProdi: string }): Langkah[] {
  const L: Langkah[] = [
    { id: "identitas", tag: "Identitas", title: "Kenalan dulu, yuk", items: [
      { k: "namaDepan", label: "Nama depan", type: "text", ph: "Nama depan kamu" },
      { k: "namaBelakang", label: "Nama belakang", type: "text", ph: "Nama belakang kamu", optional: true }] },
    { id: "sekolah", tag: "Sekolah", title: "Asal sekolah",
      help: "Ketik nama sekolah atau NPSN. Jika sekolahmu ada di daftar Top 1000 (Top 1000 UTBK 2022 atau SIMT Kemendikdasmen), ranking akan terisi otomatis.",
      items: [{ k: "sekolah", label: "Nama sekolah", type: "text", ph: "Contoh: SMAN 1 Yogyakarta atau 20403162" }] },
    { id: "akreditasi", tag: "Sekolah", title: "Akreditasi sekolah kamu", items: [pilihan("akreditasi", "", "akreditasi")] },
    { id: "ranking", tag: "Sekolah", title: "Berapa ranking sekolahmu?",
      help: `Diisi otomatis dari pencarian sekolahmu. Referensi: ${tautan(links.rankingSekolah, "Top 1000 UTBK 2022")} &amp; ${tautan("https://simt.kemendikdasmen.go.id/prestasi-sekolah?jenjang_pendidikan=SMA", "SIMT Kemendikdasmen")}.`,
      items: [pilihan("ranking", "", "ranking")] },
    { id: "kurikulum", tag: "Sekolah", title: "Kurikulum apa yang dipakai sekolahmu?",
      help: "Dipakai untuk menampilkan <b>mata pelajaran pendukung</b> yang sesuai dengan <b>Kepmendikdasmen Nomor 102/M/2025</b>.",
      items: [pilihan("kurikulum", "", "kurikulum")] },
    { id: "jumlah", tag: "Prodi pilihan", title: "Berapa prodi yang mau kamu bandingkan?",
      help: "Pilih jurusan dulu sebelum mengisi nilai rapor, supaya mata pelajaran pendukung yang diminta langsung sesuai dengan prodinya.",
      items: [pilihan("jumlah", "", "jumlah")] }
  ];

  // Langkah pilih PTN & Prodi (di depan input nilai rapor)
  for (let i = 0; i < 3; i++) {
    const on = (a: Jawaban) => jumlahProdi(a) > i;
    const tag = `Prodi ${i + 1}`;
    L.push(
      { id: `p${i}a`, prodi: i, tag, show: on, title: `Prodi pilihan ke-${i + 1}`, cls: "two",
        help: `Pilih PTN dan prodi dari daftar — prediksi nilai rapor &amp; mapel pendukung akan terisi otomatis berdasarkan peminat, daya tampung, keketatan, dan klaster PTN (tetap bisa kamu sesuaikan manual, atau bandingkan dengan ${tautan(links.prediksiProdi, "tabel prediksi")}).`,
        items: [
          { k: `ptn${i}`, label: "PTN", type: "text", ph: "Contoh: Universitas Gadjah Mada" },
          { k: `prodi${i}`, label: "Prodi", type: "text", ph: "Contoh: Teknik Informatika" },
          { k: `predRapor${i}`, label: "Prediksi nilai rapor prodi", type: "num", ph: "87,69", min: 0, max: 100 },
          { k: `predMapel${i}`, label: "Prediksi nilai mapel pendukung", type: "num", ph: "89,96", min: 0, max: 100 }] }
    );
  }

  L.push(
    { id: "nilai", tag: "Nilai rapor", title: "Nilai rapor kamu",
      help: "Rata-rata semester 1–5. Boleh pakai koma, misalnya 89,56. Mapel pendukung di bawah disesuaikan otomatis dengan prodi &amp; kurikulum pilihanmu (Kepmendikdasmen 102/M/2025).", items: [
        { k: "rapor", label: "Rata-rata rapor (semua mapel)", type: "num", ph: "89,56", min: 0, max: 100 },
        { k: "mapel", label: "Rata-rata mapel pendukung prodi", type: "num", ph: "90,27", min: 0, max: 100 },
        { k: "kkm", label: "KKM sekolah", small: "Biasanya antara 70–85", type: "num", ph: "75", min: 40, max: 100 }] },
    { id: "tkaIkut", tag: "Tes Kemampuan Akademik", title: "Sudah ikut TKA dan punya hasilnya?",
      help: "Sejak SNBP 2026, siswa wajib ikut TKA. Nilainya dipakai sebagai pembanding (validator) nilai rapor.",
      items: [pilihan("tkaIkut", "", "tkaIkut")] },
    { id: "tkaNilai", tag: "Tes Kemampuan Akademik", title: "Masukkan nilai TKA kamu",
      help: "Skala <b>200–800</b> sesuai sertifikat hasil TKA Kemendikdasmen (Kurang: 200–400, Memadai: &gt;400–600, Baik: &gt;600–800, Istimewa: ≥725). Jika hasil belum keluar, isi perkiraan dari tryout terakhir.",
      show: tkaAda, cls: "two", items: [
        { k: "tkaIndo", label: "Bahasa Indonesia", type: "num", ph: "580", min: 200, max: 800 },
        { k: "tkaMtk", label: "Matematika", type: "num", ph: "520", min: 200, max: 800 },
        { k: "tkaIng", label: "Bahasa Inggris", type: "num", ph: "560", min: 200, max: 800 },
        { k: "tkaP1", label: "Mapel pilihan 1", type: "num", ph: "610", min: 200, max: 800 },
        { k: "tkaP2", label: "Mapel pilihan 2", type: "num", ph: "590", min: 200, max: 800 }] },
    { id: "eligible", tag: "Eligible", title: "Kamu eligible peringkat berapa di sekolah?", items: [pilihan("eligible", "", "eligible")] },
    { id: "medali1", tag: "Prestasi", title: "Medali atau sertifikat terbaikmu?", items: [pilihan("medali1", "", "medali1")] },
    { id: "medali2", tag: "Prestasi", title: "Medali atau sertifikat kedua?", show: a => a.medali1 !== "Tidak Punya", items: [pilihan("medali2", "", "medali2")] }
  );

  // Langkah kecocokan & alumni per prodi
  for (let i = 0; i < 3; i++) {
    const on = (a: Jawaban) => jumlahProdi(a) > i;
    const tag = `Prodi ${i + 1}`;
    L.push(
      { id: `p${i}b`, prodi: i, tag, show: on, title: a => `Seberapa cocok ${namaProdi(a, i)} denganmu?`, items: [
        pilihan(`tkaRelevan${i}`, "Mapel pilihan TKA kamu sesuai dengan prodi ini?", "relevan", { show: tkaAda }),
        pilihan(`linier${i}`, "Prodi ini linier dengan jurusan/peminatanmu di SMA?", "linier", { inline: true }),
        pilihan(`provinsi${i}`, "PTN-nya satu provinsi dengan domisilimu?", "provinsi", { inline: true })] },
      { id: `p${i}c`, prodi: i, tag, show: on, title: a => `Persaingan dan alumni di ${namaProdi(a, i)}`, items: [
        pilihan(`saingan${i}`, "Ada siswa eligible di atasmu yang daftar prodi ini?", "saingan", { show: a => a.eligible !== "1" }),
        pilihan(`alumniPtn${i}`, "Ada alumni sekolahmu di PTN ini?", "alumniPtn"),
        pilihan(`alumniProdi${i}`, "Ada alumni sekolahmu di prodi ini?", "alumniProdi", { show: a => !!a[`alumniPtn${i}`] && a[`alumniPtn${i}`] !== "Tidak ada" })] }
    );
  }
  return L;
}
