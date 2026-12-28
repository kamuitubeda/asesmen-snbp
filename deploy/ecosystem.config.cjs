// Konfigurasi PM2: menjalankan aplikasi dan menyalakannya lagi kalau mati.
// Jalankan dari folder proyek: pm2 start deploy/ecosystem.config.cjs
module.exports = {
  apps: [{
    name: "asesmen",
    script: ".output/server/index.mjs",
    node_args: "--env-file=.env",
    instances: 1,
    exec_mode: "fork",
    max_memory_restart: "500M",
    time: true
  }]
};
