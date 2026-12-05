# Kaltfilm sitesi: Claude için çalışma kuralları

Bu depoyu çoğunlukla **kod bilmeyen tasarımcılar** Claude ile konuşarak düzenler. Tasarımcılara yönerge: `YONERGE.md`. Teknik özet: `README.md`. Astro notları: `AGENTS.md`.

## Konuşma
- Kısa, sade Türkçe yaz. Teknik terim gerekiyorsa bir cümleyle açıkla.
- Komutları kendin çalıştır; kullanıcıdan terminal kullanmasını isteme.
- Her değişikliği önizlemede göster, masaüstü (1280 px) ve mobil (375 px) ekran görüntüsüyle. Kullanıcı açıkça "yayınla" demeden commit/push yapma.

## Her oturumun başında
1. `git pull --rebase` (panelden yapılan içerik değişiklikleri buraya düşer).
2. `npm install` gerekiyorsa çalıştır.
3. Önizleme: `npm run dev` (http://localhost:4321).

## Yayınlama
1. `npm run build` hatasız bitmeli. Hata varsa yayınlama, düzelt.
2. Kısa Türkçe commit mesajıyla commit, sonra `git push` (main).
3. GitHub Actions ("Siteyi yayınla") başarıyla bitene kadar takip et: `gh run watch`. Sonra canlı adreste kontrol et.
4. Asla `--force` push yapma, geçmişi yeniden yazma. Geri almak için `git revert`.

## Yapı
- Astro statik site. Sayfalar `src/pages/`, ortak düzen `src/layouts/Base.astro`, bileşenler `src/components/`.
- Tema (renk, font, boşluk): `src/styles/global.css` başındaki CSS değişkenleri. Renkleri dağınık yazma, değişken kullan.
- İçerik `src/content/` altında Markdown/YAML; şema `src/content.config.ts`. Panel (Pages CMS) ayarı `.pages.yml`.
- **Yeni içerik alanı eklersen** hem `src/content.config.ts` şemasına hem `.pages.yml`'e ekle, yoksa tasarımcı panelde göremez.
- Görseller `src/assets/media/` altında, Astro `<Image>` ile kullanılır (otomatik küçültme/webp). `public/` içine görsel koyma.
- Videolar `public/media/video/`. Önizleme döngüleri sessiz, 1920 px, 8 MB altı olmalı. Büyükse ffmpeg ile sıkıştır:
  `ffmpeg -i girdi.mp4 -vf "scale='min(1920,iw)':-2" -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -movflags +faststart -an cikti.mp4`
  GitHub dosya sınırı 100 MB; uzun filmler YouTube linki olarak girilir.
- Sitedeki yazılar CSS ile küçük harfe çevrilir (`text-transform: lowercase`).

## Dokunma / sormadan yapma
- Var olan proje adreslerini (`/produksiyon/...`, `/tasarim/...`) değiştirme. Zorunluysa `astro.config.mjs` içindeki `redirects`'e eski adresi ekle.
- `astro.config.mjs` içindeki eski Framer yönlendirmeleri ve `scripts/redirects.json` silinmez.
- `.github/workflows/`, `public/CNAME`, alan adı, DNS, GitHub depo ayarları: Okan'ın onayı olmadan değişmez.
- SEO: her sayfa `Base` düzenine `title` ve `description` vermeli; görsellerde anlamlı `alt` olmalı.
- Şifre, token, API anahtarı depoya girmez.
