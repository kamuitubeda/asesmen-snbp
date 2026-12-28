<script setup lang="ts">
// Halaman panduan & e-book: disusun seperti rak baca yang tenang, bukan halaman jualan agresif.
import { KATALOG_EBOOK, FAQ_EBOOK, URL_KATALOG_LYNK, type EbookItem, type KategoriEbook } from "~/utils/ebook";

useHead({
  title: "Panduan & E-book · Asesmen SNBP",
  meta: [
    {
      name: "description",
      content: "Kumpulan e-book seputar bedah data SNBP, pemilihan jurusan, era AI, perjalanan kuliah, dan persiapan wawancara kerja."
    }
  ]
});

const cfg = useRuntimeConfig().public;
const kategoriAktif = ref<KategoriEbook>("Semua");
const terbuka = ref<string | null>(KATALOG_EBOOK[0]?.id ?? null);

const daftarKategori: KategoriEbook[] = ["Semua", "SNBP", "Kuliah", "Karier"];

const ebookTerlihat = computed(() =>
  kategoriAktif.value === "Semua"
    ? KATALOG_EBOOK
    : KATALOG_EBOOK.filter(item => item.kategori === kategoriAktif.value)
);

const urlKatalog = computed(() => String((cfg.links as Record<string, string | undefined>).katalogLynk || URL_KATALOG_LYNK).trim());

function urlBeli(item: EbookItem): string {
  const fromEnv = (cfg.links as Record<string, string | undefined>)[item.linkKey];
  return (fromEnv || item.defaultUrl || "").trim();
}

function toggleDetail(id: string) {
  terbuka.value = terbuka.value === id ? null : id;
}
</script>

<template>
  <div class="wrap">
    <nav class="topnav" aria-label="Navigasi utama">
      <NuxtLink to="/" class="topnav-brand">Asesmen SNBP</NuxtLink>
      <div class="topnav-links">
        <NuxtLink to="/">Asesmen</NuxtLink>
        <NuxtLink to="/ebook" aria-current="page">Panduan &amp; E-book</NuxtLink>
      </div>
    </nav>

    <header class="kepala">
      <span class="eyebrow">Bacaan Pendamping</span>
      <h1>Panduan &amp; E-book</h1>
      <p class="lede">
        Asesmen membantu kamu membaca angka peluang. Kalau kamu ingin memahami konteks yang lebih luas — mulai dari bedah data SNBP, memilih jurusan di era AI, menjalani kuliah, sampai wawancara kerja — semua bacaannya dikumpulkan di sini.
      </p>
    </header>

    <main class="tumpuk">
      <div class="tabs ebook-filter" role="tablist" aria-label="Saring topik panduan">
        <button
          v-for="kat in daftarKategori"
          :key="kat"
          type="button"
          class="tab"
          role="tab"
          :aria-selected="kategoriAktif === kat"
          @click="kategoriAktif = kat"
        >
          {{ kat }}
        </button>
      </div>

      <article
        v-for="item in ebookTerlihat"
        :key="item.id"
        class="card ebook-card"
        :class="{ 'is-open': terbuka === item.id }"
      >
        <div class="ebook-head">
          <img
            :src="item.coverImage"
            :alt="`Sampul ${item.judul}`"
            class="ebook-cover-img"
            loading="lazy"
          >

          <div class="ebook-meta">
            <span class="section-tag">{{ item.kategori }}</span>
            <h2>{{ item.judul }}</h2>
            <p class="help">{{ item.subjudul }}</p>
            <p class="ebook-format">{{ item.format }}</p>

            <div class="ebook-price-wrap">
              <span v-if="item.hargaCoret" class="price-old">{{ item.hargaCoret }}</span>
              <span class="price" :class="{ 'price-free': item.harga === 'Gratis' }">{{ item.harga }}</span>
            </div>

            <div class="btn-row">
              <a
                v-if="urlBeli(item)"
                class="btn primary"
                :href="urlBeli(item)"
                target="_blank"
                rel="noopener"
              >
                {{ item.labelCta }}
              </a>
              <button
                type="button"
                class="ghost"
                :aria-expanded="terbuka === item.id"
                @click="toggleDetail(item.id)"
              >
                {{ terbuka === item.id ? "Tutup ringkasan" : "Lihat ringkasan" }}
              </button>
            </div>
          </div>
        </div>

        <div v-if="terbuka === item.id" class="ebook-detail">
          <p class="ebook-desc">{{ item.ringkasan }}</p>

          <div class="ebook-grid">
            <div class="block">
              <h3>Yang dibahas di dalamnya</h3>
              <ul class="benefits">
                <li v-for="(poin, idx) in item.isiUtama" :key="idx">{{ poin }}</li>
              </ul>
            </div>

            <div class="block">
              <h3>Mungkin cocok untuk</h3>
              <ul class="plain">
                <li v-for="(siapa, idx) in item.cocokUntuk" :key="idx">{{ siapa }}</li>
              </ul>
              <p class="note ebook-scope"><b>Catatan jujur:</b> {{ item.tidakDibahas }}</p>
            </div>
          </div>

          <div v-if="urlBeli(item)" class="ebook-detail-foot">
            <span class="note">Ambil hanya saat kamu merasa membutuhkannya — tidak ada tenggat waktu.</span>
            <a class="btn primary" :href="urlBeli(item)" target="_blank" rel="noopener">
              {{ item.labelCtaDetail }}
            </a>
          </div>
        </div>
      </article>

      <section class="card ebook-bridge">
        <span class="section-tag">Katalog lengkap &amp; alat gratis</span>
        <h2>Ingin lihat semuanya sekaligus?</h2>
        <p class="help">
          Seluruh koleksi e-book Sukses Kuliah bisa kamu jelajahi di Lynk.id. Dan kalau belum mencoba simulasi peluang, Asesmen Mandiri SNBP tetap gratis dipakai tanpa login.
        </p>
        <div class="btn-row">
          <a :href="urlKatalog" target="_blank" rel="noopener" class="btn primary">Buka katalog Lynk.id</a>
          <NuxtLink to="/" class="btn ghost">Buka Asesmen Mandiri</NuxtLink>
          <a
            v-if="cfg.links.komunitas"
            :href="cfg.links.komunitas"
            target="_blank"
            rel="noopener"
            class="btn ghost"
          >
            Tanya di komunitas
          </a>
        </div>
      </section>

      <section class="card">
        <span class="section-tag">Pertanyaan umum</span>
        <h2>Sebelum memutuskan</h2>
        <div class="ebook-faq">
          <details v-for="(faq, idx) in FAQ_EBOOK" :key="idx">
            <summary>{{ faq.tanya }}</summary>
            <p class="help" style="margin-top:8px">{{ faq.jawab }}</p>
          </details>
        </div>
      </section>
    </main>

    <footer class="kaki">
      Seluruh panduan ini disusun sebagai bahan pertimbangan dan persiapan belajar, bukan jaminan lolos seleksi resmi SNPMB maupun PTN.
    </footer>
  </div>
</template>
