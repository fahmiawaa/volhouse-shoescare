export const NOMOR_WA = "6281234567890"; // placeholder: ganti dengan nomor WhatsApp usaha
export const STATUS = ["Diterima", "Dicuci", "Dikeringkan", "Quality check", "Siap diambil"];

export const formatRupiah = (angka) => "Rp" + angka.toLocaleString("id-ID");

export function formatPesan({ nama, kode, items, total, jenis, metode, alamat, tanggal, catatan }) {
  const daftar = items.map((i) => `${i.nama} x${i.qty}`).join(", ");
  const lokasi = metode === "jemput" ? `Jemput di ${alamat}` : "Antar sendiri ke outlet";
  return `Halo Bintang Sepatu, saya ${nama} (kode ${kode}). Pesanan: ${daftar}. Total ${formatRupiah(total)}. Jenis sepatu: ${jenis}. ${lokasi}, tanggal ${tanggal}. Catatan: ${catatan || "-"}`;
}

export function el(tag, className, teks = "") {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (teks) node.textContent = teks;
  return node;
}

export const buatKode = () => "BS-" + Math.random().toString(36).slice(2, 6).toUpperCase();
export function simpan(kunci, nilai) { try { localStorage.setItem(kunci, JSON.stringify(nilai)); } catch {} }
export function muat(kunci, awal) { try { return JSON.parse(localStorage.getItem(kunci)) ?? awal; } catch { return awal; } }
