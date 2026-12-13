// app.js: ilanları alır ve kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch ve modüller çalışmaz.
import { ilanlariGetir } from "./veri.js";

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];

// Adım 7: Başvuracaklarım listesi localStorage'dan okunur.
// Hiç kayıt yoksa getItem null döner; o zaman boş diziyle başlarız.
const ANAHTAR = "basvuracaklarim";
let liste = JSON.parse(localStorage.getItem(ANAHTAR)) ?? [];

// Adım 7: Listeyi kaydeder ve sayacı günceller.
function listeyiKaydet() {
  localStorage.setItem(ANAHTAR, JSON.stringify(liste));
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${liste.length}`;
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  // Adım 7: Listede olup olmamasına göre düğme yazısı
  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.textContent = liste.includes(ilan.id) ? "Listemden çıkar" : "Listeme ekle";

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Adım 6: Süzgeç ve aramaya göre ilanları süzüp çizer.
function suz() {
  const secilenAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const sonuc = ilanlar.filter((ilan) => {
    const alanUyuyor = secilenAlan === "" || ilan.alan === secilenAlan;
    const metinUyuyor =
      ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr").includes(aranan);
       const listedeMi = !$("#sadece-liste").checked || liste.includes(ilan.id);
    return alanUyuyor && metinUyuyor && listedeMi;
  });

  ciz(sonuc);
}

// Adım 6: Kutular değişince yeniden süz.
$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);
$("#sadece-liste").addEventListener("change", suz);

// Adım 7: Olay delegasyonu. Her karta ayrı dinleyici yerine #ilanlar'a tek dinleyici.
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return; // tıklanan yer düğme değilse bir şey yapma

  const id = Number(dugme.closest(".kart").dataset.id); // "2" → 2

  if (liste.includes(id)) {
    liste = liste.filter((x) => x !== id); // listedeyse çıkar
  } else {
    liste.push(id); // değilse ekle
  }

  listeyiKaydet();
  suz(); // düğme yazıları güncellensin diye yeniden çiz
});

async function baslat() {
  listeyiKaydet(); // Adım 7: sayaç açılışta doğru sayıyı göstersin
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    ilanlar = await ilanlariGetir(ADRES); // Adım 8: fetch artık veri.js'te
    suz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();