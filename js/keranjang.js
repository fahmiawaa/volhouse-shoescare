import { el, formatRupiah } from "./utils.js";
import { rincian, ubah, onUbah } from "./state.js";

const ring = document.querySelector("#ringkasan");
const bar = document.querySelector("#bar-total");

function render() {
  const { baris, total, hari } = rincian();
  const n = baris.reduce((a, b) => a + b.qty, 0);
  bar.textContent = n ? `${n} pasang · ${formatRupiah(total)} · Lanjut pesan` : "Pilih layanan untuk mulai";

  const judul = el("h3", "", "Ringkasan pesanan");
  if (!baris.length) {
    const p = el("p", "hint", "Belum ada layanan dipilih. ");
    const a = el("a", "", "Pilih layanan");
    a.href = "#layanan";
    p.append(a);
    ring.replaceChildren(judul, p);
    return;
  }
  const ul = el("ul", "baris");
  baris.forEach(({ s, qty }) => {
    const li = el("li");
    const hapus = el("button", "btn-hapus", "Hapus");
    hapus.type = "button";
    hapus.setAttribute("aria-label", `Hapus ${s.nama} dari pesanan`);
    hapus.addEventListener("click", () => ubah(s.id, -qty));
    li.append(el("span", "", `${s.nama} × ${qty}`), el("strong", "", formatRupiah(s.harga * qty)), hapus);
    ul.append(li);
  });
  ring.replaceChildren(
    judul, ul,
    el("p", "total", `Total ${formatRupiah(total)}`),
    el("p", "hint", `Estimasi selesai ±${hari} hari kerja setelah sepatu diterima.`)
  );
}

onUbah(render);
render();
