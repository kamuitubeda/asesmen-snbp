// Panggil API dan kembalikan bentuk yang seragam: { ok: true, ...data } atau { ok: false, kode, pesan }.
export type Gagal = { ok: false; kode: string; pesan: string };

export async function panggil<T = Record<string, any>>(url: string, body?: unknown): Promise<({ ok: true } & T) | Gagal> {
  try {
    const data = await $fetch<T>(url, body === undefined ? {} : { method: "POST", body: body as any });
    return { ok: true, ...(data as any) };
  } catch (e: any) {
    const kode = e?.data?.data?.kode || (e?.statusCode ? "SERVER" : "NETWORK");
    const pesan = e?.data?.data?.kode && e?.data?.message
      ? e.data.message
      : kode === "NETWORK" ? "Tidak bisa terhubung ke server. Periksa koneksi internetmu lalu coba lagi."
      : "Terjadi kesalahan di server. Coba lagi sebentar lagi.";
    return { ok: false, kode, pesan };
  }
}

export const bulat2 = (x: number) => Math.round(x * 100) / 100;
export const fmt = (x: number) => bulat2(x).toLocaleString("id-ID", { maximumFractionDigits: 2 });
export const tgl = (iso: string | Date | null | undefined) =>
  iso ? new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) : "—";
export const tglJam = (iso: string | Date | null | undefined) =>
  iso ? new Date(iso).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "—";
