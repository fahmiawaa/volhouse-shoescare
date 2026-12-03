import { formatPesan, el, simpan, muat, NOMOR_WA, buatKode } from "./utils.js";
import { rincian, kosongkan } from "./state.js";

const form = document.querySelector("#form-kontak");
const statusForm = document.querySelector("#status-form");
const wrapAlamat = document.querySelector("#wrap-alamat");
const hariIni = new Date().toISOString().slice(0, 10);
form.tanggal.min = hariIni;

const aturan = {
  nama: (d) => d.nama.trim().length >= 3 || "Nama minimal 3 karakter.",
  wa: (d) => /^(\+?62|0)8\d{7,12}$/.test(d.wa.replace(/[\s-]/g, "")) || "Nomor WhatsApp tidak valid (contoh 081234567890).",
  jenis: (d) => d.jenis !== "" || "Pilih jenis sepatu.",
  tanggal: (d) => (d.tanggal && d.tanggal >= hariIni) || "Pilih tanggal antar/jemput mulai hari ini.",
  alamat: (d) => d.metode !== "jemput" || d.alamat.trim().length >= 10 || "Alamat jemput minimal 10 karakter.",
  setuju: (d) => d.setuju || "Centang persetujuan sebelum mengirim.",
};

function tampilkan(isi, tipe) {
  statusForm.className = `status status--${tipe}`;
  statusForm.dataset.state = tipe;
  statusForm.replaceChildren(isi);
}

form.addEventListener("change", () => { wrapAlamat.hidden = form.metode.value !== "jemput"; });

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const d = {
    nama: form.nama.value, wa: form.wa.value, jenis: form.jenis.value, tanggal: form.tanggal.value,
    metode: form.metode.value, alamat: form.alamat.value, catatan: form.catatan.value.trim(), setuju: form.setuju.checked,
  };
  const galat = Object.entries(aturan).map(([k, cek]) => {
    const hasil = cek(d);
    form[k].setAttribute("aria-invalid", String(hasil !== true));
    return hasil;
  }).filter((h) => h !== true);

  const { baris, total, hari } = rincian();
  if (!baris.length) galat.unshift("Pilih minimal satu layanan di bagian Layanan.");
  if (galat.length) return tampilkan(el("span", "", galat.join(" ")), "error");

  const kode = buatKode();
  const items = baris.map((b) => ({ nama: b.s.nama, qty: b.qty, harga: b.s.harga }));
  simpan("ss_orders", [{ kode, ...d, items, total, hari, status: 0, dibuat: Date.now() }, ...muat("ss_orders", [])]);

  const wa = el("a", "btn btn--lime", "Kirim ke WhatsApp");
  wa.href = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(formatPesan({ ...d, kode, items, total }))}`;
  wa.target = "_blank";
  wa.rel = "noopener";
  const kotak = el("span", "", `Pesanan tersimpan dengan kode ${kode}. Simpan kodenya untuk melacak status. `);
  kotak.append(wa);
  tampilkan(kotak, "success");

  kosongkan();
  form.reset();
  wrapAlamat.hidden = true;
  window.dispatchEvent(new CustomEvent("pesanan-baru", { detail: kode }));
});
