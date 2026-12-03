import { simpan, muat } from "./utils.js";

let isi = muat("ss_cart", {}); // { idLayanan: jumlahPasang }
let katalog = [];
const pelanggan = [];
const kabari = () => pelanggan.forEach((f) => f());

export const ambil = () => isi;
export const onUbah = (f) => pelanggan.push(f);
export function setKatalog(daftar) { katalog = daftar; kabari(); }

export function ubah(id, delta) {
  const q = Math.max(0, (isi[id] || 0) + delta);
  if (q) isi[id] = q; else delete isi[id];
  simpan("ss_cart", isi);
  kabari();
}
export function kosongkan() { isi = {}; simpan("ss_cart", isi); kabari(); }

export function rincian() {
  const baris = Object.entries(isi)
    .map(([id, qty]) => ({ s: katalog.find((p) => p.id === Number(id)), qty }))
    .filter((b) => b.s);
  return {
    baris,
    total: baris.reduce((a, b) => a + b.s.harga * b.qty, 0),
    hari: Math.max(0, ...baris.map((b) => b.s.durasi)),
  };
}
