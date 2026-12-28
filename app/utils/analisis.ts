// Teks analisis hasil. Hanya menyusun kalimat dari angka yang dikirim server, tanpa rumus skor.
import { val, statusTka, type Jawaban, type HasilProdi } from "#shared/utils/opsi";
import { fmt } from "./api";

export interface Catatan { t: "" | "good" | "warn" | "bad"; f: string; x: string }

export const TIERS = [
  { min: 80, name: "Sangat besar", color: "var(--good)", head: (n: string) => `Peluangmu sangat besar, ${n}.`,
    body: ["Dengan nilai, prestasi, dan jaringan alumni seperti ini, peluangmu lolos di prodi ini sangat besar."],
    reflect: ["Apakah kamu memilih prodi ini karena minat, atau karena nama kampusnya?", "Sudahkah kamu membayangkan empat tahun belajar di prodi ini, termasuk mata kuliahnya?"] },
  { min: 60, name: "Cukup besar", color: "var(--good)", head: (n: string) => `Peluangmu cukup besar, ${n}.`,
    body: ["Peluang di atas 60% sudah cukup besar, jauh di atas batas aman 50%."],
    reflect: ["Apakah kamu memilih prodi ini karena minat, atau karena nama kampusnya?", "Sudahkah kamu membayangkan empat tahun belajar di prodi ini, termasuk mata kuliahnya?"] },
  { min: 50, name: "Aman, tapi tipis", color: "var(--warn)", head: (n: string) => `Jangan senang dulu, ${n}.`,
    body: ["Secara peluang sudah aman karena di atas 50%, tapi masih di bawah 60% jadi masih mungkin tidak lolos.",
      "Kalau sudah yakin, silakan maju, tapi pastikan pilihan lainnya punya keketatan yang agak jauh di bawahnya."],
    reflect: ["Kalau tidak lolos SNBP, apa rencanamu di SNBT?", "Adakah prodi serumpun yang sama-sama kamu minati tapi keketatannya lebih rendah?"] },
  { min: 25, name: "Belum cukup", color: "var(--warn)", head: (n: string) => `Peluangmu belum cukup besar, ${n}.`,
    body: ["Pertimbangkan PTN atau prodi lain, terutama yang keketatannya lebih rendah atau banyak alumni sekolahmu di sana, supaya peluangmu naik di atas 50%."],
    reflect: ["Faktor mana di bawah ini yang paling menahanmu, dan apakah faktor itu masih bisa kamu ubah?", "Apa yang membuatmu memilih prodi ini? Bisakah alasan itu juga terpenuhi di prodi atau kampus lain?"] },
  { min: -1, name: "Sangat kecil", color: "var(--bad)", head: (n: string) => `Peluangmu sangat kecil, ${n}.`,
    body: ["Sebaiknya pilih PTN atau prodi lain, terutama yang satu provinsi dan ada alumni sekolahmu di sana."],
    reflect: ["Faktor mana di bawah ini yang paling menahanmu, dan apakah faktor itu masih bisa kamu ubah?", "Apa yang membuatmu memilih prodi ini? Bisakah alasan itu juga terpenuhi di prodi atau kampus lain?"] }
];
export const tierOf = (P: number) => TIERS.findIndex(t => P > t.min);

export function profil(a: Jawaban, res: HasilProdi): Catatan[] {
  const n: Catatan[] = [];
  const atasKkm = a.rapor - a.kkm;
  n.push(atasKkm >= 12
    ? { t: "good", f: "Nilai rapor", x: `Rata-rata rapormu ${fmt(atasKkm)} poin di atas KKM. Dasar akademikmu kuat.` }
    : { t: "warn", f: "Nilai rapor", x: `Rata-rata rapormu hanya ${fmt(atasKkm)} poin di atas KKM, jadi poin dari nilai rapor tidak terlalu besar.` });
  if (["1-100", "101-500"].includes(a.ranking)) n.push({ t: "good", f: "Sekolah", x: `Sekolahmu masuk ranking ${a.ranking} nasional dan berakreditasi ${a.akreditasi}. Ini menambah kepercayaan PTN pada nilai rapormu.` });
  else if (a.ranking === "Tidak Masuk 1000 Besar") n.push({ t: "warn", f: "Sekolah", x: "Sekolahmu belum masuk 1000 besar. Faktor ini tidak bisa diubah, jadi kompensasinya ada di nilai, TKA, dan pilihan prodi." });
  else n.push({ t: "", f: "Sekolah", x: `Sekolahmu masuk ranking ${a.ranking} nasional, cukup membantu tapi bukan pendorong utama.` });
  const tka = statusTka(a);
  if (tka === "tidak") n.push({ t: "bad", f: "TKA", x: "Kamu belum punya hasil TKA, padahal TKA wajib untuk SNBP. Ini hal pertama yang harus kamu bereskan." });
  else {
    const avg = res.tkaAvg!;
    const kat = avg >= 725 ? "Baik (Istimewa)" : avg > 600 ? "Baik" : avg > 400 ? "Memadai" : "Kurang";
    if (res.tkaF < 1) n.push({ t: "warn", f: "TKA", x: `Rata-rata TKA-mu ${fmt(avg)} (${kat}, skala 200–800), relatif di bawah capaian rapormu. PTN bisa meninjau ulang konsistensi nilai rapor.` });
    else n.push({ t: "good", f: "TKA", x: `Rata-rata TKA-mu ${fmt(avg)} (${kat}, skala 200–800) dan sejalan dengan rapor, jadi nilai rapormu terlihat konsisten.` });
  }
  if (tka === "pending") n.push({ t: "warn", f: "TKA", x: "Nilai TKA yang kamu isi masih perkiraan. Ulangi asesmen setelah hasil resmi keluar." });
  if (a.medali1 === "Tidak Punya") n.push({ t: "warn", f: "Prestasi", x: "Belum ada sertifikat, jadi peluangmu bergantung penuh pada nilai." });
  else if (String(a.medali1).startsWith("Juara")) n.push({ t: "good", f: "Prestasi", x: `${a.medali1} jadi nilai tambah besar. Pastikan sertifikatnya diunggah di portofolio.` });
  else n.push({ t: "", f: "Prestasi", x: `${a.medali1} memberi nilai tambah, meski tidak sebesar sertifikat juara.` });
  if (a.eligible === "1") n.push({ t: "good", f: "Peringkat eligible", x: "Kamu peringkat 1 eligible, jadi tidak ada teman sekolah di atasmu yang bisa menyaingi pilihanmu." });
  else if (a.eligible === "Lebih dari 10") n.push({ t: "warn", f: "Peringkat eligible", x: "Peringkat eligible-mu di atas 10. Pilihan prodimu sebaiknya tidak sama dengan teman yang peringkatnya lebih tinggi." });
  return n;
}

export function analisisProdi(a: Jawaban, res: HasilProdi): { notes: Catatan[]; ubah: string[] } {
  const i = res.i, q = (k: string) => a[k + i], n: Catatan[] = [], ubah: string[] = [];
  const s = res.selisih, sm = res.sm, tka = statusTka(a);
  if (s >= 2) n.push({ t: "good", f: "Rapor vs prediksi", x: `Rapormu ${fmt(s)} poin di atas prediksi prodi ini. Ini kekuatan utamamu.` });
  else if (s >= 0) n.push({ t: "warn", f: "Rapor vs prediksi", x: `Rapormu hanya ${fmt(s)} poin di atas prediksi. Aman, tapi tipis kalau pesaingmu punya nilai serupa.` });
  else {
    n.push({ t: "bad", f: "Rapor vs prediksi", x: `Rapormu ${fmt(-s)} poin di bawah prediksi prodi ini. Ini faktor terberat, dan rapor sudah tidak bisa diubah.` });
    ubah.push(`Cari prodi serumpun dengan prediksi nilai rapor di bawah ${fmt(a.rapor)}.`);
  }
  if (sm < 0) n.push({ t: "warn", f: "Mapel pendukung", x: `Mapel pendukungmu ${fmt(-sm)} poin di bawah prediksi prodi ini.` });
  else n.push({ t: "good", f: "Mapel pendukung", x: `Mapel pendukungmu ${fmt(sm)} poin di atas prediksi prodi ini.` });
  if (tka !== "tidak") {
    const rel = val("relevan", q("tkaRelevan"));
    if (rel === "tidak") {
      n.push({ t: "bad", f: "Kecocokan TKA", x: "Mapel pilihan TKA-mu tidak sesuai prodi ini, jadi nilai TKA kurang mendukung pilihan ini." });
      ubah.push("Kalau masih ada kesempatan TKA berikutnya, pilih mapel yang sesuai rumpun prodi ini.");
    } else if (rel === "sebagian") n.push({ t: "warn", f: "Kecocokan TKA", x: "Hanya satu mapel pilihan TKA yang sesuai prodi ini." });
    else n.push({ t: "good", f: "Kecocokan TKA", x: "Kedua mapel pilihan TKA-mu sesuai prodi ini." });
  }
  if (q("alumniPtn") === "Tidak ada") {
    n.push({ t: "bad", f: "Jaringan alumni", x: "Sekolahmu belum punya jejak di PTN ini. Ini salah satu risiko terbesar di SNBP." });
    ubah.push("Bandingkan dengan PTN tempat kakak kelasmu rutin diterima.");
  } else if (q("alumniProdi") === "Ada (hampir setiap angkatan)") n.push({ t: "good", f: "Jaringan alumni", x: "Kakak kelasmu hampir setiap angkatan diterima di prodi ini. Ini sinyal yang baik." });
  else if (q("alumniProdi") === "Tidak ada") n.push({ t: "warn", f: "Jaringan alumni", x: "Ada alumni sekolahmu di PTN ini, tapi belum ada di prodi ini." });
  else n.push({ t: "", f: "Jaringan alumni", x: `Alumni sekolahmu di PTN ini: ${String(q("alumniPtn")).toLowerCase()}.` });
  const sg = q("saingan");
  if (a.eligible !== "1" && sg && sg !== "Tidak ada") {
    n.push({ t: sg.includes("lebih") ? "bad" : "warn", f: "Persaingan sekolah", x: `${sg} di atasmu juga mendaftar prodi ini, dan biasanya mereka diprioritaskan.` });
    ubah.push("Diskusikan dengan guru BK supaya pilihanmu tidak menumpuk dengan teman yang peringkatnya lebih tinggi.");
  }
  if (q("provinsi") === "Tidak") n.push({ t: "warn", f: "Lokasi", x: "PTN ini di luar provinsimu, jadi peluangnya sedikit berkurang." });
  if (q("linier") === "Tidak") {
    n.push({ t: "warn", f: "Linieritas", x: "Prodi ini tidak linier dengan jurusanmu di SMA." });
    ubah.push("Pastikan prodi ini menerima lulusan dari jurusan/peminatanmu.");
  }
  const logKetat = res.log.find(l => l.label === "Prodi sangat ketat" || l.label === "Prodi ketat");
  const logLonggar = res.log.find(l => l.label === "Keketatan prodi longgar" || l.label === "Keketatan prodi cukup longgar");
  if (logKetat) n.push({ t: "warn", f: "Keketatan historis", x: `Berdasarkan data SNBP (${logKetat.sub}), persaingan prodi ini tergolong ketat.` });
  else if (logLonggar) n.push({ t: "good", f: "Keketatan historis", x: `Berdasarkan data SNBP (${logLonggar.sub}), rasio daya tampung terhadap peminat cukup longgar.` });
  if (tka === "tidak") ubah.unshift("Daftar TKA periode berikutnya. Tanpa TKA, semua pilihan berisiko.");
  if (tka === "pending") ubah.push("Hitung ulang setelah nilai TKA resmi keluar.");
  if (a.medali1 !== "Tidak Punya") ubah.push("Unggah semua sertifikat ke portofolio SNBP.");
  if (res.P > 60 && !ubah.length) ubah.push("Faktor utamamu sudah kuat. Fokus pada kelengkapan berkas dan pastikan pilihan lainnya juga realistis.");
  else if (!ubah.length) ubah.push("Sebagian besar faktor sudah tidak bisa diubah. Yang masih bisa diatur adalah pilihan prodi dan PTN-nya.");
  return { notes: n, ubah };
}

export function penggerak(res: HasilProdi) {
  const own = res.log.filter(l => l.own && typeof l.eff === "number");
  const up = own.filter(l => l.eff! >= 1.5).sort((x, y) => y.eff! - x.eff!)[0];
  const down = own.filter(l => l.eff! < -0.01).sort((x, y) => x.eff! - y.eff!)[0];
  return { up, down };
}
