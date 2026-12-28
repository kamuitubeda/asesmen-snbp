// Katalog e-book SNBP, perkuliahan, dan karier.
// Ubah judul, ringkasan, daftar isi, harga, coverImage, dan defaultUrl langsung di file ini.
// Link juga bisa dioverride lewat variabel .env (lihat .env.example).

export type KategoriEbook = "Semua" | "SNBP" | "Kuliah" | "Karier";

export interface EbookItem {
  id: string;
  linkKey: "ebookBedahData" | "ebookNaikBus" | "ebookEraAi" | "ebookWawancara";
  kategori: Exclude<KategoriEbook, "Semua">;
  coverImage: string;
  judul: string;
  subjudul: string;
  ringkasan: string;
  format: string;
  harga: string;
  hargaCoret?: string;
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
    coverImage: "/images/ebook/bedah-data-snbp.jpg",
    judul: "Bedah Data untuk Persiapan SNBP 2026",
    subjudul: "Bacaan berbasis 11 tahun data peminat & daya tampung (2015–2025) agar pilihan prodinya lebih jernih.",
    ringkasan:
      "Rata-rata 8 pendaftar berebut 1 kursi di SNBP. Buku gratis ini merangkum 145 PTN, 4.896 prodi, dan 1,4 juta peminat 2025 untuk menunjukkan prodi mana yang paling ketat dan mana yang peluangnya jauh lebih besar.",
    format: "PDF gratis · data 2015–2025",
    harga: "Gratis",
    labelCta: "Unduh gratis via Tally",
    labelCtaDetail: "Buka halaman unduh gratis",
    isiUtama: [
      "Prodi paling diminati dan paling sepi di tiap PTN",
      "Prodi dengan peluang lolos terkecil dan terbesar",
      "Perbandingan satu prodi di puluhan PTN sekaligus",
      "Daftar mata pelajaran pendukung tiap prodi"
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
    coverImage: "/images/ebook/jangan-asal-naik-bus.jpg",
    judul: "Jangan Asal Naik Bus: 24 Pelajaran Kuliah, dari Memilih Jurusan sampai Setelah Wisuda",
    subjudul: "Peta perjalanan kuliah yang lebih utuh — bukan cuma soal lolos masuk kampus, tapi juga bagaimana menjalaninya sampai lulus.",
    ringkasan:
      "Memilih jurusan itu baru awal perjalanan. E-book ini merangkum 24 pelajaran praktis seputar keputusan penting selama pra-kuliah, masa kuliah, hingga pasca-kuliah, supaya kamu tidak sekadar ikut arus.",
    format: "PDF · 149 halaman · 24 pelajaran",
    hargaCoret: "Rp79.900",
    harga: "Rp39.900",
    labelCta: "Lihat di Lynk.id",
    labelCtaDetail: "Buka di Lynk.id",
    isiUtama: [
      "Cara berpikir sebelum memilih jurusan agar tidak sekadar ikut tren",
      "24 pelajaran praktis dari masa kuliah sampai menjelang wisuda",
      "Bekal menghadapi fase transisi setelah lulus dengan lebih siap"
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
    coverImage: "/images/ebook/kuliah-era-ai.jpg",
    judul: "Kuliah di Era AI: Jurusan Apa yang Masih Dibutuhkan 10 Tahun Lagi?",
    subjudul: "Kacamata realistis memilih jurusan di tengah perubahan dunia kerja akibat kecerdasan buatan.",
    ringkasan:
      "Banyak calon mahasiswa khawatir jurusan yang dipilih hari ini sudah berubah drastis saat lulus nanti. Buku ini mengajak melihat jurusan dan keterampilan dari sudut pandang jangka panjang, lengkap dengan panduan khusus orang tua.",
    format: "PDF · 82 halaman · langsung unduh setelah bayar",
    hargaCoret: "Rp59.900",
    harga: "Rp29.900",
    labelCta: "Lihat di Lynk.id",
    labelCtaDetail: "Buka di Lynk.id",
    isiUtama: [
      "Alat uji ketahanan jurusan menghadapi perkembangan AI",
      "Peta 9 rumpun jurusan dalam 10 tahun ke depan",
      "Rencana aksi untuk siswa kelas 10–12",
      "Panduan khusus untuk orang tua saat berdiskusi soal jurusan"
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
    coverImage: "/images/ebook/wawancara-kerja.jpg",
    judul: "100 Pertanyaan Wawancara Kerja dan 500 Cara Menjawabnya",
    subjudul: "Bank referensi jawaban untuk latihan wawancara magang, fresh graduate, maupun pindah karier.",
    ringkasan:
      "Untuk kamu yang bersiap magang, melamar kerja pertama, atau pindah karier — panduan ini memuat 100 pertanyaan wawancara lengkap dengan 5 variasi jawaban untuk tiap pertanyaan, template email, dan checklist H-1.",
    format: "PDF · 264 halaman · siap baca di HP",
    hargaCoret: "Rp99.900",
    harga: "Rp24.900",
    labelCta: "Lihat di Lynk.id",
    labelCtaDetail: "Buka di Lynk.id",
    isiUtama: [
      "100 pertanyaan wawancara kerja dengan 5 cara menjawab untuk tiap pertanyaan",
      "Relevan untuk fresh graduate maupun pindah karier",
      "Dilengkapi template email & checklist persiapan H-1"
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
    tanya: "Bagaimana cara menerima file setelah membeli?",
    jawab: "Untuk buku berbayar di Lynk.id, file PDF bisa langsung diunduh setelah pembayaran selesai. Untuk buku gratis Bedah Data SNBP 2026, silakan isi formulir akses lewat Tally."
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
