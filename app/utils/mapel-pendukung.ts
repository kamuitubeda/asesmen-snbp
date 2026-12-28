// Pemetaan Mata Pelajaran Pendukung Program Studi SNBP
// Sumber resmi: Kepmendikdasmen Nomor 102/M/2025 (29 Juli 2025)

export type KodeKurikulum = "merdeka" | "k13_ipa" | "k13_ips" | "k13_bahasa";

export interface AturanMapel {
  no: number;
  kelompok: string;
  merdeka: string;
  k13_ipa: string;
  k13_ips: string;
  k13_bahasa: string;
}

export const MAPEL_KEPMEN_102: AturanMapel[] = [
  { no: 1, kelompok: "Seni", merdeka: "Seni Budaya", k13_ipa: "Seni Budaya", k13_ips: "Seni Budaya", k13_bahasa: "Seni Budaya" },
  { no: 2, kelompok: "Sejarah", merdeka: "Sejarah", k13_ipa: "Sejarah Indonesia", k13_ips: "Sejarah Indonesia", k13_bahasa: "Sejarah Indonesia" },
  { no: 3, kelompok: "Linguistik", merdeka: "Bahasa Indonesia Tingkat Lanjut dan/atau Bahasa Inggris", k13_ipa: "Bahasa Indonesia dan/atau Bahasa Inggris", k13_ips: "Bahasa Indonesia dan/atau Bahasa Inggris", k13_bahasa: "Bahasa Indonesia dan/atau Bahasa Inggris" },
  { no: 4, kelompok: "Susastra / Sastra", merdeka: "Bahasa Indonesia Tingkat Lanjut dan/atau bahasa asing yang relevan", k13_ipa: "Bahasa Indonesia dan/atau bahasa asing yang relevan", k13_ips: "Bahasa Indonesia dan/atau bahasa asing yang relevan", k13_bahasa: "Bahasa Indonesia dan/atau bahasa asing yang relevan" },
  { no: 5, kelompok: "Filsafat", merdeka: "Sosiologi", k13_ipa: "Sejarah Indonesia", k13_ips: "Sosiologi", k13_bahasa: "Antropologi" },
  { no: 6, kelompok: "Sosial", merdeka: "Sosiologi", k13_ipa: "Sejarah Indonesia", k13_ips: "Sosiologi", k13_bahasa: "Antropologi" },
  { no: 7, kelompok: "Ekonomi", merdeka: "Ekonomi dan/atau Matematika", k13_ipa: "Matematika", k13_ips: "Ekonomi dan/atau Matematika", k13_bahasa: "Matematika" },
  { no: 8, kelompok: "Pertahanan", merdeka: "Pendidikan Pancasila", k13_ipa: "PPKn", k13_ips: "PPKn", k13_bahasa: "PPKn" },
  { no: 9, kelompok: "Psikologi", merdeka: "Sosiologi dan/atau Matematika", k13_ipa: "Matematika", k13_ips: "Sosiologi", k13_bahasa: "Matematika" },
  { no: 10, kelompok: "Kimia", merdeka: "Kimia", k13_ipa: "Kimia", k13_ips: "Kimia", k13_bahasa: "Kimia" },
  { no: 11, kelompok: "Ilmu / Sains Kebumian", merdeka: "Fisika dan/atau Matematika Tingkat Lanjut", k13_ipa: "Fisika dan/atau Matematika peminatan MIPA", k13_ips: "Fisika dan/atau Geografi", k13_bahasa: "Fisika dan/atau Matematika" },
  { no: 12, kelompok: "Ilmu / Sains Kelautan", merdeka: "Biologi", k13_ipa: "Biologi", k13_ips: "Biologi dan/atau Geografi", k13_bahasa: "Biologi" },
  { no: 13, kelompok: "Biologi", merdeka: "Biologi", k13_ipa: "Biologi", k13_ips: "Biologi", k13_bahasa: "Biologi" },
  { no: 14, kelompok: "Biofisika", merdeka: "Fisika", k13_ipa: "Fisika", k13_ips: "Fisika", k13_bahasa: "Fisika" },
  { no: 15, kelompok: "Fisika", merdeka: "Fisika", k13_ipa: "Fisika", k13_ips: "Fisika", k13_bahasa: "Fisika" },
  { no: 16, kelompok: "Astronomi", merdeka: "Fisika dan/atau Matematika Tingkat Lanjut", k13_ipa: "Fisika dan/atau Matematika peminatan MIPA", k13_ips: "Fisika dan/atau Matematika", k13_bahasa: "Fisika dan/atau Matematika" },
  { no: 17, kelompok: "Komputer", merdeka: "Matematika Tingkat Lanjut", k13_ipa: "Matematika peminatan MIPA", k13_ips: "Matematika", k13_bahasa: "Matematika" },
  { no: 18, kelompok: "Logika", merdeka: "Matematika Tingkat Lanjut", k13_ipa: "Matematika peminatan MIPA", k13_ips: "Matematika", k13_bahasa: "Matematika" },
  { no: 19, kelompok: "Matematika", merdeka: "Matematika Tingkat Lanjut", k13_ipa: "Matematika peminatan MIPA", k13_ips: "Matematika", k13_bahasa: "Matematika" },
  { no: 20, kelompok: "Ilmu dan Sains Pertanian", merdeka: "Biologi", k13_ipa: "Biologi", k13_ips: "Biologi", k13_bahasa: "Biologi" },
  { no: 21, kelompok: "Peternakan", merdeka: "Biologi", k13_ipa: "Biologi", k13_ips: "Biologi", k13_bahasa: "Biologi" },
  { no: 22, kelompok: "Ilmu / Sains Perikanan", merdeka: "Biologi", k13_ipa: "Biologi", k13_ips: "Biologi", k13_bahasa: "Biologi" },
  { no: 23, kelompok: "Arsitektur", merdeka: "Matematika dan/atau Fisika", k13_ipa: "Matematika dan/atau Fisika", k13_ips: "Matematika dan/atau Fisika", k13_bahasa: "Matematika dan/atau Fisika" },
  { no: 24, kelompok: "Perencanaan Wilayah", merdeka: "Ekonomi dan/atau Matematika", k13_ipa: "Matematika", k13_ips: "Ekonomi dan/atau Matematika", k13_bahasa: "Matematika" },
  { no: 25, kelompok: "Desain", merdeka: "Seni Budaya dan/atau Matematika", k13_ipa: "Seni Budaya dan/atau Matematika", k13_ips: "Seni Budaya dan/atau Matematika", k13_bahasa: "Seni Budaya dan/atau Matematika" },
  { no: 26, kelompok: "Ilmu / Sains Akuntansi", merdeka: "Ekonomi", k13_ipa: "Matematika dan/atau Ekonomi", k13_ips: "Ekonomi", k13_bahasa: "Matematika dan/atau Ekonomi" },
  { no: 27, kelompok: "Ilmu / Sains Manajemen", merdeka: "Ekonomi", k13_ipa: "Matematika dan/atau Ekonomi", k13_ips: "Ekonomi", k13_bahasa: "Matematika dan/atau Ekonomi" },
  { no: 28, kelompok: "Logistik", merdeka: "Ekonomi", k13_ipa: "Matematika dan/atau Ekonomi", k13_ips: "Ekonomi", k13_bahasa: "Matematika dan/atau Ekonomi" },
  { no: 29, kelompok: "Administrasi Bisnis", merdeka: "Ekonomi", k13_ipa: "Matematika dan/atau Ekonomi", k13_ips: "Ekonomi", k13_bahasa: "Matematika dan/atau Ekonomi" },
  { no: 30, kelompok: "Bisnis", merdeka: "Ekonomi", k13_ipa: "Matematika dan/atau Ekonomi", k13_ips: "Ekonomi", k13_bahasa: "Matematika dan/atau Ekonomi" },
  { no: 31, kelompok: "Ilmu / Sains Komunikasi", merdeka: "Sosiologi dan/atau Antropologi", k13_ipa: "Bahasa Indonesia dan/atau Sosiologi", k13_ips: "Sosiologi", k13_bahasa: "Antropologi dan/atau Sosiologi" },
  { no: 32, kelompok: "Pendidikan", merdeka: "1 mata pelajaran pendukung yang relevan dengan bidang kependidikannya", k13_ipa: "1 mata pelajaran pendukung yang relevan dengan bidang kependidikannya", k13_ips: "1 mata pelajaran pendukung yang relevan dengan bidang kependidikannya", k13_bahasa: "1 mata pelajaran pendukung yang relevan dengan bidang kependidikannya" },
  { no: 33, kelompok: "Teknik / Rekayasa", merdeka: "Fisika/Kimia dan/atau Matematika Tingkat Lanjut", k13_ipa: "Fisika/Kimia dan/atau Matematika peminatan MIPA", k13_ips: "Fisika/Kimia dan/atau Matematika", k13_bahasa: "Fisika/Kimia dan/atau Matematika" },
  { no: 34, kelompok: "Ilmu / Sains Lingkungan", merdeka: "Biologi", k13_ipa: "Biologi", k13_ips: "Biologi", k13_bahasa: "Biologi" },
  { no: 35, kelompok: "Kehutanan", merdeka: "Biologi", k13_ipa: "Biologi", k13_ips: "Biologi", k13_bahasa: "Biologi" },
  { no: 36, kelompok: "Ilmu / Sains Kedokteran", merdeka: "Biologi dan/atau Kimia", k13_ipa: "Biologi dan/atau Kimia", k13_ips: "Biologi dan/atau Kimia", k13_bahasa: "Biologi dan/atau Kimia" },
  { no: 37, kelompok: "Ilmu / Sains Kedokteran Gigi", merdeka: "Biologi dan/atau Kimia", k13_ipa: "Biologi dan/atau Kimia", k13_ips: "Biologi dan/atau Kimia", k13_bahasa: "Biologi dan/atau Kimia" },
  { no: 38, kelompok: "Ilmu / Sains Veteriner", merdeka: "Biologi dan/atau Kimia", k13_ipa: "Biologi dan/atau Kimia", k13_ips: "Biologi dan/atau Kimia", k13_bahasa: "Biologi dan/atau Kimia" },
  { no: 39, kelompok: "Ilmu Farmasi", merdeka: "Biologi dan/atau Kimia", k13_ipa: "Biologi dan/atau Kimia", k13_ips: "Biologi dan/atau Kimia", k13_bahasa: "Biologi dan/atau Kimia" },
  { no: 40, kelompok: "Ilmu / Sains Gizi", merdeka: "Biologi dan/atau Kimia", k13_ipa: "Biologi dan/atau Kimia", k13_ips: "Biologi dan/atau Kimia", k13_bahasa: "Biologi dan/atau Kimia" },
  { no: 41, kelompok: "Kesehatan Masyarakat", merdeka: "Biologi", k13_ipa: "Biologi", k13_ips: "Sosiologi dan/atau Biologi", k13_bahasa: "Biologi" },
  { no: 42, kelompok: "Kebidanan", merdeka: "Biologi", k13_ipa: "Biologi", k13_ips: "Biologi", k13_bahasa: "Biologi" },
  { no: 43, kelompok: "Keperawatan", merdeka: "Biologi", k13_ipa: "Biologi", k13_ips: "Biologi", k13_bahasa: "Biologi" },
  { no: 44, kelompok: "Kesehatan", merdeka: "Biologi", k13_ipa: "Biologi", k13_ips: "Biologi", k13_bahasa: "Biologi" },
  { no: 45, kelompok: "Ilmu / Sains Informasi", merdeka: "Matematika Tingkat Lanjut", k13_ipa: "Matematika peminatan MIPA", k13_ips: "Matematika", k13_bahasa: "Matematika" },
  { no: 46, kelompok: "Hukum", merdeka: "Sosiologi dan/atau Pendidikan Pancasila", k13_ipa: "PPKn", k13_ips: "Sosiologi dan/atau PPKn", k13_bahasa: "PPKn" },
  { no: 47, kelompok: "Ilmu / Sains Militer", merdeka: "Sosiologi", k13_ipa: "PPKn dan/atau Sosiologi", k13_ips: "Sosiologi", k13_bahasa: "PPKn dan/atau Antropologi" },
  { no: 48, kelompok: "Urusan Publik", merdeka: "Sosiologi", k13_ipa: "PPKn dan/atau Sosiologi", k13_ips: "Sosiologi", k13_bahasa: "PPKn dan/atau Antropologi" },
  { no: 49, kelompok: "Ilmu / Sains Keolahragaan", merdeka: "PJOK dan/atau Biologi", k13_ipa: "PJOK dan/atau Biologi", k13_ips: "PJOK", k13_bahasa: "PJOK" },
  { no: 50, kelompok: "Pariwisata", merdeka: "Ekonomi dan/atau Bahasa Inggris Tingkat Lanjut / Bahasa Asing lainnya", k13_ipa: "Bahasa Inggris dan/atau Ekonomi", k13_ips: "Ekonomi dan/atau Bahasa Inggris", k13_bahasa: "Bahasa dan Sastra Inggris dan/atau Bahasa Asing lainnya" },
  { no: 51, kelompok: "Transportasi", merdeka: "Matematika Tingkat Lanjut", k13_ipa: "Matematika peminatan MIPA", k13_ips: "Matematika", k13_bahasa: "Matematika" },
  { no: 52, kelompok: "Bioteknologi / Bioinformatika", merdeka: "Biologi dan/atau Matematika", k13_ipa: "Biologi dan/atau Matematika", k13_ips: "Biologi dan/atau Matematika", k13_bahasa: "Biologi dan/atau Matematika" },
  { no: 53, kelompok: "Geografi / Sains Info Geografi", merdeka: "Geografi dan/atau Matematika", k13_ipa: "Fisika dan/atau Matematika", k13_ips: "Geografi dan/atau Matematika", k13_bahasa: "Matematika" },
  { no: 54, kelompok: "Informatika Medis / Kesehatan", merdeka: "Biologi dan/atau Matematika Tingkat Lanjut", k13_ipa: "Biologi dan/atau Matematika peminatan MIPA", k13_ips: "Biologi dan/atau Matematika", k13_bahasa: "Biologi dan/atau Matematika" },
  { no: 55, kelompok: "Konservasi Biologi / Hutan / SDA", merdeka: "Biologi", k13_ipa: "Biologi", k13_ips: "Biologi", k13_bahasa: "Biologi" },
  { no: 56, kelompok: "Teknologi Pangan / Hasil Pertanian", merdeka: "Kimia dan/atau Biologi", k13_ipa: "Kimia dan/atau Biologi", k13_ips: "Kimia dan/atau Biologi", k13_bahasa: "Kimia dan/atau Biologi" },
  { no: 57, kelompok: "Sains Data", merdeka: "Matematika Tingkat Lanjut", k13_ipa: "Matematika peminatan MIPA", k13_ips: "Matematika", k13_bahasa: "Matematika" },
  { no: 58, kelompok: "Sains Perkopian", merdeka: "Biologi", k13_ipa: "Biologi", k13_ips: "Biologi", k13_bahasa: "Biologi" },
  { no: 59, kelompok: "Studi Humanitas", merdeka: "Antropologi dan/atau Sosiologi", k13_ipa: "PPKn dan/atau Sosiologi", k13_ips: "Sosiologi", k13_bahasa: "Antropologi" }
];

const BY_NO = new Map(MAPEL_KEPMEN_102.map(x => [x.no, x]));

// Urutan regex dari yang paling spesifik ke umum
const POLA_PRODI: [RegExp, number][] = [
  [/dokter hewan|veteriner|kesehatan hewan/, 38],
  [/dokter gigi|kedokteran gigi/, 37],
  [/pendidikan dokter|kedokteran|biomedis/, 36],
  [/informatika medis|informatika kesehatan|rekam medis/, 54],
  [/bioteknologi|biokewirausahaan|bioinformatika/, 52],
  [/teknologi pangan|hasil pertanian|hasil peternakan|hasil perikanan|hasil ternak|hasil perairan|hasil hutan|ilmu pangan|pangan/, 56],
  [/sains data|data science/, 57],
  [/sains perkopian/, 58],
  [/konservasi/, 55],
  [/farmasi|apoteker/, 39],
  [/gizi|nutrisi/, 40],
  [/kebidanan/, 42],
  [/keperawatan|ners/, 43],
  [/kesehatan masyarakat|keselamatan dan kesehatan kerja|k3|kesehatan lingkungan/, 41],
  [/kesehatan|fisioterapi|okupasi|terapi|radiologi|laboratorium medis/, 44],
  [/biofisika/, 14],
  [/astronomi/, 16],
  [/geofisika|geologi|meteorologi|oseanografi|kebumian|fitb/, 11],
  [/geografi|sains informasi geografi|penginderaan jauh|kartografi/, 53],
  [/kelautan|perikanan|akuakultur|budidaya perairan|sumber daya perairan|sumberdaya perairan|sumberdaya akuatik/, 12],
  [/kehutanan|silvikultur|manajemen hutan/, 35],
  [/lingkungan|ilmu lingkungan/, 34],
  [/peternakan|pakan ternak/, 21],
  [/pertanian|agroteknologi|agroekoteknologi|agronomi|agribisnis|ilmu tanah|proteksi tanaman|hortikultura|penyuluhan|pemuliaan tanaman|teknologi benih|smart agriculture|sith/, 20],
  [/arsitektur|lanskap/, 23],
  [/perencanaan wilayah|pwk|tata kota|planologi/, 24],
  [/desain|dkv|interior|produk|mode|busana|animasi|fotografi|kri?ya/, 25],
  [/akuntansi|perpajakan|pajak/, 26],
  [/logistik|rantai pasok/, 28],
  [/administrasi bisnis|administrasi niaga/, 29],
  [/manajemen/, 27],
  [/bisnis|kewirausahaan|pemasaran|perdagangan|perbankan|keuangan/, 30],
  [/ekonomi|aktuaria/, 7],
  [/psikologi/, 9],
  [/komunikasi|jurnalistik|hub(?:ungan)? masyarakat|periklanan|penyiaran|tv dan film|produksi media|film/, 31],
  [/hukum|kriminologi/, 46],
  [/pertahanan|militer/, 47],
  [/administrasi publik|administrasi negara|ilmu pemerintahan|kebijakan publik|kesejahteraan sosial|pekerjaan sosial/, 48],
  [/pariwisata|perhotelan|wisata|kuliner|tata boga/, 50],
  [/transportasi/, 51],
  [/keolahragaan|olahraga|jasmani|penjas|pjkr|pko/, 49],
  [/stei-k|informatika|ilmu komputer|sistem informasi|teknik komputer|rekayasa perangkat lunak|kecerdasan buatan|komputer|teknologi informasi|cyber|siber|inovasi digital/, 17],
  [/perpustakaan|kearsipan|ilmu informasi/, 45],
  [/statistika|matematika/, 19],
  [/fisika|stei-r/, 15],
  [/kimia/, 10],
  [/biologi|biosains/, 13],
  [/teknik|rekayasa|ftmd|fttm|fti|ftsl|fmipa|elektro|mesin|sipil|industri|pertambangan|perminyakan|metalurgi|material|perkapalan|nuklir|biomedi/, 33],
  [/filsafat/, 5],
  [/sejarah|arkeologi/, 2],
  [/linguistik/, 3],
  [/sastra|bahasa/, 4],
  [/humanitas|antropologi/, 59],
  [/seni|tari|musik|teater|karawitan|pedalangan|etnomusikologi|etno musikologi/, 1],
  [/sosiologi|ilmu politik|hubungan internasional|studi pembangunan|ilmu keluarga|hi\b/, 6],
  [/pancasila|ppkn|kewarganegaraan/, 8]
];

function deteksiPendidikan(namaProdi: string, kurikulum: KodeKurikulum): string | null {
  const s = namaProdi.toLowerCase();
  if (!/(^|\s)(pend\.?|pendidikan|pgsd|pgpaud|paud|plb|bk|bimbingan)\b/.test(s)) return null;
  if (/matematika/.test(s)) return kurikulum === "merdeka" ? "Matematika Tingkat Lanjut" : kurikulum === "k13_ipa" ? "Matematika peminatan MIPA" : "Matematika";
  if (/biologi|ipa|ilmu pengetahuan alam/.test(s)) return "Biologi";
  if (/fisika/.test(s)) return "Fisika";
  if (/kimia/.test(s)) return "Kimia";
  if (/ekonomi|akuntansi|bisnis|perkantoran/.test(s)) return "Ekonomi";
  if (/sejarah/.test(s)) return "Sejarah";
  if (/geografi/.test(s)) return "Geografi";
  if (/sosiologi|ips|ilmu pengetahuan sosial/.test(s)) return "Sosiologi";
  if (/antropologi/.test(s)) return "Antropologi";
  if (/pancasila|ppkn|kewarganegaraan/.test(s)) return kurikulum === "merdeka" ? "Pendidikan Pancasila" : "PPKn";
  if (/bahasa.*inggris|bhs.*inggris/.test(s)) return "Bahasa Inggris";
  if (/bahasa.*indonesia|bhs.*indonesia|satra ind/.test(s)) return "Bahasa Indonesia";
  if (/bahasa.*(jepang|jerman|perancis|prancis|arab|mandarin|jawa|daerah|korea)/.test(s)) return "Bahasa asing/daerah yang relevan";
  if (/jasmani|olahraga|penjas|pjkr|pko/.test(s)) return "PJOK";
  if (/seni|tari|musik|teater|rupa|kriya|sendratasik/.test(s)) return "Seni Budaya";
  if (/teknik|otomotif|bangunan|mesin|elektro|elektronika/.test(s)) return "Fisika/Matematika";
  if (/informatika|komputer|teknologi informasi/.test(s)) return kurikulum === "merdeka" ? "Matematika Tingkat Lanjut" : "Matematika";
  return null;
}

export interface InfoMapelProdi {
  kelompok: string;
  mapel: string;
  no: number;
}

export function cariMapelPendukung(namaProdi: string, kurikulum: KodeKurikulum = "merdeka"): InfoMapelProdi {
  const s = String(namaProdi || "").toLowerCase().replace(/\s+/g, " ").trim();
  if (!s) {
    return { no: 0, kelompok: "Umum", mapel: "Mapel pendukung prodi pilihanmu" };
  }

  // Khusus prodi kependidikan (Kepmen No. 32)
  const mapelPend = deteksiPendidikan(s, kurikulum);
  if (mapelPend) {
    return { no: 32, kelompok: "Pendidikan", mapel: mapelPend };
  }

  for (const [regex, no] of POLA_PRODI) {
    if (regex.test(s)) {
      const aturan = BY_NO.get(no)!;
      return { no: aturan.no, kelompok: aturan.kelompok, mapel: aturan[kurikulum] };
    }
  }

  // Fallback jika nama prodi diawali Pendidikan tapi mapel belum spesifik
  if (/(^|\s)(pend\.?|pendidikan)\b/.test(s)) {
    const aturan = BY_NO.get(32)!;
    return { no: 32, kelompok: aturan.kelompok, mapel: aturan[kurikulum] };
  }

  return { no: 0, kelompok: "Umum", mapel: "Mapel paling relevan dengan rumpun prodi pilihanmu" };
}
