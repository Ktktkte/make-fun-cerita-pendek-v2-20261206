// Cerita Pendek Terbaik untuk Animasi AI v2 — "Penjual Hujan Kemarin"
// main.ts: writes one Indonesian short story (700-950 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const story = `Di ujung pasar malam, di antara gerobak sate dan lampu minyak, ada lapak kecil milik Pak Darno. Di atas meja kayu berderet botol-botol kaca, masing-masing berkilau samar dan berlabel tulisan tangan yang gemetar: hujan hari istrinya tertawa, hujan hari layang-layang tersangkut di pohon mangga. Nara berhenti di sana setiap pulang sekolah, menghitung koin di sakunya, sampai suatu sore ia menunjuk satu botol. Tanggal di labelnya sama dengan hari ibunya menari di bawah hujan, sebelum ibu pergi. Malam itu Nara berjalan pulang dengan botol hangat di saku jaketnya. Di halaman rumah, ia membuka tutupnya pelan-pelan. Hujan naik seperti asap, lalu jatuh — hanya di atas halamannya saja, membasahi genteng dan ubin yang retak. Di antara bunyi tetesnya, Nara mendengar tawa ibunya — jelas, hanya beberapa detik. Ia menutup botol itu cepat-cepat, sebelum tetes terakhir jatuh. Di dalamnya masih tersisa seteguk hujan. Untuk besok.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");
