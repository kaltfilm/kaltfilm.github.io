// Sitedeki tüm hareketler. Kütüphane yok; sadece transform/opacity, kaydırmada tek requestAnimationFrame.
const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
const dokunmatik = matchMedia('(hover: none)').matches;

// 1) Kaydırınca açılan öğeler: .belir .acil .satir .harfler
let bekleyen = [...document.querySelectorAll<HTMLElement>('.belir, .acil, .satir, .harfler')];
function goster() {
  const sinir = innerHeight * 0.92;
  bekleyen = bekleyen.filter((el) => {
    if (el.getBoundingClientRect().top < sinir) { el.classList.add('gorundu'); return false; }
    return true;
  });
}

// 2) Kaydırmaya bağlı efektler
const hero = document.querySelector<HTMLElement>('[data-hero]');
const paralaks = [...document.querySelectorAll<HTMLElement>('[data-hiz]')];
const kelimeKutulari = [...document.querySelectorAll<HTMLElement>('[data-kelimeler]')].map((el) => ({
  el, kelimeler: [...el.querySelectorAll<HTMLElement>('span')],
}));
const ust = document.querySelector('.ust');

function kare() {
  const h = innerHeight;
  ust?.classList.toggle('kaydi', scrollY > 40);
  goster();
  if (azHareket) return;
  if (hero) {
    const p = Math.min(1, Math.max(0, scrollY / hero.offsetHeight));
    hero.style.setProperty('--p', p.toFixed(3));
  }
  for (const el of paralaks) {
    const r = el.getBoundingClientRect();
    if (r.bottom < -200 || r.top > h + 200) continue;
    const merkez = r.top + r.height / 2 - h / 2;
    el.style.transform = `translate3d(0, ${(merkez * Number(el.dataset.hiz)).toFixed(1)}px, 0)`;
  }
  for (const { el, kelimeler } of kelimeKutulari) {
    const r = el.getBoundingClientRect();
    // kutu ekranın altından girince 0, ortasını geçince 1
    const p = Math.min(1, Math.max(0, (h * 0.9 - r.top) / (r.height + h * 0.35)));
    const n = Math.round(p * kelimeler.length);
    kelimeler.forEach((k, i) => k.classList.toggle('yandi', i < n));
  }
}
let bekliyor = false;
const istek = () => { if (!bekliyor) { bekliyor = true; requestAnimationFrame(() => { bekliyor = false; kare(); }); } };
addEventListener('scroll', istek, { passive: true });
addEventListener('resize', istek);
kare();

// 3) Üstüne gelince önizleme videosu (sadece fareli cihazlarda, video ilk hover'da yüklenir)
function videoYukle(v: HTMLVideoElement) {
  if (!v.src && v.dataset.src) {
    v.src = v.dataset.src;
    v.addEventListener('canplay', () => v.classList.add('hazir'), { once: true });
  }
}
if (!dokunmatik) {
  document.querySelectorAll<HTMLElement>('[data-onizleme]').forEach((k) => {
    const v = k.querySelector<HTMLVideoElement>('video[data-src]');
    if (!v) return;
    k.addEventListener('mouseenter', () => { videoYukle(v); v.play().catch(() => {}); });
    k.addEventListener('mouseleave', () => v.pause());
  });
}

// 4) Ana sayfa açılış videosu: alttaki proje küçük resimlerine gelince video değişir
const heroVideo = document.querySelector<HTMLVideoElement>('[data-hero-video]');
const heroBaslik = document.querySelector<HTMLElement>('[data-hero-proje]');
document.querySelectorAll<HTMLElement>('[data-hero-sec]').forEach((a) => {
  const degis = () => {
    if (!heroVideo || !a.dataset.heroSec || heroVideo.dataset.aktif === a.dataset.heroSec) return;
    heroVideo.dataset.aktif = a.dataset.heroSec;
    heroVideo.src = a.dataset.heroSec;
    heroVideo.play().catch(() => {});
    document.querySelectorAll('[data-hero-sec]').forEach((x) => x.classList.toggle('aktif', x === a));
    if (heroBaslik) heroBaslik.textContent = a.dataset.baslik || '';
  };
  a.addEventListener('mouseenter', degis);
  a.addEventListener('focus', degis);
});

// 5) Hizmet satırları: görsel fareyi takip eder
if (!dokunmatik && !azHareket) {
  document.querySelectorAll<HTMLElement>('[data-takip]').forEach((satir) => {
    const g = satir.querySelector<HTMLElement>('.takip-gorsel');
    if (!g) return;
    satir.addEventListener('mousemove', (e) => {
      const r = satir.getBoundingClientRect();
      g.style.translate = `${e.clientX - r.left}px ${e.clientY - r.top}px`;
    });
  });
}
