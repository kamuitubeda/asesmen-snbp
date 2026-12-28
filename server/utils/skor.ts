// Rumus skor peluang SNBP. Hanya berjalan di server, tidak pernah dikirim ke browser.
// Memanfaatkan data terpadu:
// - app/data/ptn.json: klaster PTN (Kemenristekdikti 2019), daya tampung, peminat, & keketatan historis
// - app/data/sekolah.json: Top 1000 UTBK (Zebracross) & Top 1000 Prestasi (SIMT Kemendikdasmen)
// - Skala resmi TKA Kemendikdasmen: 200–800 (IRT)
import { val, opsiSah, statusTka, type Jawaban, type HasilProdi, type BarisLog } from "#shared/utils/opsi";
import rawPtn from "../../app/data/ptn.json";
import rawSekolah from "../../app/data/sekolah.json";

type ProdiTuple = [string, number, number, number, number, number];
interface DataPtnServer { n: string; k: 1 | 2 | 3; l?: string; p: ProdiTuple[] }
interface DataSekolahServer { n: string; s: string; p: string; u: number | null; t: number | null }

export const SKOR_TKA = {
  // Skala resmi TKA Kemendikdasmen: 200–800 (berbasis IRT, bukan persentase benar)
  // Kurang: 200–400, Memadai: >400–600, Baik: >600–800 (Istimewa: ≥725)
  min: 200, max: 800, netral: 500, perPoin: 0.036, maxBonus: 8, maxPenalti: -5,
  // selisih (rata-rata rapor − TKA setara skala 0–100) → faktor pengali
  konsistensi: [{ maxGap: 20, f: 1.0 }, { maxGap: 30, f: 0.96 }, { maxGap: 40, f: 0.92 }, { maxGap: Infinity, f: 0.88 }],
  tidakIkut: 0.5
};

const KOEF_RANK: Record<string, [number, number]> = {
  "1-100": [0.8, 0.475], "101-500": [0.775, 0.45], "501-750": [0.75, 0.425], "751-1000": [0.725, 0.4], "Tidak Masuk 1000 Besar": [0.65, 0.3]
};

const r2 = (x: number) => Math.round(x * 100) / 100;
const norm = (s: unknown) => String(s ?? "").toLowerCase().replace(/[.,/()\-_]/g, " ").replace(/\s+/g, " ").trim();

function kategoriTka(skor: number): string {
  if (skor >= 725) return "Baik · Istimewa";
  if (skor > 600) return "Baik";
  if (skor > 400) return "Memadai";
  return "Kurang";
}

function normSekolah(s: unknown): string {
  return norm(s)
    .replace(/\bsma\s+negeri\b/g, "sman")
    .replace(/\bsma\s+n\b/g, "sman")
    .replace(/\bsmas\b/g, "sma")
    .replace(/\bman\s+insan\s+cendekia\b/g, "man ic");
}

// Indeks cepat di memori saat module dimuat
const PTN_MAP = new Map<string, DataPtnServer>();
for (const p of rawPtn as DataPtnServer[]) PTN_MAP.set(norm(p.n), p);

const SEKOLAH_GANDA = new Set<string>();
for (const s of rawSekolah as DataSekolahServer[]) {
  if (s.u !== null && s.t !== null) {
    SEKOLAH_GANDA.add(s.n);
    SEKOLAH_GANDA.add(normSekolah(s.s));
  }
}

function cariInfoProdi(namaPtn: string, namaProdi: string): { klaster: 1 | 2 | 3; dt: number; pm: number; pl: number } | null {
  const ptn = PTN_MAP.get(norm(namaPtn));
  if (!ptn) return null;
  const qProdi = norm(namaProdi);
  const hit = ptn.p.find(t => norm(t[0]) === qProdi);
  if (!hit) return { klaster: ptn.k, dt: 0, pm: 0, pl: 0 };
  return { klaster: ptn.k, dt: hit[3], pm: hit[4], pl: hit[5] };
}

/** Hitung peluang untuk prodi ke-i (0, 1, atau 2). */
export function hitung(a: Jawaban, i: number): HasilProdi {
  let P = 0;
  const log: BarisLog[] = [];
  const alerts: HasilProdi["alerts"] = [];
  const add = (label: string, d: number, sub?: string, o: Partial<BarisLog> = {}) => { log.push({ label, sub, d, eff: d, ...o }); P += d; };
  const mul = (label: string, f: number, sub?: string, o: Partial<BarisLog> = {}) => { if (f === 1) return; log.push({ label, sub, f, eff: P * (f - 1), ...o }); P *= f; };
  const q = (k: string) => a[k + i];

  add("Akreditasi sekolah", val("akreditasi", a.akreditasi), a.akreditasi);
  add("Ranking sekolah", val("ranking", a.ranking), a.ranking);

  // Bonus konsistensi reputasi bila sekolah masuk Top 1000 UTBK (Zebracross) SEKALIGUS SIMT Kemendikdasmen
  if (SEKOLAH_GANDA.has(normSekolah(a.sekolah))) {
    add("Reputasi ganda sekolah", 1.5, "masuk Top 1000 UTBK & SIMT", { isNew: true });
  }

  const [k1, k2] = KOEF_RANK[a.ranking] ?? KOEF_RANK["Tidak Masuk 1000 Besar"]!;
  add("Rapor di atas KKM", (a.rapor - a.kkm) * k1, `(${a.rapor} − ${a.kkm}) × ${k1}`);
  add("Mapel pendukung di atas KKM", (a.mapel - a.kkm) * k2, `(${a.mapel} − ${a.kkm}) × ${k2}`);

  const selisih = a.rapor - q("predRapor");
  let b = 0;
  if (selisih > 0) {
    if (selisih >= 3) b = selisih * 8 + 5; else if (selisih >= 2) b = selisih * 8.5; else if (selisih >= 1) b = selisih * 9; else b = selisih * 10;
    if (b > 30) b = 30 + selisih / 10;
  } else if (selisih < 0) b = Math.max(selisih * 2.5, -7.5);
  add("Rapor vs prediksi prodi", b, `selisih ${r2(selisih)}`, { own: true });

  const sm = a.mapel - q("predMapel");
  let bm = 0;
  if (sm >= 0) { bm = sm * 6; if (bm > 15) bm = 15 + sm / 10; }
  else bm = sm < -3 ? sm / 10 - 3 : sm;
  add("Mapel pendukung vs prediksi prodi", bm, `selisih ${r2(sm)}`, { own: true });

  let tkaAvg: number | null = null, tkaF = 1;
  if (statusTka(a) === "tidak") {
    mul("Belum/tidak ikut TKA", SKOR_TKA.tidakIkut, "TKA jadi syarat SNBP", { isNew: true });
    alerts.push({ cls: "", html: "<b>TKA wajib untuk SNBP.</b> Tanpa hasil TKA kamu berisiko tidak bisa mendaftar. Pastikan kamu terdaftar di TKA periode berikutnya." });
  } else {
    const t = SKOR_TKA;
    tkaAvg = (a.tkaIndo + a.tkaMtk + a.tkaIng + a.tkaP1 + a.tkaP2) / 5;
    // Konversi linear skala TKA 200–800 ke indeks setara 0–100 khusus untuk pembanding rapor
    const tkaSetara = (tkaAvg - t.min) / ((t.max - t.min) / 100);
    add(
      "Mutu nilai TKA",
      Math.max(t.maxPenalti, Math.min(t.maxBonus, (tkaAvg - t.netral) * t.perPoin)),
      `rata-rata ${r2(tkaAvg)} (${kategoriTka(tkaAvg)})`,
      { isNew: true }
    );
    const gap = a.rapor - tkaSetara;
    tkaF = t.konsistensi.find(c => gap <= c.maxGap)!.f;
    mul("Konsistensi rapor vs TKA", tkaF, `rapor ${r2(a.rapor)} vs TKA setara ${r2(tkaSetara)}`, { isNew: true });
    const rel = val("relevan", q("tkaRelevan"));
    if (rel === "ya") add("Mapel pilihan TKA relevan", 2, "keduanya sesuai prodi", { isNew: true, own: true });
    else if (rel === "sebagian") add("Mapel pilihan TKA relevan", 1, "satu sesuai prodi", { isNew: true, own: true });
    else mul("Mapel pilihan TKA tidak relevan", 0.95, "tidak sesuai prodi", { isNew: true, own: true });
  }

  add("Peringkat eligible", val("eligible", a.eligible), `peringkat ${a.eligible}`);
  if (a.eligible !== "1") mul("Saingan eligible di prodi sama", val("saingan", q("saingan")), q("saingan"), { own: true });
  add("Prestasi utama", val("medali1", a.medali1), a.medali1);
  if (a.medali1 !== "Tidak Punya") add("Prestasi kedua", val("medali2", a.medali2), a.medali2);
  add("Alumni di PTN tujuan", val("alumniPtn", q("alumniPtn")), q("alumniPtn"), { own: true });
  if (q("alumniPtn") !== "Tidak ada") add("Alumni di prodi tujuan", val("alumniProdi", q("alumniProdi")), q("alumniProdi"), { own: true });
  mul("PTN beda provinsi", val("provinsi", q("provinsi")), "domisili", { own: true });
  mul("Prodi tidak linier", val("linier", q("linier")), "dengan jurusan SMA", { own: true });

  // Faktor keketatan historis prodi & klaster PTN (dari ptn.json)
  const info = cariInfoProdi(q("ptn"), q("prodi"));
  if (info) {
    if (info.pl > 0) {
      const detail = `DT ${info.dt} / peminat ${info.pm} (${r2(info.pl)}%)`;
      if (info.pl < 3) mul("Prodi sangat ketat", 0.9, detail, { own: true });
      else if (info.pl < 8) mul("Prodi ketat", 0.95, detail, { own: true });
      else if (info.pl >= 35) add("Keketatan prodi longgar", 4, detail, { own: true });
      else if (info.pl >= 20) add("Keketatan prodi cukup longgar", 2, detail, { own: true });
    }
    if (info.klaster === 1 && selisih < 3) {
      mul("Persaingan PTN Klaster 1", 0.96, "rujukan Kemenristekdikti", { own: true });
    } else if (info.klaster === 3) {
      add("Persaingan PTN Klaster 3", 1.5, "persaingan nasional relatif lebih rendah", { own: true });
    }
  }

  if (P > 100) { P = 90 + Math.max(0, selisih); log.push({ label: "Penyesuaian skor > 100", sub: "90 + selisih rapor", d: null }); }
  P = Math.max(1, Math.min(99, P));
  return { i, P, log, alerts, tkaAvg, tkaF, selisih, sm };
}

/** Periksa jawaban sebelum dihitung. Mengembalikan pesan kesalahan, atau null kalau semua sah. */
export function validasiJawaban(a: Jawaban, n: number): string | null {
  if (!a || typeof a !== "object") return "Data jawaban kosong.";
  const angka = (k: string, min: number, max: number, nama: string) =>
    typeof a[k] === "number" && isFinite(a[k]) && a[k] >= min && a[k] <= max ? null : `${nama} harus angka ${min}–${max}.`;
  const pilih = (k: string, opt: string, nama: string) => (opsiSah(opt, a[k]) ? null : `Jawaban "${nama}" belum dipilih.`);
  const teks = (k: string, nama: string) => (typeof a[k] === "string" && a[k].trim() && a[k].length <= 120 ? null : `${nama} belum diisi.`);
  const cek: (string | null)[] = [
    teks("namaDepan", "Nama depan"),
    pilih("akreditasi", "akreditasi", "Akreditasi"), pilih("ranking", "ranking", "Ranking sekolah"),
    angka("rapor", 0, 100, "Rata-rata rapor"), angka("mapel", 0, 100, "Rata-rata mapel pendukung"), angka("kkm", 40, 100, "KKM"),
    pilih("tkaIkut", "tkaIkut", "Ikut TKA"), pilih("eligible", "eligible", "Peringkat eligible"),
    pilih("medali1", "medali1", "Prestasi utama"), pilih("jumlah", "jumlah", "Jumlah prodi")
  ];
  const adaTka = statusTka(a) !== "tidak";
  if (adaTka) cek.push(
    angka("tkaIndo", 200, 800, "TKA Bahasa Indonesia"), angka("tkaMtk", 200, 800, "TKA Matematika"), angka("tkaIng", 200, 800, "TKA Bahasa Inggris"),
    angka("tkaP1", 200, 800, "TKA mapel pilihan 1"), angka("tkaP2", 200, 800, "TKA mapel pilihan 2"));
  if (a.medali1 !== "Tidak Punya") cek.push(pilih("medali2", "medali2", "Prestasi kedua"));
  for (let i = 0; i < n; i++) {
    const p = `Prodi ${i + 1}: `;
    cek.push(teks("ptn" + i, p + "PTN"), teks("prodi" + i, p + "nama prodi"),
      angka("predRapor" + i, 0, 100, p + "prediksi rapor"), angka("predMapel" + i, 0, 100, p + "prediksi mapel"),
      pilih("linier" + i, "linier", p + "linier"), pilih("provinsi" + i, "provinsi", p + "provinsi"),
      pilih("alumniPtn" + i, "alumniPtn", p + "alumni PTN"));
    if (adaTka) cek.push(pilih("tkaRelevan" + i, "relevan", p + "relevansi TKA"));
    if (a.eligible !== "1") cek.push(pilih("saingan" + i, "saingan", p + "saingan eligible"));
    if (a["alumniPtn" + i] !== "Tidak ada") cek.push(pilih("alumniProdi" + i, "alumniProdi", p + "alumni prodi"));
  }
  const err = cek.find(x => x);
  if (err) return err;
  if (a.kkm >= Math.min(a.rapor, a.mapel)) return "KKM seharusnya lebih kecil dari rata-rata nilai.";
  return null;
}
