# Cell Explorer

Türkçe, etkileşimli 3B hayvan ve bitki hücresi keşif uygulaması.

## Özellikler
- Three.js ile döndürülebilen ve yakınlaştırılabilen hücre modelleri
- Hayvan / bitki hücresi arasında geçiş
- Organel seçimi, vurgulama ve açıklamalar
- Önceden kaydedilmiş organel seslerini oynatmak için ses oynatıcı altyapısı

## Geliştirme
Windows bilgisayarda Node.js LTS kurulduktan sonra proje klasöründe:
```bash
npm install
npm run dev
```

Ses kayıtları henüz eklenmedi. İlgili MP3 dosyaları `public/audio/` klasörüne eklendiğinde oynatıcı bunları kullanacak.
