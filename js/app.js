import { muatGaleri } from "./galeri.js";
import "./keranjang.js";
import "./form.js";
import "./lacak.js";
import "./tips.js";
import "./newsletter.js";

document.querySelector("#btn-muat").addEventListener("click", () => muatGaleri());
document.querySelector("#btn-kosong").addEventListener("click", () => muatGaleri("data/produk-kosong.json"));
document.querySelector("#btn-error").addEventListener("click", () => muatGaleri("data/tidak-ada.json"));

muatGaleri();
