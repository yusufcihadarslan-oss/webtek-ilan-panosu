# Staj ve İş İlanı Panosu

- **Ad Soyad:** Yusuf Cihad Arslan
- **Canlı Site:** https://yusufcihadarslan-oss.github.io/webtek-ilan-panosu/

## Adımlar
- **Adım 0:** GitHub deposu oluşturuldu ve GitHub Pages üzerinden yayınlandı.
- **Adım 1:** `index.html` içinde anlamsal HTML5 etiketleriyle (`header`, `nav`, `main`, `section`, `footer`) sayfa iskeleti kuruldu.
- **Adım 2:** Başvuru formu (`#basvuru`) ve HTML5 doğrulama kuralları eklendi, `form.js` ile sayfa yenilenmeden gönderim sağlandı.
- **Adım 3:** `stil.css` dosyasında `--ton: 45` değişkeni ile `hsl()` tabanlı renk teması oluşturuldu.
- **Adım 4:** İlan kartları için mobil uyumlu (375px tek sütun, geniş ekranda 2 sütun) Grid yerleşimi eklendi.
- **Adım 5:** `ilanlar.json` verileri `fetch` ile okunarak kartlara dönüştürüldü, 9 ve 10 numaralı iki ilan eklendi.
- **Adım 6:** Alan seçimi (`#alan`) ve metin araması (`#arama`) ile anlık filtreleme eklendi.
- **Adım 7:** `localStorage` (`basvuracaklarim` anahtarı) ile ilan kaydetme ve `#liste-sayisi` sayacı eklendi.
- **Adım 8:** Veri çekme işlemi `veri.js` ES modülüne taşındı ve `app.js` `type="module"` olarak bağlandı.

## Yapay Zekâ Kullanımı
Bu projede kod düzeni, CSS değişkenleri ve ES modül yapısı konularında rehberlik ve kontrol amaçlı yapay zekâ desteği alındı.
