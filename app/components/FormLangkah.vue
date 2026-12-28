<script setup lang="ts">
// Formulir bertahap. Semua pilihan 1–3 prodi terbuka gratis tanpa login.
// - Langkah sekolah: autocomplete gabungan Top 1000 UTBK (Zebracross) & SIMT Kemendikdasmen.
// - Langkah PTN & prodi: dropdown pencarian 146 PTN & 5.142 prodi SNBP.
import { OPT, val, jumlahProdi, type Jawaban } from "#shared/utils/opsi";
import { buatLangkah, type Item } from "~/utils/langkah";
import { cariMapelPendukung, type KodeKurikulum } from "~/utils/mapel-pendukung";
import {
  cariSekolah,
  cocokPersisSekolah,
  kategoriRanking,
  peringkatTerbaik,
  labelSumber,
  LABEL_TIDAK_TOP_1000,
  type DataSekolah
} from "~/utils/sekolah";
import { cariPtn, cariDataPtn, cariProdi, cariDetailProdi, inisialPtn, type DataPtn, type ProdiDetail } from "~/utils/ptn";

const props = defineProps<{ jawaban: Jawaban; mulaiDi?: string; sibuk?: boolean; pesanGalat?: string }>();
const emit = defineEmits<{ selesai: [] }>();
const cfg = useRuntimeConfig().public;
const LANGKAH = buatLangkah(cfg.links);
const a = props.jawaban;

const teks = reactive<Record<string, string>>({});
const salah = ref<string[]>([]);
const galat = ref("");
const idx = ref(0);

// State autocomplete sekolah
const saranTerbuka = ref(false);
const sekolahDipilih = ref<DataSekolah | null>(null);
const saranSekolah = computed(() => cariSekolah(teks.sekolah || "", 8));

// State autocomplete PTN & Prodi (per key: ptn0/ptn1/ptn2, prodi0/prodi1/prodi2)
const comboAktif = ref<string | null>(null);

const isPtnField = (k: string) => /^ptn[0-2]$/.test(k);
const isProdiField = (k: string) => /^prodi[0-2]$/.test(k);
const prodiIdxOf = (k: string) => Number(k.slice(-1));

function opsiPtn(k: string): DataPtn[] {
  return cariPtn(teks[k] || "", 12);
}

function opsiProdi(k: string): ProdiDetail[] {
  const i = prodiIdxOf(k);
  const namaPtn = teks[`ptn${i}`] || a[`ptn${i}`] || "";
  return cariProdi(namaPtn, teks[k] || "", 15);
}

function ptnDipilihUntuk(i: number): DataPtn | null {
  return cariDataPtn(teks[`ptn${i}`] || a[`ptn${i}`] || "");
}

function detailProdiUntuk(i: number): ProdiDetail | null {
  const namaPtn = teks[`ptn${i}`] || a[`ptn${i}`] || "";
  const namaProdi = teks[`prodi${i}`] || a[`prodi${i}`] || "";
  if (!namaPtn || !namaProdi) return null;
  return cariDetailProdi(namaPtn, namaProdi);
}

// Daftar mata pelajaran pendukung prodi berdasarkan Kepmendikdasmen Nomor 102/M/2025
const kurikulumKode = computed<KodeKurikulum>(() => {
  const kode = val("kurikulum", a.kurikulum);
  return (kode || "merdeka") as KodeKurikulum;
});

const daftarMapelProdi = computed(() => {
  const n = jumlahProdi(a);
  const hasil: { prodi: string; kelompok: string; mapel: string }[] = [];
  for (let i = 0; i < n; i++) {
    const namaProdi = String(a[`prodi${i}`] || "").trim();
    if (!namaProdi) continue;
    const info = cariMapelPendukung(namaProdi, kurikulumKode.value);
    hasil.push({ prodi: namaProdi, kelompok: info.kelompok, mapel: info.mapel });
  }
  return hasil;
});

const labelMapelDinamis = computed(() => {
  const list = daftarMapelProdi.value;
  if (!list.length) return "Rata-rata mapel pendukung prodi";
  const unik = [...new Set(list.map(x => x.mapel))];
  if (unik.length === 1) return `Rata-rata mapel pendukung (${unik[0]})`;
  return "Rata-rata mapel pendukung prodi pilihanmu";
});

function formatKoma(x: number): string {
  return String(x).replace(".", ",");
}

function pilihPtn(k: string, ptn: DataPtn) {
  const i = prodiIdxOf(k);
  const berubah = teks[k] !== ptn.n;
  teks[k] = ptn.n;
  a[k] = ptn.n;
  if (berubah) {
    // Kosongkan prodi & prediksi jika tidak ada di kampus baru
    const prodiLama = teks[`prodi${i}`] || "";
    if (prodiLama && !ptn.p.some(t => t[0] === prodiLama)) {
      teks[`prodi${i}`] = "";
      a[`prodi${i}`] = "";
      teks[`predRapor${i}`] = "";
      a[`predRapor${i}`] = undefined;
      teks[`predMapel${i}`] = "";
      a[`predMapel${i}`] = undefined;
    }
  }
  comboAktif.value = null;
  salah.value = salah.value.filter(x => x !== k);
}

function pilihProdi(k: string, prodi: ProdiDetail) {
  const i = prodiIdxOf(k);
  teks[k] = prodi.nama;
  a[k] = prodi.nama;
  // Isi otomatis prediksi nilai rapor & mapel pendukung dari data peminat/daya tampung/klaster
  teks[`predRapor${i}`] = formatKoma(prodi.predRapor);
  a[`predRapor${i}`] = prodi.predRapor;
  teks[`predMapel${i}`] = formatKoma(prodi.predMapel);
  a[`predMapel${i}`] = prodi.predMapel;
  comboAktif.value = null;
  salah.value = salah.value.filter(x => x !== k && x !== `predRapor${i}` && x !== `predMapel${i}`);
}

function tutupComboTertunda() {
  setTimeout(() => { comboAktif.value = null; }, 160);
}

const terlihat = computed(() => LANGKAH.filter(s => !s.show || s.show(a)));
const langkah = computed(() => terlihat.value[Math.min(idx.value, terlihat.value.length - 1)]!);
const item = computed(() => langkah.value.items.filter(it => !it.show || it.show(a)));
const semuaIsian = computed(() => item.value.every(it => it.type !== "choice"));
const terakhir = computed(() => idx.value >= terlihat.value.length - 1);
const judul = computed(() => (typeof langkah.value.title === "function" ? langkah.value.title(a) : langkah.value.title));
const tag = computed(() => (langkah.value.prodi !== undefined ? `${langkah.value.tag} dari ${jumlahProdi(a)}` : langkah.value.tag));
const persen = computed(() => (idx.value / terlihat.value.length) * 100);

function terapkanSekolah(sek: DataSekolah | null, namaTeks: string) {
  sekolahDipilih.value = sek;
  a.sekolah = namaTeks;
  if (sek) {
    const rank = peringkatTerbaik(sek);
    a.ranking = kategoriRanking(rank);
    a.sekolahInfo = `${sek.s} (${labelSumber(sek)})`;
  } else {
    a.ranking = LABEL_TIDAK_TOP_1000;
    a.sekolahInfo = "";
  }
}

function pilihSaran(sek: DataSekolah) {
  teks.sekolah = sek.s;
  terapkanSekolah(sek, sek.s);
  saranTerbuka.value = false;
  salah.value = salah.value.filter(k => k !== "sekolah");
}

function onInputSekolah() {
  saranTerbuka.value = true;
  if (sekolahDipilih.value && sekolahDipilih.value.s !== teks.sekolah) {
    sekolahDipilih.value = null;
  }
}

function tutupSaranTertunda() {
  setTimeout(() => { saranTerbuka.value = false; }, 160);
}

function isiTeks() {
  for (const it of item.value) {
    if (it.type === "choice") continue;
    const v = a[it.k];
    teks[it.k] = v === undefined || v === null ? "" : typeof v === "number" ? String(v).replace(".", ",") : String(v);
  }
}

watch(langkah, async () => {
  isiTeks();
  salah.value = [];
  galat.value = "";
  saranTerbuka.value = false;
  comboAktif.value = null;
  await nextTick();
  if (semuaIsian.value) (document.querySelector("#formLangkah input[type=text]") as HTMLInputElement | null)?.focus();
}, { immediate: true });

onMounted(() => {
  if (props.mulaiDi) {
    const i = terlihat.value.findIndex(s => s.id === props.mulaiDi);
    if (i >= 0) idx.value = i;
  }
});

function pilih(it: Item, lbl: string) {
  a[it.k] = lbl;
  salah.value = salah.value.filter(k => k !== it.k);
  if (item.value.length === 1) setTimeout(lanjut, 180);
}

function angka(s: string): number | null {
  const bersih = String(s).trim().replace(/\s/g, "").replace(",", ".");
  if (!/^\d+(\.\d+)?$/.test(bersih)) return null;
  const v = Number(bersih);
  return Number.isFinite(v) ? v : null;
}

// Blokir tombol selain angka (dan satu pemisah desimal , atau .) pada input angka
function onKeyAngka(e: KeyboardEvent) {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const izinkan = ["Backspace", "Delete", "Tab", "Escape", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
  if (izinkan.includes(e.key)) return;
  if (/^[0-9]$/.test(e.key)) return;
  if ((e.key === "," || e.key === ".") && !(e.target as HTMLInputElement).value.match(/[.,]/)) return;
  e.preventDefault();
}

// Bersihkan karakter selain angka (termasuk saat paste) dan batasi satu pemisah desimal
function onInputAngka(it: Item, e: Event) {
  const el = e.target as HTMLInputElement;
  let val = el.value.replace(/[^0-9.,]/g, "");
  const firstSep = val.search(/[.,]/);
  if (firstSep !== -1) {
    const head = val.slice(0, firstSep + 1);
    const tail = val.slice(firstSep + 1).replace(/[.,]/g, "");
    val = head + tail;
  }
  teks[it.k] = val;
  el.value = val;

  // Beri umpan balik langsung bila angka di luar rentang (mis. TKA < 200 atau > 800)
  if (val !== "") {
    const num = angka(val);
    if (num !== null && it.min !== undefined && it.max !== undefined) {
      const diLuar = (num > it.max) || (num < it.min && val.length >= String(it.min).length);
      if (diLuar) {
        salah.value = [...new Set([...salah.value, it.k])];
        galat.value = `${it.label} harus antara ${it.min}–${it.max}.`;
      } else {
        salah.value = salah.value.filter(k => k !== it.k);
        if (galat.value.startsWith(it.label)) galat.value = "";
      }
    }
  } else {
    salah.value = salah.value.filter(k => k !== it.k);
  }
}

function kumpulkan(validasi: boolean): boolean {
  const pesan: string[] = [];
  const bad: string[] = [];
  for (const it of item.value) {
    if (it.type === "choice") {
      if (validasi && !a[it.k]) { pesan.push(it.label ? `Jawab dulu: ${it.label}` : "Pilih salah satu jawaban dulu."); bad.push(it.k); }
      continue;
    }
    const raw = String(teks[it.k] ?? "").trim();
    if (it.type === "num") {
      const v = angka(raw);
      if (v === null || v < it.min! || v > it.max!) {
        if (validasi) { pesan.push(`${it.label} harus angka ${it.min}–${it.max}.`); bad.push(it.k); }
        a[it.k] = raw === "" ? undefined : v ?? undefined;
      } else a[it.k] = v;
    } else {
      a[it.k] = raw;
      if (it.k === "sekolah" && raw) {
        const cocok = sekolahDipilih.value && sekolahDipilih.value.s === raw
          ? sekolahDipilih.value
          : cocokPersisSekolah(raw);
        terapkanSekolah(cocok, cocok ? cocok.s : raw);
      }
      if (validasi && !raw && !it.optional) { pesan.push(`${it.label} belum diisi.`); bad.push(it.k); }
    }
  }
  if (validasi && !pesan.length && langkah.value.id === "nilai" && a.kkm >= Math.min(a.rapor, a.mapel)) {
    pesan.push("KKM seharusnya lebih kecil dari rata-rata nilaimu. Cek lagi angkanya.");
    bad.push("kkm");
  }
  salah.value = bad;
  galat.value = pesan[0] ?? "";
  return !pesan.length;
}

function lanjut() {
  if (props.sibuk || !kumpulkan(true)) return;
  if (!terakhir.value) { idx.value++; window.scrollTo({ top: 0 }); }
  else emit("selesai");
}
function kembali() { kumpulkan(false); idx.value--; window.scrollTo({ top: 0 }); }
</script>

<template>
  <div class="tumpuk">
    <div class="progress"><div class="bar"><i :style="{ width: persen + '%' }" /></div><span>{{ idx + 1 }} / {{ terlihat.length }}</span></div>
    <form id="formLangkah" class="card" novalidate @submit.prevent="lanjut">
      <span class="section-tag">{{ tag }}</span>
      <h2>{{ judul }}</h2>
      <!-- teks bantuan berasal dari langkah.ts (bukan dari pengguna) -->
      <p v-if="langkah.help" class="help" v-html="langkah.help" />

      <div v-if="langkah.id === 'ranking' && a.sekolah" class="school-detect" :class="a.sekolahInfo ? 'is-found' : 'is-none'">
        <template v-if="a.sekolahInfo">
          Terdeteksi dari data Top 1000: <b>{{ a.sekolahInfo }}</b> → otomatis dipilih <b>{{ a.ranking }}</b>.
        </template>
        <template v-else>
          <b>{{ a.sekolah }}</b> tidak ditemukan di daftar Top 1000 UTBK 2022 / SIMT → otomatis dipilih <b>{{ LABEL_TIDAK_TOP_1000 }}</b>.
        </template>
      </div>

      <div v-if="langkah.id === 'nilai' && daftarMapelProdi.length" class="school-detect is-found">
        <b>Mapel pendukung ({{ a.kurikulum || "Kurikulum Merdeka" }}):</b>
        <ul style="margin:6px 0 0;padding-left:18px;display:grid;gap:4px">
          <li v-for="(mp, mi) in daftarMapelProdi" :key="mi">
            <b>{{ mp.prodi }}</b>: {{ mp.mapel }}
          </li>
        </ul>
      </div>

      <div :class="semuaIsian ? ['fields', langkah.cls] : 'items'">
        <template v-for="it in item" :key="it.k">
          <fieldset v-if="it.type === 'choice'" :class="{ invalid: salah.includes(it.k) }">
            <legend v-if="it.label">{{ it.label }}</legend>
            <div class="options" :class="{ inline: it.inline }" role="radiogroup">
              <label v-for="([lbl]) in OPT[it.opt!]" :key="String(lbl)" class="opt" :class="{ on: a[it.k] === lbl }">
                <input type="radio" :name="it.k" :value="lbl" :checked="a[it.k] === lbl" @change="pilih(it, String(lbl))">
                <span class="dot" /><span>{{ lbl }}</span>
              </label>
            </div>
          </fieldset>

          <!-- Autocomplete Sekolah -->
          <div v-else-if="it.k === 'sekolah'" class="school-picker">
            <label class="f">
              <span>{{ it.label }}</span>
              <input
                v-model="teks[it.k]"
                type="text"
                autocomplete="off"
                :placeholder="it.ph"
                :class="{ invalid: salah.includes(it.k) }"
                role="combobox"
                aria-autocomplete="list"
                :aria-expanded="saranTerbuka && saranSekolah.length > 0"
                @input="onInputSekolah"
                @focus="saranTerbuka = true"
                @blur="tutupSaranTertunda"
              >
            </label>

            <ul v-if="saranTerbuka && saranSekolah.length" class="school-list" role="listbox">
              <li
                v-for="sek in saranSekolah"
                :key="sek.n"
                role="option"
                class="school-item"
                @mousedown.prevent="pilihSaran(sek)"
              >
                <div class="school-name">{{ sek.s }}</div>
                <div class="school-sub">
                  <span>NPSN {{ sek.n }}</span>
                  <span v-if="sek.p"> · {{ sek.p }}</span>
                  <span class="school-rank"> · {{ labelSumber(sek) }}</span>
                </div>
              </li>
            </ul>

            <p v-if="sekolahDipilih" class="school-detect is-found">
              Ditemukan di Top 1000 (<b>{{ labelSumber(sekolahDipilih) }}</b>). Ranking otomatis: <b>{{ kategoriRanking(peringkatTerbaik(sekolahDipilih)) }}</b>.
            </p>
            <p v-else-if="String(teks.sekolah || '').trim().length >= 3 && !saranSekolah.length" class="school-detect is-none">
              Tidak ditemukan di daftar Top 1000 UTBK 2022 / SIMT. Ranking otomatis: <b>{{ LABEL_TIDAK_TOP_1000 }}</b>.
            </p>
          </div>

          <!-- Autocomplete PTN -->
          <div v-else-if="isPtnField(it.k)" class="school-picker combo-span">
            <label class="f">
              <span>{{ it.label }}</span>
              <input
                v-model="teks[it.k]"
                type="text"
                autocomplete="off"
                placeholder="Cari kampus (mis. UGM, UI, ITB, Universitas...)"
                :class="{ invalid: salah.includes(it.k) }"
                role="combobox"
                aria-autocomplete="list"
                :aria-expanded="comboAktif === it.k && opsiPtn(it.k).length > 0"
                @input="comboAktif = it.k"
                @focus="comboAktif = it.k"
                @blur="tutupComboTertunda"
              >
            </label>
            <ul v-if="comboAktif === it.k && opsiPtn(it.k).length" class="school-list" role="listbox">
              <li
                v-for="ptn in opsiPtn(it.k)"
                :key="ptn.n"
                role="option"
                class="school-item ptn-item"
                @mousedown.prevent="pilihPtn(it.k, ptn)"
              >
                <img v-if="ptn.l" :src="ptn.l" alt="" class="ptn-logo" loading="lazy">
                <span v-else class="ptn-logo ptn-logo-fallback" aria-hidden="true">{{ inisialPtn(ptn.n) }}</span>
                <div class="ptn-info">
                  <div class="school-name">{{ ptn.n }}</div>
                  <div class="school-sub">Klaster {{ ptn.k }} · {{ ptn.p.length }} prodi tersedia</div>
                </div>
              </li>
            </ul>
          </div>

          <!-- Autocomplete Prodi (terfilter oleh PTN terpilih) -->
          <div v-else-if="isProdiField(it.k)" class="school-picker combo-span">
            <label class="f">
              <span>{{ it.label }} <small v-if="ptnDipilihUntuk(prodiIdxOf(it.k))">({{ ptnDipilihUntuk(prodiIdxOf(it.k))!.p.length }} prodi)</small></span>
              <input
                v-model="teks[it.k]"
                type="text"
                autocomplete="off"
                :placeholder="ptnDipilihUntuk(prodiIdxOf(it.k)) ? 'Cari prodi di kampus ini...' : 'Pilih PTN dulu'"
                :class="{ invalid: salah.includes(it.k) }"
                role="combobox"
                aria-autocomplete="list"
                :aria-expanded="comboAktif === it.k && opsiProdi(it.k).length > 0"
                @input="comboAktif = it.k"
                @focus="comboAktif = it.k"
                @blur="tutupComboTertunda"
              >
            </label>
            <ul v-if="comboAktif === it.k && opsiProdi(it.k).length" class="school-list" role="listbox">
              <li
                v-for="prodi in opsiProdi(it.k)"
                :key="prodi.nama"
                role="option"
                class="school-item"
                @mousedown.prevent="pilihProdi(it.k, prodi)"
              >
                <div class="school-name">{{ prodi.nama }}</div>
                <div class="school-sub">
                  <span>Pred. Rapor {{ formatKoma(prodi.predRapor) }}</span>
                  <span v-if="prodi.dayaTampung > 0"> · DT {{ prodi.dayaTampung }}</span>
                  <span v-if="prodi.peminat > 0"> · Peminat {{ prodi.peminat }}</span>
                  <span v-if="prodi.peluang > 0" class="school-rank"> · {{ formatKoma(prodi.peluang) }}%</span>
                </div>
              </li>
            </ul>
            <p v-else-if="comboAktif === it.k && !ptnDipilihUntuk(prodiIdxOf(it.k))" class="note">
              Pilih nama PTN dari daftar di atas supaya daftar prodinya muncul otomatis.
            </p>
            <p v-if="detailProdiUntuk(prodiIdxOf(it.k))" class="school-detect is-found">
              Prediksi otomatis terisi dari data
              <template v-if="detailProdiUntuk(prodiIdxOf(it.k))!.peminat > 0">
                (DT <b>{{ detailProdiUntuk(prodiIdxOf(it.k))!.dayaTampung }}</b>,
                peminat <b>{{ detailProdiUntuk(prodiIdxOf(it.k))!.peminat }}</b>,
                keketatan <b>{{ formatKoma(detailProdiUntuk(prodiIdxOf(it.k))!.peluang) }}%</b>,
                Klaster <b>{{ ptnDipilihUntuk(prodiIdxOf(it.k))?.k }}</b>).
              </template>
              <template v-else>
                (Klaster <b>{{ ptnDipilihUntuk(prodiIdxOf(it.k))?.k }}</b>).
              </template>
              Nilai prediksi di bawah tetap bisa kamu sesuaikan manual.
            </p>
          </div>

          <label v-else class="f">
            <span>{{ it.k === 'mapel' ? labelMapelDinamis : it.label }} <small v-if="it.optional">(opsional)</small> <small v-if="it.small">{{ it.small }}</small></span>
            <input
              v-model="teks[it.k]"
              type="text"
              autocomplete="off"
              :placeholder="it.ph"
              :class="{ num: it.type === 'num', invalid: salah.includes(it.k) }"
              :inputmode="it.type === 'num' ? 'decimal' : undefined"
              @keydown="it.type === 'num' ? onKeyAngka($event) : undefined"
              @input="it.type === 'num' ? onInputAngka(it, $event) : undefined"
            >
          </label>
        </template>
      </div>

      <p v-if="galat || pesanGalat" class="err" role="alert">{{ galat || pesanGalat }}</p>
      <div class="nav">
        <button v-if="idx > 0" type="button" class="ghost" @click="kembali">Kembali</button><span v-else />
        <button type="submit" class="primary" :disabled="sibuk">{{ sibuk ? "Menghitung…" : terakhir ? "Lihat hasil" : "Lanjut" }}</button>
      </div>
    </form>
  </div>
</template>
