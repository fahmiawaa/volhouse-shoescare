import { ambilJSON } from "./api.js";
import { formatRupiah, el } from "./utils.js";
import { ambil, ubah, onUbah, setKatalog } from "./state.js";

const grid = document.querySelector("#grid-produk");
const statusBox = document.querySelector("#status-galeri");
const filterBox = document.querySelector("#filter");
const cari = document.querySelector("#cari");

let data = [], kategori = "semua", pembaru = [];
onUbah(() => pembaru.forEach((f) => f()));

function aturStatus(pesan, state) {
  statusBox.className = `status status--${state}`;
  statusBox.textContent = pesan;
  statusBox.dataset.state = state;
}

function tombol(teks, kelas, aksi, label) {
  const b = el("button", kelas, teks);
  b.type = "button";
  if (label) b.setAttribute("aria-label", label);
  b.addEventListener("click", aksi);
  return b;
}

function kartuProduk(p) {
  const kartu = el("article", "kartu");
  const gambar = el("img", "kartu__gambar");
  Object.assign(gambar, { src: p.gambar, alt: `Ilustrasi layanan ${p.nama}`, width: 320, height: 200, loading: "lazy" });

  const out = el("output", "kartu__qty");
  const min = tombol("−", "btn btn--ikon", () => ubah(p.id, -1), `Kurangi pasang ${p.nama}`);
  const plus = tombol("+", "btn btn--ikon", () => ubah(p.id, 1), `Tambah pasang ${p.nama}`);
  const tambah = tombol("Tambah ke pesanan", "btn btn--garis", () => { ubah(p.id, 1); plus.focus(); });
  const stepper = el("div", "stepper");
  stepper.append(min, out, plus);

  pembaru.push(() => {
    const q = ambil()[p.id] || 0;
    tambah.hidden = q > 0;
    stepper.hidden = q === 0;
    out.textContent = `${q} pasang`;
    kartu.classList.toggle("kartu--aktif", q > 0);
  });

  kartu.append(
    gambar,
    el("div", "kartu__isi"),
  );
  kartu.lastChild.append(
    el("p", "kartu__kategori", p.kategori),
    el("h3", "kartu__judul", p.nama),
    el("p", "kartu__desk", p.deskripsi),
    el("p", "kartu__meta", `Selesai ±${p.durasi} hari kerja`),
    el("p", "kartu__harga", formatRupiah(p.harga)),
    tambah,
    stepper,
  );
  return kartu;
}

function tampilkan() {
  const q = cari.value.trim().toLowerCase();
  const hasil = data.filter(
    (p) => (kategori === "semua" || p.kategori === kategori) && `${p.nama} ${p.deskripsi}`.toLowerCase().includes(q)
  );
  pembaru = [];
  grid.replaceChildren(...hasil.map(kartuProduk));
  pembaru.forEach((f) => f());
  if (hasil.length) aturStatus(`${hasil.length} layanan ditampilkan.`, "success");
  else aturStatus("Tidak ada layanan yang cocok. Ubah kata kunci atau pilih kategori lain.", "empty");
}

function buatChip() {
  const semua = ["semua", ...new Set(data.map((p) => p.kategori))];
  filterBox.replaceChildren(
    ...semua.map((k) => {
      const b = tombol(k[0].toUpperCase() + k.slice(1), "chip", () => {
        kategori = k;
        buatChip();
        tampilkan();
        filterBox.querySelector('[aria-pressed="true"]').focus();
      });
      b.setAttribute("aria-pressed", String(k === kategori));
      return b;
    })
  );
}

cari.addEventListener("input", () => data.length && tampilkan());

export async function muatGaleri(url = "data/produk.json") {
  aturStatus("Memuat layanan…", "loading");
  statusBox.setAttribute("aria-busy", "true");
  grid.replaceChildren();
  filterBox.replaceChildren();
  data = [];
  try {
    const hasil = await ambilJSON(url);
    if (!Array.isArray(hasil) || hasil.length === 0) {
      aturStatus("Belum ada layanan untuk ditampilkan.", "empty");
      return;
    }
    data = hasil;
    kategori = "semua";
    setKatalog(data);
    buatChip();
    tampilkan();
  } catch (galat) {
    aturStatus(`Gagal memuat data: ${galat.message}. Periksa koneksi lalu coba lagi.`, "error");
  } finally {
    statusBox.setAttribute("aria-busy", "false");
  }
}
