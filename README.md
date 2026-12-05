# kaltfilm.com

Kaltfilm'in web sitesi. Framer'dan taşındı. Ücretsiz çalışır: kod GitHub'da, site GitHub Pages'te, alan adı GoDaddy'de.

## Tasarımcılar için: içerik nasıl değişir?

1. https://app.pagescms.org adresine GitHub hesabınla gir.
2. `kaltfilm-site` deposunu seç.
3. Soldaki menüden ne değişecekse onu aç:
   - **Prodüksiyon projeleri**, **Tasarım projeleri**: yeni proje ekle, kapak ve galeri görseli yükle, sırasını değiştir, gizle.
   - **Ekip**, **Müşteri logoları**, **Müşteri yorumları**, **Kariyer ilanları**
   - **Genel ayarlar**: ana sayfa başlığı, videosu, hakkımızda metni, e-postalar, sosyal medya linkleri.
4. **Save** de. Site 2-3 dakika içinde kendiliğinden güncellenir.

Görsel ipuçları:
- Görseli olduğu gibi yükleyin, site kendisi küçültür ve hızlı formata çevirir. Yine de 5 MB'ı geçmesin.
- Önizleme videoları (karta gelince oynayan) sessiz, 10-20 saniye, 1920 px genişlik, 8 MB altı olsun.
- Uzun filmler YouTube'a yüklenir, siteye sadece linki girilir.
- Müşteri logoları beyaz renkte, şeffaf zeminli PNG ya da SVG olsun (koyu şerit üzerinde durur).

## Görünümü değiştirmek

- Renkler, yazı tipi, boşluklar: `src/styles/global.css` dosyasının en üstündeki **TEMA AYARLARI** bölümü.
- Sayfaların düzeni: `src/pages/` klasörü. Üst menü ve alt bilgi: `src/layouts/Base.astro`.

## Geliştirici notları

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ klasörüne derler
```

- Altyapı: Astro (statik site). İçerik `src/content/` altında Markdown/YAML dosyaları. Şema: `src/content.config.ts`.
- Panel ayarı: `.pages.yml`.
- Yayın: `main` dalına her kayıtta `.github/workflows/yayin.yml` çalışır, GitHub Pages'e yükler.
- Eski Framer adresleri (`/video/...`, `/design/...`, `/contact` vb.) yeni adreslere yönlenir: `astro.config.mjs` ve `scripts/redirects.json`.
- `scripts/import-framer.mjs`: eski siteden içeriği çeken tek seferlik betik. Bir daha çalıştırmaya gerek yok.
- SEO: her sayfada ayrı başlık, açıklama, paylaşım görseli, canonical; site haritası (`/sitemap-index.xml`), `robots.txt`, kurum ve video için yapılandırılmış veri (JSON-LD).
