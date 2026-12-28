<script setup lang="ts">
// Formulir bertahap. Semua pilihan 1–3 prodi terbuka gratis tanpa login.
import { OPT, jumlahProdi, type Jawaban } from "#shared/utils/opsi";
import { buatLangkah, type Item } from "~/utils/langkah";

const props = defineProps<{ jawaban: Jawaban; mulaiDi?: string; sibuk?: boolean; pesanGalat?: string }>();
const emit = defineEmits<{ selesai: [] }>();
const cfg = useRuntimeConfig().public;
const LANGKAH = buatLangkah(cfg.links);
const a = props.jawaban;

const teks = reactive<Record<string, string>>({});
const salah = ref<string[]>([]);
const galat = ref("");
const idx = ref(0);

const terlihat = computed(() => LANGKAH.filter(s => !s.show || s.show(a)));
const langkah = computed(() => terlihat.value[Math.min(idx.value, terlihat.value.length - 1)]!);
const item = computed(() => langkah.value.items.filter(it => !it.show || it.show(a)));
const semuaIsian = computed(() => item.value.every(it => it.type !== "choice"));
const terakhir = computed(() => idx.value >= terlihat.value.length - 1);
const judul = computed(() => (typeof langkah.value.title === "function" ? langkah.value.title(a) : langkah.value.title));
const tag = computed(() => (langkah.value.prodi !== undefined ? `${langkah.value.tag} dari ${jumlahProdi(a)}` : langkah.value.tag));
const persen = computed(() => (idx.value / terlihat.value.length) * 100);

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
  const v = parseFloat(String(s).trim().replace(/\s/g, "").replace(",", "."));
  return isNaN(v) ? null : v;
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
          <label v-else class="f">
            <span>{{ it.label }} <small v-if="it.optional">(opsional)</small> <small v-if="it.small">{{ it.small }}</small></span>
            <input v-model="teks[it.k]" type="text" autocomplete="off" :placeholder="it.ph"
                   :class="{ num: it.type === 'num', invalid: salah.includes(it.k) }" :inputmode="it.type === 'num' ? 'decimal' : undefined">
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
