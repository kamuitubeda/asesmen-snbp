// Opsi jawaban dan bobot poinnya. Dipakai di browser (menampilkan pilihan) dan server (menghitung).
// Format setiap opsi: [label yang dilihat siswa, nilai/poin]
export type Opsi = [string, number | string];

export const OPT: Record<string, Opsi[]> = {
  akreditasi: [["A", 5], ["B", 3], ["C", 1], ["Belum Terakreditasi", 0]],
  ranking: [["1-100", 8], ["101-500", 7], ["501-750", 6], ["751-1000", 5], ["Tidak Masuk 1000 Besar", 2.5]],
  kurikulum: [
    ["Kurikulum Merdeka", "merdeka"],
    ["Kurikulum 2013 – IPA", "k13_ipa"],
    ["Kurikulum 2013 – IPS", "k13_ips"],
    ["Kurikulum 2013 – Bahasa", "k13_bahasa"]
  ],
  tkaIkut: [["Sudah, hasilnya sudah keluar", "ya"], ["Sudah ikut, hasil belum keluar", "pending"], ["Belum / tidak ikut TKA", "tidak"]],
  eligible: [["1", 5], ["2-10", 3.5], ["Lebih dari 10", 1]],
  medali1: [["Juara Kompetisi Level Internasional", 10], ["Juara Kompetisi Level Nasional", 9], ["Juara Kompetisi Level Provinsi", 8], ["Juara Kompetisi Level Kabupaten", 7], ["Finalis Level Nasional", 4], ["Finalis Level Provinsi", 3], ["Pemateri Workshop/Seminar", 5], ["Peserta Lomba/Workshop", 1], ["Ketua OSIS", 5], ["Tidak Punya", 0]],
  medali2: [["Juara Kompetisi Level Internasional", 5], ["Juara Kompetisi Level Nasional", 4], ["Juara Kompetisi Level Provinsi", 3], ["Juara Kompetisi Level Kabupaten", 2.5], ["Finalis Level Nasional", 2], ["Finalis Level Provinsi", 1.75], ["Pemateri Workshop/Seminar", 1.5], ["Peserta Lomba/Workshop", 0.75], ["Ketua OSIS", 1.5], ["Tidak Ada", 0]],
  jumlah: [["1 prodi", 1], ["2 prodi", 2], ["3 prodi", 3]],
  relevan: [["Ya, keduanya sesuai", "ya"], ["Hanya satu yang sesuai", "sebagian"], ["Tidak sesuai", "tidak"]],
  linier: [["Iya", 1], ["Tidak", 0.9]],
  provinsi: [["Iya", 1], ["Tidak", 0.9]],
  saingan: [["Ada, lebih dari 2 orang", 0.7], ["Ada, 1 orang", 0.85], ["Tidak ada", 1]],
  alumniPtn: [["Ada (lebih dari 30 orang setiap tahun)", 5], ["Ada (10–30 orang setiap tahun)", 4], ["Ada (kurang dari 10 orang setiap tahun)", 3], ["Ada (tidak selalu tiap tahun)", 2], ["Tidak ada", 1]],
  alumniProdi: [["Ada (hampir setiap angkatan)", 5], ["Ada (sedikit)", 3], ["Tidak ada", 1]]
};

export type Jawaban = Record<string, any>;

/** Nilai/poin dari sebuah label jawaban. Label yang tidak dikenal bernilai 0. */
export function val(name: string, label: unknown): any {
  const o = OPT[name]?.find(o => o[0] === label);
  return o ? o[1] : 0;
}

export function opsiSah(name: string, label: unknown): boolean {
  return !!OPT[name]?.some(o => o[0] === label);
}

/** Jumlah prodi yang diminta (1–3). */
export function jumlahProdi(a: Jawaban): number {
  return Number(val("jumlah", a?.jumlah)) || 1;
}

/** Status TKA dalam bentuk kode: "ya", "pending", atau "tidak". */
export function statusTka(a: Jawaban): string {
  return val("tkaIkut", a?.tkaIkut);
}

/** Bentuk hasil hitung yang dikirim server ke browser. */
export interface BarisLog { label: string; sub?: string; d?: number | null; f?: number; eff?: number; own?: boolean; isNew?: boolean }
export interface HasilProdi { i: number; P: number; log: BarisLog[]; alerts: { cls: string; html: string }[]; tkaAvg: number | null; tkaF: number; selisih: number; sm: number }
export interface StatusAkun { email: string; trialUsed: boolean; paid: boolean; paidUntil: string | null; maxProdi: number }
