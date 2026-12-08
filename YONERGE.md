# Kaltfilm sitesi: tasarımcı yönergesi

Siteyi değiştirmenin iki yolu var. Hangisini kullanacağın, ne değiştireceğine bağlı:

| Ne yapacaksın? | Yol |
|---|---|
| Yeni proje eklemek (tasarım, prodüksiyon, yapay zeka), görsel/yazı/sıra değiştirmek, proje gizlemek | **1. Panel** (kod yok, tarayıcıdan) |
| Ekip, müşteri logosu, yorum, kariyer ilanı, e-posta, sosyal medya linki | **1. Panel** |
| Ana sayfa başlığı, açılış videosu, hakkımızda metni | **1. Panel** → Genel ayarlar |
| Renk, yazı tipi, boşluk, sayfa düzeni, yeni bölüm, yeni sayfa, animasyon | **2. Claude ile** |
| Panelde olmayan her şey | **2. Claude ile** |

Site adresi: **https://www.kaltfilm.com**
Panel: **https://app.pagescms.org**

---

## Başlamadan önce (bir kerelik)

1. https://github.com adresinden kendine ücretsiz bir **GitHub hesabı** aç.
2. Kullanıcı adını Okan'a gönder. Okan seni siteye ekleyecek (aşağıda "Okan için" bölümü).
3. GitHub'dan gelen daveti e-postandan **kabul et**.

---

## 1. Panel ile değiştirmek

1. https://app.pagescms.org adresine git, **Sign in with GitHub** de.
2. **kaltfilm.github.io** deposunu seç.
3. Soldan bölümü aç, değiştir, sağ üstten **Save** de.
4. Site **2-3 dakika** içinde kendiliğinden güncellenir. Sayfayı yenileyip kontrol et.

### Yeni proje eklemek
- **Prodüksiyon projeleri**, **Tasarım projeleri** ya da **Yapay zeka işleri** → **Add an entry**.
- **Proje adı**: küçük harfle yazabilirsin, sitede zaten küçük harf görünür.
- **Sıra**: küçük sayı önce gelir. Yeni projeyi en başa almak için 0 yaz.
- **Kapak görseli** zorunlu. **Galeri**ye istediğin kadar görsel ekle, sürükleyerek sırala.
- Prodüksiyonda **YouTube linki**ni yapıştır, filmin kendisi oradan oynar.
- **Ana sayfada göster** işaretlenirse proje ana sayfadaki "elimizden çıkanlar" ızgarasına girer. Tasarımda hiçbiri işaretli değilse ilk 6 tasarım projesi gösterilir.
- Ana sayfada kartın köşesinde türüne göre küçük bir etiket çıkar: tasarım **masadan**, film **setten**, AI film ve AI reklam **AI film**, yapay zeka destekli projeler **el ele**.
- **Google açıklaması**: Google aramada görünen 1-2 cümle. Boş bırakırsan metnin başından alınır. Doldurmak daha iyi.

### Yapay zeka işleri
- **Tür** seç: **AI film** ya da **AI reklam** (ikisi de sayfada "AI film" bölümünde görünür), **Yapay zeka destekli proje** ("yapay zekayla el ele" bölümü, örneğin Avosist).
- **Kullanılan araçlar**: örneğin `blender, seedance 2.5, elevenlabs`. Proje sayfasında görünür.
- **YouTube linki** varsa film sayfada oynar. YouTube'da değilse (Instagram, canlı ürün) **Proje linki**ne yapıştır, sayfada "projeyi aç →" düğmesi çıkar.
- Bir türde hiç iş yoksa o bölüm sayfada görünmez.

### Projeyi kaldırmak
Silmek yerine **Gizle** kutusunu işaretle. Sitede görünmez ama kaybolmaz, istersen geri açarsın.

### Görsel ve video kuralları
- Görseli olduğu gibi yükle, site kendisi küçültür ve hızlı formata çevirir. Ama **tek dosya 5 MB'ı geçmesin**.
- Dosya adı Türkçe karakter ve boşluk içermesin: `koc-okulu-ajanda-1.jpg` gibi.
- **Önizleme videosu** (karta gelince oynayan): sessiz, 10-20 saniye, 1920 px genişlik, **8 MB altı**. Daha büyükse Claude'dan küçültmesini iste (aşağıya bak).
- Uzun filmler **YouTube**'a yüklenir, siteye sadece linki girilir. Siteye büyük video yükleme.
- **Müşteri logosu**: beyaz renkte, şeffaf zeminli PNG ya da SVG (koyu şerit üzerinde duruyor).
- **Ekip fotoğrafı**: kare.

---

## 2. Claude ile değiştirmek

Claude, siteyi senin bilgisayarına indirir, istediğin değişikliği yapar, sana önizlemede gösterir, sen "tamam" deyince yayınlar. Kod bilmen gerekmez, ne istediğini anlatman yeterli.

### Bir kerelik kurulum
1. **Claude** masaüstü uygulamasını kur (https://claude.ai/download) ve şirket hesabınla giriş yap.
2. Uygulamada **Code** sekmesine geç, bilgisayarında boş bir klasör seç (örneğin Masaüstü'nde `kaltfilm-site`).
3. Claude'a şunu yaz:
   > kaltfilm/kaltfilm.github.io deposunu bu klasöre indir, gerekenleri kur ve siteyi önizlemede aç.
4. Claude seni GitHub'a bağlamak için bir kod verecek: https://github.com/login/device adresinde kodu gir, **Authorize** de.
5. Önizleme açılınca kurulum bitti. Bir dahaki sefere sadece aynı klasörü açman yeterli.

### Her çalışmada izleyeceğin sıra
1. **Güncelle:** İlk mesajın hep bu olsun:
   > Sitenin en güncel hâlini çek ve önizlemeyi aç.

   (Panelden yapılan değişiklikler de böylece senin bilgisayarına gelir, çakışma olmaz.)
2. **Anlat:** Ne istediğini tek tek, net anlat. Mümkünse ekran görüntüsü ya da Figma görseli ekle.
3. **Bak:** Claude değişikliği önizlemede gösterir. **Masaüstü ve mobilde** kontrol et:
   > Bunu mobil görünümde de göster.
4. **Düzelt:** Beğenmediğin yeri söyle, istediğin kadar tekrarla.
5. **Yayınla:** Beğenince:
   > Tamam, yayınla.

   Site 2-3 dakika içinde güncellenir. Canlı sitede de kontrol et.

### Örnek istekler
- "Ana sayfadaki turuncu rengi biraz daha koyu yap, örnek renk: #E8380F."
- "Tasarım sayfasında projeler 3 sütun olsun, mobilde tek sütun."
- "Hakkımızda sayfasına ekibin altına bir 'ödüllerimiz' bölümü ekle, panelden düzenlenebilir olsun."
- "Bu Figma ekranındaki gibi bir proje sayfası düzeni yap." (görseli ekle)
- "Şu videoyu önizleme videosu olarak küçült ve 'başka yol yok' projesine ekle." (dosyayı ekle)
- "Üst menüye 'blog' diye yeni bir sayfa ekle."
- "Son yaptığın değişikliği geri al."
- "Siteyi Google açısından kontrol et, eksik bir şey var mı?"

### Kurallar
- **Önizlemede görmeden yayınlatma.**
- **Bir seferde tek konu.** Büyük işleri parça parça yaptır, her parçayı kontrol et.
- **Mevcut proje adreslerini değiştirtme** (örneğin `/produksiyon/sinav-filmi`). Google'da kayıtlı linkler bozulur. Değişmesi şartsa Claude'a "eski adresten yönlendirme de ekle" de.
- **Alan adı, DNS, yayın ayarları, GitHub ayarları:** Okan'a sormadan dokunulmaz.
- Şifre, kart bilgisi, gizli anahtar gibi şeyleri Claude'a yazma.
- Bir şey ters giderse panik yok: her değişiklik kayıtlı, Claude'a "dünkü hâline geri dön" demen yeterli.

---

## Sorun çıkarsa

| Durum | Ne yap |
|---|---|
| Panelde kaydettim, sitede görünmüyor | 5 dakika bekle, sayfayı yenile (Cmd+Shift+R). Hâlâ yoksa Claude'a "son yayın neden başarısız oldu, düzelt" de. |
| Görsel yüklenmiyor | Boyutu 5 MB altına indir, dosya adında Türkçe karakter olmasın. |
| Site bozuk görünüyor | Claude'a "son değişikliği geri al ve yayınla" de, sonra Okan'a haber ver. |
| Panele giremiyorum | Okan'ın seni depoya eklediğinden ve daveti kabul ettiğinden emin ol. |

---

## Okan için: tasarımcıyı eklemek / çıkarmak

1. https://github.com/kaltfilm/kaltfilm.github.io/settings/access adresine git.
2. **Add people** → tasarımcının GitHub kullanıcı adını yaz → rol: **Write** → **Add**.
3. Ayrılan biri olursa aynı sayfadan **Remove** de.

Ya da Claude'a: "şu GitHub kullanıcısını siteye Write yetkisiyle ekle: kullaniciadi".
