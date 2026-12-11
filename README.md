# Cell Explorer

Türkçe, etkileşimli 3B hayvan ve bitki hücresi keşif uygulaması.

## İlk sürüm
- Three.js tabanlı, sürükleyerek döndürülebilen ve kaydırarak yakınlaştırılabilen 3B hücre sahnesi
- Hayvan ve bitki hücresi arasında geçiş
- Organel seçimi, vurgulama, görev ve yapı bilgileri
- Organel sesleri için oynatıcı ve metin dökümü alanı

## Windows 11 üzerinde çalıştırma
1. Node.js LTS kurulu olmalı.
2. Bu depoyu bilgisayara indir veya Git ile klonla.
3. Proje klasöründe terminal aç.
4. `npm install` komutunu çalıştır.
5. `npm run dev` komutunu çalıştır ve terminalde verilen yerel adresi tarayıcıda aç.

## Ses dosyaları
Organel kayıtlarını `public/audio/` klasörüne şu dosya adlarıyla ekle:
- `cekirdek.mp3`
- `cekirdekcik.mp3`
- `mitokondri.mp3`
- `endoplazmik-retikulum.mp3`
- `golgi.mp3`
- `ribozom.mp3`
- `lizozom.mp3`
- `koful.mp3`
- `kloroplast.mp3`
- `hucre-zari.mp3`
- `hucre-duvari.mp3`

Ses dosyaları eklenene kadar oynatıcı ilgili kaydın henüz bulunmadığını bildirir.
