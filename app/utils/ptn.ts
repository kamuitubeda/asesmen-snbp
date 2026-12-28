// Helper pencarian PTN & Prodi SNBP dari app/data/ptn.json (5.142 prodi, 146 PTN).
// Format kompak tiap prodi: [namaProdi, predRapor, predMapel, dayaTampung, peminat, keketatanPersen]
import rawPtn from "~/data/ptn.json";

export type ProdiTuple = [string, number, number, number, number, number];

export interface DataPtn {
  n: string; // Nama universitas / politeknik
  k: 1 | 2 | 3; // Klaster PTN (1 = Klaster 1 Kemenristekdikti)
  l?: string; // URL logo kampus (opsional)
  p: ProdiTuple[]; // Daftar prodi + prediksi nilai rapor
}

export interface ProdiDetail {
  nama: string;
  predRapor: number;
  predMapel: number;
  dayaTampung: number;
  peminat: number;
  peluang: number; // dt / pm * 100 (%)
}

export const DAFTAR_PTN = rawPtn as DataPtn[];

export function toProdiDetail(t: ProdiTuple): ProdiDetail {
  return {
    nama: t[0],
    predRapor: t[1],
    predMapel: t[2],
    dayaTampung: t[3],
    peminat: t[4],
    peluang: t[5]
  };
}

// Singkatan populer agar pencarian seperti "UGM", "UI", "ITB", "IPB" langsung menemukan kampus.
const ALIAS_PTN: Record<string, string> = {
  ui: "universitas indonesia",
  ugm: "universitas gadjah mada",
  itb: "institut teknologi bandung",
  ipb: "institut pertanian bogor",
  its: "institut teknologi sepuluh nopember",
  unair: "universitas airlangga",
  undip: "universitas diponegoro",
  unpad: "universitas padjadjaran",
  ub: "universitas brawijaya",
  uns: "universitas sebelas maret",
  unhas: "universitas hasanuddin",
  uny: "universitas negeri yogyakarta",
  upi: "universitas pendidikan indonesia",
  unesa: "universitas negeri surabaya",
  unnes: "universitas negeri semarang",
  um: "universitas negeri malang",
  unj: "universitas negeri jakarta",
  unm: "universitas negeri makassar",
  unp: "universitas negeri padang",
  unimed: "universitas negeri medan",
  usu: "universitas sumatera utara",
  unand: "universitas andalas",
  unsri: "universitas sriwijaya",
  unila: "universitas lampung",
  usk: "universitas syiah kuala",
  unsyiah: "universitas syiah kuala",
  unri: "universitas riau",
  unja: "universitas jambi",
  unib: "universitas bengkulu",
  ubb: "universitas bangka belitung",
  untirta: "universitas sultan ageng tirtayasa",
  unsoed: "universitas jenderal soedirman",
  unej: "universitas jember",
  unud: "universitas udayana",
  unram: "universitas mataram",
  undana: "universitas nusa cendana",
  untan: "universitas tanjungpura",
  unmul: "universitas mulawarman",
  ulm: "universitas lambung mangkurat",
  unlam: "universitas lambung mangkurat",
  upr: "universitas palangka raya",
  unsrat: "universitas sam ratulangi",
  untad: "universitas tadulako",
  unhalu: "universitas halu oleo",
  uho: "universitas halu oleo",
  ung: "universitas negeri gorontalo",
  unpatti: "universitas pattimura",
  unkhair: "universitas khairun",
  uncen: "universitas cenderawasih",
  itera: "institut teknologi sumatera",
  itk: "institut teknologi kalimantan",
  isi: "institut seni indonesia",
  uin: "universitas islam negeri",
  upn: "universitas pembangunan nasional",
  "upn veteran": "universitas pembangunan nasional veteran",
  upnvj: "universitas pembangunan nasional veteran jakarta",
  upnvy: "universitas pembangunan nasional veteran yogyakarta",
  upnvjt: "universitas pembangunan nasional veteran jawa timur",
  pnj: "politeknik negeri jakarta",
  polban: "politeknik negeri bandung",
  polinema: "politeknik negeri malang",
  pens: "politeknik elektronika negeri surabaya",
  ppns: "politeknik perkapalan negeri surabaya",
  polines: "politeknik negeri semarang",
  polmed: "politeknik negeri medan",
  polsri: "politeknik negeri sriwijaya",
  polibatam: "politeknik negeri batam",
  polije: "politeknik negeri jember",
  pnp: "politeknik negeri padang",
  pnb: "politeknik negeri bali"
};

function norm(s: string): string {
  return String(s || "").toLowerCase().replace(/[.,/()\-_]/g, " ").replace(/\s+/g, " ").trim();
}

export function cariPtn(query: string, limit = 12): DataPtn[] {
  const qRaw = norm(query);
  if (!qRaw) return DAFTAR_PTN.slice(0, limit);
  const qAlias = ALIAS_PTN[qRaw] ?? "";
  const tokens = qRaw.split(" ").filter(Boolean);

  const hasil: { item: DataPtn; skor: number }[] = [];
  for (const item of DAFTAR_PTN) {
    const nama = norm(item.n);
    let skor = 0;

    if (qAlias && nama === qAlias) skor = 1000;
    else if (qAlias && nama.includes(qAlias)) skor = 850;
    else if (nama === qRaw) skor = 950;
    else if (nama.startsWith(qRaw)) skor = 600;
    else if (nama.includes(qRaw)) skor = 400;
    else if (tokens.every(t => nama.includes(t))) skor = 220;

    if (skor > 0) hasil.push({ item, skor });
  }

  return hasil
    .sort((a, b) => b.skor - a.skor || a.item.n.localeCompare(b.item.n, "id"))
    .slice(0, limit)
    .map(x => x.item);
}

export function cariDataPtn(nama: string): DataPtn | null {
  const q = norm(nama);
  if (!q) return null;
  const qAlias = ALIAS_PTN[q];
  return (
    DAFTAR_PTN.find(item => norm(item.n) === q) ??
    (qAlias ? DAFTAR_PTN.find(item => norm(item.n) === qAlias) : undefined) ??
    null
  );
}

export function cariProdi(namaPtn: string, query: string, limit = 15): ProdiDetail[] {
  const ptn = cariDataPtn(namaPtn);
  if (!ptn) return [];
  const qRaw = norm(query);
  if (!qRaw) return ptn.p.slice(0, limit).map(toProdiDetail);
  const tokens = qRaw.split(" ").filter(Boolean);

  const hasil: { detail: ProdiDetail; skor: number }[] = [];
  for (const t of ptn.p) {
    const pNorm = norm(t[0]);
    let skor = 0;

    if (pNorm === qRaw) skor = 1000;
    else if (pNorm.startsWith(qRaw)) skor = 600;
    else if (pNorm.includes(qRaw)) skor = 400;
    else if (tokens.every(tok => pNorm.includes(tok))) skor = 200;

    if (skor > 0) hasil.push({ detail: toProdiDetail(t), skor });
  }

  return hasil
    .sort((a, b) => b.skor - a.skor || a.detail.nama.localeCompare(b.detail.nama, "id"))
    .slice(0, limit)
    .map(x => x.detail);
}

export function cariDetailProdi(namaPtn: string, namaProdi: string): ProdiDetail | null {
  const ptn = cariDataPtn(namaPtn);
  if (!ptn) return null;
  const q = norm(namaProdi);
  const hit = ptn.p.find(t => norm(t[0]) === q);
  return hit ? toProdiDetail(hit) : null;
}

export function inisialPtn(nama: string): string {
  const kata = nama.replace(/[^A-Za-z0-9\s]/g, "").split(/\s+/).filter(Boolean);
  return kata.slice(0, 2).map(k => k[0]).join("").toUpperCase() || "PT";
}
