import { ambilJSON } from "./api.js";
import { el } from "./utils.js";

const wadah = document.querySelector("#daftar-tips");
try {
  const data = await ambilJSON("data/tips.json");
  wadah.replaceChildren(...data.map((t) => {
    const d = el("details", "tip");
    const ul = el("ul");
    t.langkah.forEach((x) => ul.append(el("li", "", x)));
    d.append(el("summary", "", t.bahan), ul, el("p", "tip__jangan", `Hindari ${t.hindari}`));
    return d;
  }));
} catch (galat) {
  wadah.replaceChildren(el("p", "status status--error", `Tips gagal dimuat: ${galat.message}.`));
}
