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
  film: { baslik: 'kamerasız filmler', cip: 'kamerasız', ad: 'ai film' },
  reklam: { baslik: 'hayalden vitrine', cip: 'hayalden', ad: 'ai reklam' },
  proje: { baslik: 'makineyle el ele', cip: 'el ele', ad: 'yapay zeka destekli proje' },
} as const;
export const ekip = async () => sirala(await getCollection('ekip'));
export const musteriler = async () => sirala(await getCollection('musteriler'));
export const referanslar = async () => sirala(await getCollection('referanslar'));
export const ilanlar = async () => sirala(await getCollection('ilanlar', (e) => e.data.open));

export const ytId = (url: string) => url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)?.[1] ?? '';
export const ozet = (s: string, n = 155) => {
  const t = s.replace(/[#*_>\n]+/g, ' ').replace(/\s+/g, ' ').trim();
  return t.length > n ? t.slice(0, n - 1).replace(/\s\S*$/, '') + '…' : t;
};
