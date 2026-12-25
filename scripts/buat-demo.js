// Mengubah salinan proyek menjadi "Sortir Demo". Dipakai oleh build-demo.yml; jangan commit hasilnya.
// Pakai: node scripts/buat-demo.js <folder-proyek>
const fs = require('node:fs'), path = require('node:path');
const root = process.argv[2];
if (!root) { console.error('Sebutkan folder proyek, contoh: node scripts/buat-demo.js .'); process.exit(1); }
const file = p => path.join(root, p);

// [teks versi pribadi, teks versi demo] -- semua kemunculan diganti
const GANTI = [
  ['sortirKeuangan.', 'sortirDemo.'],                    // kunci penyimpanan (data, tema, pengingat)
  ["'sortir-keuangan'", "'sortir-keuangan-demo'"],       // penanda cadangan: tidak bisa saling pulihkan
  ['cadangan-sortir-', 'cadangan-demo-'],
  ['transaksi-sortir-', 'transaksi-demo-'],
  ['Sortir Keuangan', 'Sortir Demo'],                    // nama di layar dan notifikasi
  ['.logo,.sbhead .logo{background:#0c2b22}', '.logo,.sbhead .logo{background:#3b1d5e}'],
  ["rx='9' fill='%230c2b22'", "rx='9' fill='%233b1d5e'"],
];
let html = fs.readFileSync(file('www/index.html'), 'utf8');
for (const [lama, baru] of GANTI) {
  // gagal keras bila kode berubah, supaya demo tidak diam-diam memakai identitas pribadi
  if (!html.includes(lama) && !html.includes(baru)) throw new Error('Tidak ditemukan di index.html: ' + lama);
  html = html.split(lama).join(baru);
}
fs.writeFileSync(file('www/index.html'), html);

const cfg = JSON.parse(fs.readFileSync(file('capacitor.config.json'), 'utf8'));
cfg.appId = 'com.sortir.keuangan.demo';
cfg.appName = 'Sortir Demo';
fs.writeFileSync(file('capacitor.config.json'), JSON.stringify(cfg, null, 2) + '\n');

fs.mkdirSync(file('resources/android/res/values'), { recursive: true });
fs.writeFileSync(file('resources/android/res/values/ic_launcher_background.xml'),
  '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#3B1D5E</color>\n</resources>\n');
console.log('Varian demo siap: com.sortir.keuangan.demo');
