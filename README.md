# Staj ve İş İlanı Panosu

Ebru Onuk

Site: https://ebruonuk88-maker.github.io/webtek-ilan-panosu/

## Adımlar

- **Adım 0:** GitHub'da depoyu açtım, ilk sayfayı gönderdim ve siteyi GitHub Pages ile yayınladım.
- **Adım 1:** Sayfanın iskeletini `header`, `main` ve `footer` ile kurdum. `main` içinde ilanlar ve başvuru için iki bölüm var.
- **Adım 2:** Başvuru formunu ekledim. Telefonun 05 ile başlayan 11 rakam olması gerekiyor. Form gönderilince sayfa yenilenmiyor, "Başvurunuz alındı." yazıyor ve form temizleniyor.
- **Adım 3:** Renkleri CSS değişkenleriyle tanımladım. Tonum 58, ana renk bu tondan üretiliyor.
- **Adım 4:** İlan kartlarını Grid ile dizdim. Telefonda tek sütun, geniş ekranda birden fazla sütun oluyor.
- **Adım 5:** İlanları `ilanlar.json` dosyasından `fetch` ile alıp karta dönüştürdüm. Kendim iki ilan ekledim: Kiraz Dijital ve Meltem Bilişim.
- **Adım 6:** Alan süzgeci ve arama kutusu ekledim. İkisi birlikte çalışıyor, arama büyük/küçük harfe bakmıyor.
- **Adım 7:** Kartlara "Listeme ekle" düğmesi koydum. Seçilen ilanların id'leri `localStorage`'da saklandığı için sayfa yenilenince liste kaybolmuyor. Ek olarak "Yalnızca listem" kutusunu ekledim.
- **Adım 8:** Veriyi getiren kodu `veri.js` modülüne taşıdım. `app.js` bu fonksiyonu `import` ile alıyor.

## Yapay zekâ kullanımı

Adımların kodunu Claude ile birlikte yazdım. Ayrıca kodun yönergeye uygunluğunu kontrol ettirdim ve bu README'nin taslağını hazırlattım.
