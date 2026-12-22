import { getCollection, getEntry } from 'astro:content';

export async function ayarlar() {
  const e = await getEntry('ayarlar', 'genel');
  if (!e) throw new Error('src/content/ayarlar/genel.yaml bulunamadı');
  return e.data;
}

const sirala = <T extends { data: { order: number } }>(a: T[]) => a.sort((x, y) => x.data.order - y.data.order);

export const videolar = async () => sirala(await getCollection('videolar', (e) => !e.data.hidden));
export const tasarimlar = async () => sirala(await getCollection('tasarim', (e) => !e.data.hidden));
export const yapayZeka = async () => sirala(await getCollection('yapayzeka', (e) => !e.data.hidden));
// Yapay zeka işlerinin türleri: sayfadaki bölüm başlığı, karttaki küçük etiket, düz adı
export const yzTur = {
  film: { baslik: 'AI film', cip: 'AI film', ad: 'ai film' },
  reklam: { baslik: 'AI film', cip: 'AI film', ad: 'ai reklam' },
  proje: { baslik: 'yapay zekayla el ele', cip: 'el ele', ad: 'yapay zeka destekli proje' },
} as const;
// Tarihliler yeniden eskiye; tarihsizler onların altında, sıra numarasına göre.
export const bloglar = async () => (await getCollection('blog', (e) => !e.data.draft)).sort((a, b) =>
  a.data.date && b.data.date ? b.data.date.getTime() - a.data.date.getTime() : a.data.date ? -1 : b.data.date ? 1 : a.data.order - b.data.order);
export const tarih = (d: Date) => d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
export const ekip = async () => sirala(await getCollection('ekip'));
export const musteriler = async () => sirala(await getCollection('musteriler'));
export const referanslar = async () => sirala(await getCollection('referanslar'));
export const ilanlar = async () => sirala(await getCollection('ilanlar', (e) => e.data.open));

export const ytId = (url: string) => url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)?.[1] ?? '';
export const ozet = (s: string, n = 155) => {
  const t = s.replace(/[#*_>\n]+/g, ' ').replace(/\s+/g, ' ').trim();
  return t.length > n ? t.slice(0, n - 1).replace(/\s\S*$/, '') + '…' : t;
};

// Hizmet sayfaları (kampanyalar, sosyal medya) için işler: panelde "Hizmet sayfalarında göster" ile işaretlenenler
export type HizmetEtiketi = 'kampanya' | 'sosyal-medya' | 'marka-kimligi' | 'animasyon' | 'fotograf' | 'web';
export async function hizmetIsleri(etiket: HizmetEtiketi) {
  const [v, t, y] = await Promise.all([videolar(), tasarimlar(), yapayZeka()]);
  return [
    ...v.filter((e) => e.data.showOn.includes(etiket)).map((e) => ({ href: `/produksiyon/${e.id}`, title: e.data.title, meta: [e.data.category || 'film', e.data.year].filter(Boolean).join(' · '), cover: e.data.cover, preview: e.data.previewVideo, order: e.data.order, ai: e.data.ai })),
    ...t.filter((e) => e.data.showOn.includes(etiket)).map((e) => ({ href: `/tasarim/${e.id}`, title: e.data.title, meta: ['tasarım', e.data.year].filter(Boolean).join(' · '), cover: e.data.cover, preview: e.data.videos[0] ?? '', order: e.data.order, ai: e.data.ai })),
    ...y.filter((e) => e.data.showOn.includes(etiket)).map((e) => ({ href: `/yapay-zeka/${e.id}`, title: e.data.title, meta: [yzTur[e.data.kind].ad, e.data.year].filter(Boolean).join(' · '), cover: e.data.cover, preview: e.data.previewVideo, order: e.data.order, ai: true })),
  ];
}

// Logo dengesi: yüksekliğe değil kapladığı alana göre boyut. Yatay logolar küçük, kare logolar dev kalmaz.
// alan: 2.5 oranlı bir logonun ~52 px yükseklikte görüneceği alan
export const logoBoyut = (img: { width: number; height: number }, olcek = 1, alan = 52 * 52 * 2.5) => {
  const oran = img.width / img.height;
  const h = Math.round(Math.min(76, Math.max(20, Math.sqrt(alan / oran) * olcek)));
  return { height: h, width: Math.round(h * oran) };
};

// Google video bilgisi için tam tarih: saat ve saat dilimiyle (İstanbul, +03:00). Yıl yoksa tarih verilmez.
export const videoTarihi = (yil?: string) => (/^\d{4}$/.test(String(yil ?? '').trim()) ? `${String(yil).trim()}-01-01T00:00:00+03:00` : undefined);
