import { el, muat, simpan, STATUS, formatRupiah } from "./utils.js";

const form = document.querySelector("#form-lacak");
const hasil = document.querySelector("#hasil-lacak");
const riwayat = document.querySelector("#riwayat");

function tampil(kode) {
  const semua = muat("ss_orders", []);
  const p = semua.find((o) => o.kode === kode.trim().toUpperCase());
  if (!p) {
    hasil.replaceChildren(el("p", "status status--error", "Kode tidak ditemukan di perangkat ini. Periksa kembali kodenya."));
    return;
  }
  const akhir = p.status >= STATUS.length - 1;
  const ol = el("ol", "tahap");
  STATUS.forEach((s, i) => {
    const li = el("li", i < p.status || akhir ? "selesai" : i === p.status ? "sekarang" : "", s);
    if (i === p.status && !akhir) li.setAttribute("aria-current", "step");
    ol.append(li);
  });
  const ringkas = `${p.nama} · ${p.items.map((i) => `${i.nama} ×${i.qty}`).join(", ")} · ${formatRupiah(p.total)}`;
  const isi = [el("p", "hint", `${p.kode} — ${ringkas}`), ol];
  if (!akhir) {
    const b = el("button", "btn btn--garis", "Simulasikan tahap berikutnya (demo admin)");
    b.type = "button";
    b.addEventListener("click", () => {
      p.status += 1;
      simpan("ss_orders", semua);
      tampil(p.kode);
    });
    isi.push(b);
  }
  hasil.replaceChildren(...isi);
}

function buatRiwayat() {
  const daftar = muat("ss_orders", []).slice(0, 5);
  riwayat.replaceChildren(
    ...daftar.map((o) => {
      const b = el("button", "chip", o.kode);
      b.type = "button";
      b.addEventListener("click", () => { form.kode.value = o.kode; tampil(o.kode); });
      return b;
    })
  );
  riwayat.hidden = daftar.length === 0;
}

form.addEventListener("submit", (e) => { e.preventDefault(); tampil(form.kode.value); });
window.addEventListener("pesanan-baru", (e) => { buatRiwayat(); form.kode.value = e.detail; tampil(e.detail); });
buatRiwayat();
