// Hitung peluang secara gratis untuk 1 sampai 3 prodi tanpa login.
// Rumus skor tetap berjalan di server; dibatasi ringan per IP agar tidak disalahgunakan.
import type { H3Event } from "h3";
import { jumlahProdi } from "#shared/utils/opsi";

const MAKS_PRODI = 3;
const ember = new Map<string, { n: number; reset: number }>();

function galat(statusCode: number, kode: string, pesan: string) {
  return createError({ statusCode, message: pesan, data: { kode } });
}

function batasi(event: H3Event, maks: number, detik: number) {
  const ip = getRequestIP(event, { xForwardedFor: true }) || "?";
  const now = Date.now();
  const e = ember.get(ip);
  if (!e || e.reset < now) ember.set(ip, { n: 1, reset: now + detik * 1000 });
  else if (++e.n > maks) throw galat(429, "RATE_LIMIT", "Terlalu banyak permintaan. Coba lagi sebentar lagi.");
  if (ember.size > 5000) for (const [k, v] of ember) if (v.reset < now) ember.delete(k);
}

export default defineEventHandler(async event => {
  batasi(event, 40, 60);
  const body = await readBody(event);
  const a = body?.answers || {};
  const n = jumlahProdi(a);
  if (n > MAKS_PRODI) throw galat(400, "INVALID_INPUT", `Maksimal ${MAKS_PRODI} prodi.`);
  const err = validasiJawaban(a, n);
  if (err) throw galat(400, "INVALID_INPUT", err);

  const results = Array.from({ length: n }, (_, i) => hitung(a, i));
  return { ok: true, results };
});
