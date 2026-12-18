// Filtreleme elemanları
const filtreFormu = document.getElementById('filtre-formu');
const aramaInput = document.getElementById('arama');
const turSelect = document.getElementById('tur');
const ilanlarBolumu = document.getElementById('ilanlar');

// İlan ekleme formu elemanları
const ilanEkleFormu = document.getElementById('ilan-ekle-formu');

// İlanları filtreleme fonksiyonu
function ilanlariFiltrele() {
  const aranan = aramaInput.value.trim().toLowerCase();
  const secilenTur = turSelect.value;
  const kartlar = ilanlarBolumu.querySelectorAll('article');

  kartlar.forEach((kart) => {
    const metin = kart.textContent.toLowerCase();
    const aramaUyuyor = aranan === '' || metin.includes(aranan);

    let turUyuyor = true;
    if (secilenTur === 'staj') {
      turUyuyor = metin.includes('staj');
    } else if (secilenTur === 'yari-zamanli') {
      turUyuyor = metin.includes('yarı zamanlı');
    } else if (secilenTur === 'tam-zamanli') {
      turUyuyor = metin.includes('tam zamanlı');
    }

    kart.style.display = aramaUyuyor && turUyuyor ? '' : 'none';
  });
}

// Form gönderildiğinde veya kullanıcı yazarken / tür değiştirirken filtrele
filtreFormu.addEventListener('submit', (olay) => {
  olay.preventDefault();
  ilanlariFiltrele();
});

aramaInput.addEventListener('input', ilanlariFiltrele);
turSelect.addEventListener('change', ilanlariFiltrele);

// Yeni ilan ekleme
ilanEkleFormu.addEventListener('submit', (olay) => {
  olay.preventDefault();

  const baslik = document.getElementById('baslik').value.trim();
  const sirket = document.getElementById('sirket').value.trim();
  const aciklama = document.getElementById('aciklama').value.trim();

  if (!baslik || !sirket || !aciklama) return;

  const yeniKart = document.createElement('article');
  yeniKart.innerHTML = `
    <h3></h3>
    <p><strong>Şirket:</strong> <span class="sirket-adi"></span> | <strong>Konum:</strong> Belirtilmedi</p>
    <p class="ilan-aciklama"></p>
    <p><small>Az önce eklendi</small></p>
  `;

  yeniKart.querySelector('h3').textContent = baslik;
  yeniKart.querySelector('.sirket-adi').textContent = sirket;
  yeniKart.querySelector('.ilan-aciklama').textContent = aciklama;

  ilanlarBolumu.appendChild(yeniKart);
  ilanEkleFormu.reset();
  ilanlariFiltrele();
});
