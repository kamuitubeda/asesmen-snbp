<script setup lang="ts">
// Alur utama tanpa login: langsung isi formulir → hasil perbandingan 1–3 prodi → bacaan pendamping.
import type { HasilProdi, Jawaban } from "#shared/utils/opsi";

type Layar = "form" | "hasil";
const layar = ref<Layar>("form");
const jawaban = reactive<Jawaban>({});
const hasil = ref<HasilProdi[]>([]);
const mulaiDi = ref<string | undefined>();
const kunciForm = ref(0);
const sibuk = ref(false);
const galatSkor = ref("");

const atas = () => window.scrollTo({ top: 0 });

function mulai(di?: string) {
  mulaiDi.value = di;
  galatSkor.value = "";
  kunciForm.value++;
  layar.value = "form";
  atas();
}

async function hitungSkor() {
  sibuk.value = true;
  galatSkor.value = "";
  const kirim: Jawaban = {};
  for (const [k, v] of Object.entries(jawaban)) if (v !== undefined) kirim[k] = v;
  const r = await panggil<{ results: HasilProdi[] }>("/api/skor", { answers: kirim });
  sibuk.value = false;
  if (!r.ok) {
    galatSkor.value = r.pesan;
    return;
  }
  hasil.value = r.results;
  layar.value = "hasil";
  atas();
}

function ulangDariAwal() {
  for (const k of Object.keys(jawaban)) delete jawaban[k];
  mulai();
}
</script>

<template>
  <div class="wrap">
    <nav class="topnav" aria-label="Navigasi utama">
      <NuxtLink to="/" class="topnav-brand">Asesmen SNBP</NuxtLink>
      <div class="topnav-links">
        <NuxtLink to="/" aria-current="page">Asesmen</NuxtLink>
        <NuxtLink to="/ebook">Panduan &amp; E-book</NuxtLink>
      </div>
    </nav>

    <header class="kepala">
      <span class="eyebrow">SNBP 2027 · Edisi TKA · Gratis</span>
      <h1>Asesmen Mandiri SNBP</h1>
      <p class="lede">Hitung perkiraan peluang lolos SNBP dan bandingkan sampai 3 prodi sekaligus — gratis, langsung pakai tanpa perlu daftar atau login.</p>
    </header>

    <main>
      <FormLangkah
        v-if="layar === 'form'"
        :key="kunciForm"
        :jawaban="jawaban"
        :mulai-di="mulaiDi"
        :sibuk="sibuk"
        :pesan-galat="galatSkor"
        @selesai="hitungSkor"
      />
      <HasilAsesmen
        v-else
        :hasil="hasil"
        :jawaban="jawaban"
        @ubah="mulai('jumlah')"
        @ulang="ulangDariAwal"
      />
    </main>

    <footer class="kaki">Hasil ini perkiraan berdasarkan model skor sederhana, bukan keputusan resmi panitia SNPMB maupun PTN.</footer>
  </div>
</template>
