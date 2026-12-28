<script setup lang="ts">
// Halaman hasil: perbandingan 1–3 prodi, profil bersama, analisis per prodi, dan rekomendasi bacaan lembut.
import type { HasilProdi, Jawaban } from "#shared/utils/opsi";
import { TIERS, tierOf, profil, analisisProdi, penggerak } from "~/utils/analisis";
import { KATALOG_EBOOK } from "~/utils/ebook";

const props = defineProps<{ hasil: HasilProdi[]; jawaban: Jawaban }>();
const emit = defineEmits<{ ubah: []; ulang: [] }>();
const cfg = useRuntimeConfig().public;
const a = props.jawaban;
const tab = ref(0);

const nP = computed(() => props.hasil.length);
const urut = computed(() => [...props.hasil].sort((x, y) => y.P - x.P));
const terbaik = computed(() => urut.value[0]!);
// Urutkan kartu perbandingan dari peluang tertinggi ke terendah agar mudah dibaca di mobile
const kartu = computed(() => urut.value.map((r, idx) => ({ r, t: TIERS[tierOf(r.P)]!, g: penggerak(r), rank: idx + 1 })));
const prof = computed(() => profil(a, props.hasil[0]!));

const ringkasan = computed(() => {
  const s: string[] = [];
  const n = nP.value, best = terbaik.value;
  if (n > 1) {
    s.push(`Peluang terbesarmu ada di <b>${esc(a["prodi" + best.i])}</b> (${Math.round(best.P)}%).`);
    const aman = props.hasil.filter(r => r.P > 50).length;
    if (aman === 0) s.push("Semua pilihanmu masih di bawah 50%. Sebelum mendaftar, pertimbangkan menambah satu pilihan yang lebih aman.");
    else if (aman < n) s.push(`${aman} dari ${n} pilihan sudah di atas 50%. Pilihan lainnya masih berisiko.`);
    else s.push("Semua pilihanmu di atas 50%. Posisimu cukup aman.");
    const jarak = urut.value[0]!.P - urut.value[n - 1]!.P;
    if (jarak >= 15) s.push(`Selisih peluang antarpilihan cukup jauh (${Math.round(jarak)} poin). Perbedaannya terutama datang dari faktor khusus tiap prodi: nilai prediksi, alumni, dan persaingan di sekolahmu.`);
    s.push("Umumnya, taruh prodi yang paling kamu inginkan di pilihan pertama, dan pastikan pilihan berikutnya punya peluang di atas 50% sebagai pengaman. Cek jumlah pilihan dan ketentuan terbaru di laman SNPMB.");
  } else {
    s.push("Kamu baru menghitung satu prodi. Kamu bisa langsung membandingkan 2–3 prodi gratis lewat tombol di bawah.");
  }
  return s;
});

// Rekomendasi bacaan kontekstual berdasarkan hasil (soft-selling, tanpa tekanan)
const rekomendasi = computed(() => {
  const adaAman = props.hasil.some(r => r.P > 60);
  if (adaAman && nP.value > 1) {
    return {
      tag: "Bacaan lanjutan",
      judul: "Menyiapkan langkah dari memilih jurusan sampai kuliah",
      pesan: "Selain menimbang urutan pilihan, banyak calon mahasiswa terbantu ketika memikirkan prospek jurusan dan ritme kuliah sejak awal. Kamu bisa mengintip dua bacaan ini kapan saja.",
      buku: [KATALOG_EBOOK[1]!, KATALOG_EBOOK[2]!]
    };
  }
  return {
    tag: "Bacaan lanjutan",
    judul: "Membaca angka ini dengan lebih tenang",
    pesan: "Skor peluang hanya satu potongan kecil. Kalau kamu ingin melihat konteks data SNBP dan pelajaran penting dalam memilih jurusan, dua buku ini mungkin relevan untukmu.",
    buku: [KATALOG_EBOOK[0]!, KATALOG_EBOOK[2]!]
  };
});

const aktifR = computed(() => props.hasil[Math.min(tab.value, nP.value - 1)]!);
const aktifTi = computed(() => tierOf(aktifR.value.P));
const aktifT = computed(() => TIERS[aktifTi.value]!);
const aktifAn = computed(() => analisisProdi(a, aktifR.value));
const SKALA = ["≤25", "25–50", "50–60", "60–80", ">80"];
const bulat = (x: number) => Math.round(x);

function esc(s: unknown) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
}
</script>

<template>
  <div class="tumpuk">
    <section class="card">
      <span class="section-tag">Hasil untuk {{ a.namaDepan }}</span>
      <h2>{{ nP > 1 ? `Perbandingan ${nP} prodi pilihanmu` : "Peluang di prodi pilihanmu" }}</h2>
      <div class="compare">
        <div v-for="k in kartu" :key="k.r.i" class="pcard" :class="{ best: nP > 1 && k.r === terbaik }" :style="{ '--tier': k.t.color }">
          <div class="pcard-head">
            <span v-if="nP > 1" class="rank">{{ k.r === terbaik ? "Peluang tertinggi" : `Urutan peluang ke-${k.rank}` }}</span>
            <span class="pill">{{ k.t.name }}</span>
          </div>
          <div class="pcard-top">
            <div class="gauge sm" :style="{ '--p': bulat(k.r.P) }" role="img" :aria-label="`Peluang ${bulat(k.r.P)} persen`"><b>{{ bulat(k.r.P) }}<small>%</small></b></div>
            <div class="pcard-title">
              <h3>{{ a["prodi" + k.r.i] }}</h3>
              <div class="ptn">{{ a["ptn" + k.r.i] }}</div>
            </div>
          </div>
          <ul class="drivers">
            <li v-if="k.g.up"><b>Pendorong:</b> {{ k.g.up.label }} (+{{ fmt(k.g.up.eff!) }})</li>
            <li v-if="k.g.down"><b>Penahan:</b> {{ k.g.down.label }} (−{{ fmt(-k.g.down.eff!) }})</li>
            <li v-else><b>Penahan:</b> tidak ada yang berarti</li>
          </ul>
        </div>
      </div>
      <!-- ringkasan disusun dari teks tetap; nama prodi sudah di-escape -->
      <div class="summary"><p v-for="(p, i) in ringkasan" :key="i" v-html="p" /></div>
      <div class="nav">
        <button class="primary" @click="emit('ubah')">{{ nP > 1 ? "Ubah pilihan prodi" : "Bandingkan sampai 3 prodi" }}</button>
        <button class="ghost" @click="emit('ulang')">Isi ulang dari awal</button>
      </div>
    </section>

    <section class="card">
      <span class="section-tag">Profil kamu</span>
      <h2>Yang berlaku untuk semua pilihan</h2>
      <p class="help">Faktor ini sama untuk setiap prodi, dan sebagian besar sudah tidak bisa diubah.</p>
      <div class="legend-tone"><span style="--c:var(--good)">Kekuatan</span><span style="--c:var(--warn)">Perlu diperhatikan</span><span style="--c:var(--bad)">Menahan peluang</span></div>
      <ul class="notes"><li v-for="(x, i) in prof" :key="i" :class="x.t"><div><b>{{ x.f }}</b>{{ x.x }}</div></li></ul>
      <!-- peringatan berasal dari server (teks tetap) -->
      <div v-for="(al, i) in hasil[0]!.alerts" :key="i" class="alert" :class="al.cls" v-html="al.html" />
    </section>

    <section class="card">
      <span class="section-tag">Analisis per prodi</span>
      <div v-if="nP > 1" class="tabs" role="tablist">
        <button v-for="r in hasil" :key="r.i" class="tab" role="tab" :aria-selected="tab === r.i" @click="tab = r.i">
          {{ a["prodi" + r.i] }}<template v-if="a['ptn' + r.i]"> · {{ a["ptn" + r.i] }}</template>
        </button>
      </div>
      <div class="block" role="tabpanel" :style="{ '--tier': aktifT.color, '--p': bulat(aktifR.P), gap: '18px' }">
        <div class="result-head">
          <div class="gauge" role="img" :aria-label="`Peluang ${bulat(aktifR.P)} persen`"><b>{{ bulat(aktifR.P) }}<small>%</small></b></div>
          <div>
            <span class="tier-name">Peluang {{ aktifT.name }}</span>
            <h2>{{ aktifT.head(a.namaDepan) }}</h2>
            <p class="help">{{ a["prodi" + aktifR.i] }} · {{ a["ptn" + aktifR.i] }}</p>
          </div>
        </div>
        <div class="scale" aria-hidden="true"><span v-for="(n, k) in SKALA" :key="n" :class="{ on: 4 - k === aktifTi }">{{ n }}</span></div>
        <div class="verdict"><p v-for="(p, i) in aktifT.body" :key="i">{{ p }}</p></div>
        <div class="block">
          <h3>Membaca hasil di prodi ini</h3>
          <ul class="notes"><li v-for="(x, i) in aktifAn.notes" :key="i" :class="x.t"><div><b>{{ x.f }}</b>{{ x.x }}</div></li></ul>
        </div>
        <div class="block"><h3>Yang masih bisa kamu ubah</h3><ul class="plain"><li v-for="(x, i) in aktifAn.ubah" :key="i">{{ x }}</li></ul></div>
        <div class="block"><h3>Renungkan sebelum memutuskan</h3><div class="reflect"><p v-for="(x, i) in aktifT.reflect" :key="i">{{ x }}</p></div></div>
        <details>
          <summary>Rincian skor</summary>
          <div class="tbl">
            <table class="rincian">
              <thead><tr><th>Komponen</th><th style="text-align:right">Poin</th></tr></thead>
              <tbody>
                <tr v-for="(l, i) in aktifR.log" :key="i">
                  <td>{{ l.label }}<span v-if="l.isNew" class="chip-new">TKA</span><small v-if="l.sub">{{ l.sub }}</small></td>
                  <td class="v">
                    <span v-if="l.f !== undefined" class="mul">× {{ fmt(l.f) }}</span>
                    <template v-else-if="l.d === null">—</template>
                    <span v-else :class="l.d! >= 0 ? 'pos' : 'neg'">{{ l.d! >= 0 ? "+" : "−" }}{{ fmt(Math.abs(l.d!)) }}</span>
                  </td>
                </tr>
                <tr class="total"><td>Perkiraan peluang</td><td class="v">{{ fmt(aktifR.P) }}%</td></tr>
              </tbody>
            </table>
          </div>
          <p class="note" style="margin-top:10px">Poin ditambahkan berurutan dari atas ke bawah. Baris bertanda × mengalikan total sementara saat itu.<template v-if="aktifR.tkaAvg !== null"> Rata-rata TKA kamu {{ fmt(aktifR.tkaAvg) }}.</template></p>
        </details>
      </div>
    </section>

    <section class="card ebook-reco">
      <span class="section-tag">{{ rekomendasi.tag }}</span>
      <h2>{{ rekomendasi.judul }}</h2>
      <p class="help">{{ rekomendasi.pesan }}</p>
      <div class="ebook-reco-list">
        <a v-for="b in rekomendasi.buku" :key="b.id" :href="b.defaultUrl" target="_blank" rel="noopener" class="ebook-reco-item">
          <img :src="b.coverImage" :alt="`Sampul ${b.judul}`" class="ebook-reco-thumb" loading="lazy">
          <div class="ebook-reco-body">
            <span class="ebook-reco-cat">{{ b.kategori }}</span>
            <b>{{ b.judul }}</b>
            <div class="ebook-price-wrap">
              <span v-if="b.hargaCoret" class="price-old">{{ b.hargaCoret }}</span>
              <span class="ebook-reco-price" :class="{ 'price-free': b.harga === 'Gratis' }">{{ b.harga }}</span>
            </div>
          </div>
        </a>
      </div>
      <div class="nav">
        <span class="note">Tidak wajib — asesmen ini tetap gratis kapan saja.</span>
        <NuxtLink to="/ebook" class="btn ghost">Lihat Panduan &amp; E-book</NuxtLink>
      </div>
    </section>

    <p v-if="cfg.links.komunitas" class="help">Gabung <a :href="cfg.links.komunitas" target="_blank" rel="noopener">komunitas kami</a> untuk info terbaru seputar kuliah dan dunia kerja.</p>
  </div>
</template>
