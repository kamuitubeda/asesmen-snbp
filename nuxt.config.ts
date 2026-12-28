// Semua nilai di runtimeConfig.public bisa diganti lewat variabel lingkungan (file .env),
// misalnya public.links.ebookSnbp → NUXT_PUBLIC_LINKS_EBOOK_SNBP.
export default defineNuxtConfig({
  compatibilityDate: "2026-11-01",
  ssr: false,
  devtools: { enabled: false },
  css: ["~/assets/css/main.css"],
  app: {
    head: {
      htmlAttrs: { lang: "id" },
      title: "Asesmen Mandiri SNBP",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
        { name: "description", content: "Hitung perkiraan peluang lolos SNBP untuk 1 sampai 3 prodi secara gratis tanpa login." }
      ],
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" }
      ]
    }
  },
  runtimeConfig: {
    public: {
      links: {
        rankingSekolah: "https://zebracross.id/top-1000-sekolah",
        prediksiProdi: "https://docs.google.com/spreadsheets/d/1dgtJ4e0jSyB0tqA0i17_ExeV6OZMqe5TpGgBjU8me1M/edit#gid=1611660956",
        komunitas: "",
        // Opsional: override link e-book lewat .env jika diperlukan
        katalogLynk: "https://lynk.id/sukseskuliah",
        ebookBedahData: "https://tally.so/r/1WrJBL",
        ebookNaikBus: "https://lynk.id/sukseskuliah/q30nrnvvwm1l",
        ebookEraAi: "https://lynk.id/sukseskuliah/ze7nlqpqw7vl",
        ebookWawancara: "https://lynk.id/sukseskuliah/vpl4ddx1x1vo"
      }
    }
  },
  nitro: {
    preset: "cloudflare-pages"
  }
});
