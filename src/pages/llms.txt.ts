// Yapay zeka araçları (ChatGPT, Perplexity, Claude vb.) için sitenin düz yazı özeti: /llms.txt
// İçerik panelden güncellendikçe bu dosya da kendiliğinden güncellenir.
import type { APIRoute } from 'astro';
import { ayarlar, videolar, tasarimlar, yapayZeka, yzTur, ozet } from '../lib/site';

export const GET: APIRoute = async ({ site }) => {
  const s = await ayarlar();
  const u = (p: string) => new URL(p, site).toString();
  const [v, t, y] = await Promise.all([videolar(), tasarimlar(), yapayZeka()]);
  const satir = (ad: string, yol: string, not = '') => `- [${ad}](${u(yol)})${not ? `: ${not}` : ''}`;
  const metin = `# ${s.siteTitle}

> ${s.siteDescription}

Kaltfilm, Moda, Kadıköy, İstanbul'da bir tasarım, kampanya, sosyal medya ve film stüdyosudur. Slogan: "${s.slogan}". Sivil toplum kuruluşları, vakıflar, kurumlar, belediyeler ve markalarla çalışır. Yapay zeka ile film ve reklam da üretir ve Anthropic'in Claude Startups programının üyesidir.

## Hizmetler
${satir('Grafik tasarım ve marka kimliği', '/tasarim/', 'marka kimliği, kampanya ve görsel iletişim tasarımı, faaliyet raporu, etkinlik ve yayın tasarımı')}
${satir('Marka kimliği ve branding', '/marka-kimligi/', 'marka stratejisi, logo ve kurumsal kimlik, renk ve tipografi, marka kılavuzu')}
${satir('Web sitesi tasarımı', '/web-tasarim/', 'kurumsal web sitesi tasarımı ve kurulumu, mobil uyumlu, kolay güncellenen siteler')}
${satir('Animasyon', '/animasyon/', '2D animasyon, motion graphics, açıklayıcı video, logo ve jenerik animasyonu')}
${satir('Fotoğraf', '/fotograf/', 'ürün, etkinlik, portre, ekip ve kurumsal fotoğraf çekimi')}
${satir('Kampanyalar', '/kampanyalar/', 'kampanya fikri, kampanya filmi, kampanya tasarımı, sosyal medya uyarlamaları')}
${satir('Sosyal medya yönetimi', '/sosyal-medya/', 'strateji, içerik planı, reels ve kısa video, post ve carousel tasarımı, hesap yönetimi')}
${satir('Film ve video prodüksiyon', '/produksiyon/', 'kampanya filmi, reklam filmi, belgesel, etkinlik filmi, kısa film')}
${satir('Yapay zeka ile film ve reklam', '/yapay-zeka/', 'AI film, AI reklam ve yapay zeka destekli projeler')}
${satir('AI-native adaptasyon eğitimi', '/yapay-zeka/#egitim', 'şirketlere ve ekiplere uygulamalı yapay zeka eğitimi')}

## Prodüksiyon işleri
${v.map((e) => satir(e.data.title, `/produksiyon/${e.id}/`, [e.data.category, e.data.year, e.data.client].filter(Boolean).join(', '))).join('\n')}

## Tasarım işleri
${t.map((e) => satir(e.data.title, `/tasarim/${e.id}/`, e.data.year)).join('\n')}

## Yapay zeka işleri
${y.map((e) => satir(e.data.title, `/yapay-zeka/${e.id}/`, [yzTur[e.data.kind].ad, e.data.year, ozet(e.body || '', 120)].filter(Boolean).join(', '))).join('\n')}

## İletişim
- Adres: ${s.address}
- Telefon: ${s.phone}
- E-posta: ${s.emails.join(', ')}
- ${satir('İletişim sayfası', '/iletisim/')}
- ${satir('Blog', '/blog/')}
- ${satir('Hakkımızda', '/hakkimizda/')}
${s.social.map((x) => `- ${x.label}: ${x.url}`).join('\n')}
`;
  return new Response(metin, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
