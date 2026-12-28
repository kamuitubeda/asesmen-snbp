// Katalog e-book SNBP, perkuliahan, dan karier.
// Ubah judul, ringkasan, daftar isi, dan defaultUrl langsung di file ini.
// Link juga bisa dioverride lewat variabel .env (lihat .env.example).

export type KategoriEbook = "Semua" | "SNBP" | "Kuliah" | "Karier";

export interface EbookItem {
  id: string;
  linkKey: "ebookBedahData" | "ebookNaikBus" | "ebookEraAi" | "ebookWawancara";
  kategori: Exclude<KategoriEbook, "Semua">;
  labelCover: string;
  warnaCover: "brand" | "accent" | "slate";
  judul: string;
  subjudul: string;
  ringkasan: string;
  format: string;
  labelCta: string;
  labelCtaDetail: string;
  isiUtama: string[];
  cocokUntuk: string[];
  tidakDibahas: string;
  defaultUrl: string;
}

export const URL_KATALOG_LYNK = "https://lynk.id/sukseskuliah";

export const KATALOG_EBOOK: EbookItem[] = [
  {
    id: "bedah-data-snbp",
    linkKey: "ebookBedahData",
    kategori: "SNBP",
    labelCover: "Bedah Data · SNBP",
    warnaCover: "brand",
    judul: "Bedah Data untuk Persiapan SNBP 2026",
    subjudul: "Bacaan berbasis data untuk membantu membaca pola persaingan dan menimbang pilihan prodi lebih jernih.",
    ringkasan:
      "Kalau angka dari asesmen membuatmu penasaran soal konteks yang lebih luas, buku bedah data ini melengkapinya lewat gambaran pola dan fakta seputar SNBP agar pilihanmu tidak sekadar ikut-ikutan.",
    format: "Formulir akses via Tally · E-book SNBP",
    labelCta: "Akses lewat Tally",
    labelCtaDetail: "Buka halaman akses",
    isiUtama: [
      "Gambaran data untuk membantu memetakan persaingan SNBP",
      "Bahan pertimbangan sebelum mengunci urutan prodi dan PTN",
      "Referensi pendamping di luar hasil simulasi asesmen mandiri"
    ],
    cocokUntuk: [
      "Siswa yang ingin menimbang pilihan SNBP dengan dasar data, bukan sekadar feeling",
      "Orang tua atau guru BK yang mendampingi diskusi pemilihan jurusan"
    ],
    tidakDibahas: "Tidak menjamin lolos seleksi; keputusan akhir tetap menjadi wewenang panitia SNPMB dan PTN.",
    defaultUrl: "https://tally.so/r/1WrJBL"
  },
  {
    id: "jangan-asal-naik-bus",
    linkKey: "ebookNaikBus",
    kategori: "Kuliah",
    labelCover: "Panduan Kuliah",
    warnaCover: "accent",
    judul: "Jangan Asal Naik Bus: 24 Pelajaran Kuliah, dari Memilih Jurusan sampai Setelah Wisuda",
    subjudul: "Peta perjalanan kuliah yang lebih utuh — bukan cuma soal lolos masuk kampus, tapi juga bagaimana menjalaninya sampai lulus.",
    ringkasan:
      "Memilih jurusan itu baru awal perjalanan. E-book ini merangkum 24 pelajaran praktis seputar keputusan penting selama kuliah hingga transisi setelah wisuda, supaya kamu tidak sekadar ikut arus.",
    format: "E-book digital · Tersedia di Lynk.id",
    labelCta: "Lihat di Lynk.id",
    labelCtaDetail: "Buka di Lynk.id",
    isiUtama: [
      "Cara berpikir sebelum memilih jurusan agar tidak sekadar ikut tren",
      "24 pelajaran praktis selama masa perkuliahan sampai menjelang lulus",
      "Bekal menghadapi fase transisi setelah wisuda dengan lebih siap"
    ],
    cocokUntuk: [
      "Siswa kelas 12 yang masih menimbang arah kuliah dan jurusan",
      "Mahasiswa yang ingin menata ulang tujuan dan strategi selama kuliah"
    ],
    tidakDibahas: "Bukan buku motivasi instan; isinya lebih berupa pelajaran dan refleksi praktis perjalanan kuliah.",
    defaultUrl: "https://lynk.id/sukseskuliah/q30nrnvvwm1l"
  },
  {
    id: "kuliah-era-ai",
    linkKey: "ebookEraAi",
    kategori: "Kuliah",
    labelCover: "Masa Depan Jurusan",
    warnaCover: "brand",
    judul: "Kuliah di Era AI: Jurusan Apa yang Masih Dibutuhkan 10 Tahun Lagi?",
    subjudul: "Kacamata realistis memilih jurusan di tengah perubahan dunia kerja akibat kecerdasan buatan.",
    ringkasan:
      "Banyak calon mahasiswa khawatir jurusan yang dipilih hari ini sudah berubah drastis saat lulus nanti. Buku ini mengajak melihat jurusan dan keterampilan dari sudut pandang jangka panjang, bukan ketakutan sesaat.",
    format: "E-book digital · Tersedia di Lynk.id",
    labelCta: "Lihat di Lynk.id",
    labelCtaDetail: "Buka di Lynk.id",
    isiUtama: [
      "Cara membaca dampak AI terhadap berbagai bidang studi dan profesi",
      "Pertimbangan melihat daya tahan sebuah jurusan dalam 10 tahun ke depan",
      "Kerangka memilih kombinasi minat, peluang, dan kemampuan yang relevan"
    ],
    cocokUntuk: [
      "Calon mahasiswa yang masih bingung memilih jurusan di tengah perkembangan AI",
      "Orang tua yang ingin ikut berdiskusi soal prospek kerja jangka panjang"
    ],
    tidakDibahas: "Bukan ramalan pasti soal satu jurusan tertentu yang dijamin aman selamanya.",
    defaultUrl: "https://lynk.id/sukseskuliah/ze7nlqpqw7vl"
  },
  {
    id: "wawancara-kerja",
    linkKey: "ebookWawancara",
    kategori: "Karier",
    labelCover: "Persiapan Karier",
    warnaCover: "slate",
    judul: "100 Pertanyaan Wawancara Kerja dan 500 Cara Menjawabnya",
    subjudul: "Bank referensi jawaban untuk latihan wawancara magang, fresh graduate, maupun kerja pertama.",
    ringkasan:
      "Untuk kamu yang sudah mulai bersiap magang, melamar kerja pertama, atau sedang mendampingi mahasiswa tingkat akhir — panduan ini membantu menyusun jawaban yang terstruktur dan natural.",
    format: "E-book digital · Tersedia di Lynk.id",
    labelCta: "Lihat di Lynk.id",
    labelCtaDetail: "Buka di Lynk.id",
    isiUtama: [
      "100 pertanyaan yang sering muncul saat wawancara kerja",
      "500 variasi cara menjawab agar bisa disesuaikan dengan pengalaman pribadi",
      "Cocok dipakai sebagai bahan latihan mandiri sebelum sesi interview"
    ],
    cocokUntuk: [
      "Mahasiswa yang bersiap magang atau melamar program fresh graduate",
      "Lulusan baru yang ingin berlatih menjawab pertanyaan wawancara lebih terarah"
    ],
    tidakDibahas: "Tidak dimaksudkan untuk dihafal mentah-mentah; tetap sesuaikan dengan cerita dan pengalamanmu sendiri.",
    defaultUrl: "https://lynk.id/sukseskuliah/vpl4ddx1x1vo"
  }
];

export const FAQ_EBOOK = [
  {
    tanya: "Apakah e-book ini menjamin lolos SNBP?",
    jawab: "Tidak. Tidak ada buku atau kalkulator yang bisa menjamin hasil SNBP. Semua bacaan di sini disusun untuk membantu kamu mengambil keputusan yang lebih jernih dan menyiapkan langkah ke depan dengan tenang."
  },
  {
    tanya: "Di mana saya bisa melihat harga dan cara mendapatkan bukunya?",
    jawab: "Detail harga dan proses unduh masing-masing buku tersedia langsung di halaman Lynk.id Sukses Kuliah, sedangkan buku Bedah Data SNBP 2026 bisa diakses lewat formulir Tally."
  },
  {
    tanya: "Apakah perlu daftar atau login di situs ini dulu?",
    jawab: "Tidak perlu sama sekali. Baik Asesmen Mandiri SNBP maupun halaman Panduan & E-book bisa langsung digunakan siapa saja tanpa akun."
  },
  {
    tanya: "Bagaimana kalau saya ingin melihat semua koleksi sekaligus?",
    jawab: "Kamu bisa langsung membuka katalog lengkap di lynk.id/sukseskuliah."
  }
];
