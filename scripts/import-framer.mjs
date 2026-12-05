// Tek seferlik: eski Framer sitesindeki projeleri, görselleri ve videoları bu projeye kopyalar.
// Çalıştırma: node scripts/import-framer.mjs
import { parseHTML } from 'linkedom';
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const SITE = 'https://www.kaltfilm.com';
const ROOT = path.resolve(import.meta.dirname, '..');
const MEDIA = path.join(ROOT, 'src/assets/media');
const VIDEO = path.join(ROOT, 'public/media/video');
const redirects = {};

const clean = (s) => (s || '').normalize('NFC').replace(/i̇/g, 'i').replace(/İ/g, 'İ').replace(/\s+\n/g, '\n').trim();
const lower = (s) => clean(clean(s).toLocaleLowerCase('tr'));
const ascii = (s) => lower(s).replace(/[çÇ]/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function page(url) {
  const html = await (await fetch(url)).text();
  return parseHTML(html).document;
}

const done = new Map();
async function img(url, name) {
  if (done.has(url)) return done.get(url);
  const res = await fetch(url + '?scale-down-to=2560');
  const buf = Buffer.from(await res.arrayBuffer());
  const meta = await sharp(buf).metadata();
  const keepPng = meta.hasAlpha && url.endsWith('.png');
  const file = `${name}.${keepPng ? 'png' : 'jpg'}`;
  const out = sharp(buf).resize({ width: 2560, withoutEnlargement: true });
  await (keepPng ? out.png({ compressionLevel: 9 }) : out.flatten({ background: '#ffffff' }).jpeg({ quality: 86, mozjpeg: true })).toFile(path.join(MEDIA, file));
  done.set(url, file);
  return file;
}

async function vid(url, name) {
  const file = `${name}.mp4`;
  const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
  await fs.writeFile(path.join(VIDEO, file), buf);
  return `/media/video/${file}`;
}

function fields(doc) {
  doc.querySelectorAll('script,style,nav').forEach((s) => s.remove());
  const t = [...new Set([...doc.querySelectorAll('h1,h2,h3,h4,h5,h6,p')].map((p) => p.textContent.trim()).filter(Boolean))];
  const tt = t.slice(t.indexOf('Kaltfilm') + 1);
  const get = (...keys) => {
    const i = tt.findIndex((x) => keys.includes(lower(x)));
    return i >= 0 ? tt[i + 1] : null;
  };
  return { title: tt[0], overview: get('genel bakış'), year: get('yıl'), category: get('kategori'), duration: get('gösterim süresi'), client: get('marka') };
}

const yaml = (v) => JSON.stringify(v);

async function main() {
  await fs.mkdir(MEDIA, { recursive: true });
  await fs.mkdir(VIDEO, { recursive: true });
  await fs.mkdir(path.join(ROOT, 'src/content/videolar'), { recursive: true });
  await fs.mkdir(path.join(ROOT, 'src/content/tasarim'), { recursive: true });

  const sm = await (await fetch(SITE + '/sitemap.xml')).text();
  const urls = [...sm.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
  const projects = [];
  for (const u of urls.filter((x) => /\/(video|design)\//.test(x))) {
    const doc = await page(u);
    const yt = [...doc.querySelectorAll('iframe')].map((i) => i.getAttribute('src') || '').map((s) => s.match(/youtube\.com\/embed\/([\w-]+)/)?.[1]).filter(Boolean);
    const mp4 = [...new Set([...doc.querySelectorAll('video')].map((v) => v.getAttribute('src')).filter(Boolean))];
    const imgs = [...new Set([...doc.querySelectorAll('img')].map((i) => (i.getAttribute('src') || '').split('?')[0]).filter((s) => s.includes('framerusercontent.com/images')))]
      .filter((s) => !s.includes('0vkM8iW03IAHGhtejdC4tHb0pY')); // logo
    const f = fields(doc);
    projects.push({ type: u.includes('/video/') ? 'video' : 'design', oldPath: new URL(u).pathname, ...f, yt: yt[0], mp4, imgs });
  }

  // Liste sayfasındaki önizleme videoları (sırayla)
  const vdoc = await page(SITE + '/video');
  const previews = [...new Set([...vdoc.querySelectorAll('video')].map((v) => v.getAttribute('src')).filter(Boolean))];

  for (const type of ['video', 'design']) {
    const list = projects.filter((p) => p.type === type);
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      const hasNext = i < list.length - 1;
      const gallery = hasNext ? p.imgs.slice(0, -1) : p.imgs;
      let cover;
      if (type === 'video') cover = i > 0 ? list[i - 1].imgs.at(-1) : 'https://framerusercontent.com/images/DYbIm0aXfaKI5z0FEsyLMBSbgs.png';
      else cover = gallery[0];
      const title = lower(p.title).replace(/ ııı$/, ' III');
      const slug = ascii(title);
      redirects[p.oldPath] = `/${type === 'video' ? 'produksiyon' : 'tasarim'}/${slug}`;
      console.log(type, slug);

      const coverFile = await img(cover, `${slug}-kapak`);
      const galleryFiles = [];
      let n = 1;
      for (const g of (type === 'design' ? gallery.slice(1) : gallery)) galleryFiles.push(await img(g, `${slug}-${n++}`));
      const fm = [
        '---',
        `title: ${yaml(title)}`,
        `order: ${i + 1}`,
        `year: ${yaml(p.year || '')}`,
      ];
      if (type === 'video') {
        const preview = previews[i] ? await vid(previews[i], `${slug}-onizleme`) : '';
        fm.push(
          `category: ${yaml(lower(p.category || ''))}`,
          `duration: ${yaml(p.duration || '')}`,
          `client: ${yaml(lower(p.client || ''))}`,
          `youtube: ${yaml(p.yt ? `https://www.youtube.com/watch?v=${p.yt}` : '')}`,
          `previewVideo: ${yaml(preview)}`,
          `featured: ${['sivil-dusun-pasaj-2-0', 'sinav-filmi', 'baska-yol-yok'].includes(slug)}`,
        );
      } else {
        const vids = [];
        let k = 1;
        for (const m of p.mp4) vids.push(await vid(m, `${slug}-video-${k++}`));
        fm.push(`videos: ${yaml(vids)}`);
      }
      fm.push(`cover: ${yaml('../../assets/media/' + coverFile)}`);
      fm.push('gallery:', ...galleryFiles.map((g) => `  - ${yaml('../../assets/media/' + g)}`));
      fm.push('---', '', clean(p.overview && lower(p.overview) !== 'yıl' ? p.overview : ''), '');
      await fs.writeFile(path.join(ROOT, `src/content/${type === 'video' ? 'videolar' : 'tasarim'}/${slug}.md`), fm.join('\n'));
    }
  }

  // Ana sayfa ve hakkımızda görselleri
  const extra = {
    'hero-video': ['mp4', 'https://framerusercontent.com/assets/2h7GwV9M2pDFy9dgsHv3aYVgLew.mp4'],
    'showreel': ['mp4', 'https://framerusercontent.com/assets/6EfW7WPP8MWFHzDcVOpDlZTbcc.mp4'],
    'logo': ['img', 'https://framerusercontent.com/images/0vkM8iW03IAHGhtejdC4tHb0pY.png'],
    'favicon': ['img', 'https://framerusercontent.com/images/TnZXWf6CFXENhBIFonuLH9X8.png'],
    'og': ['img', 'https://framerusercontent.com/images/EFVSFQF4kmBeQ66mVcWyTlfpS8.png'],
  };
  const about = await page(SITE + '/hakk%C4%B1m%C4%B1zda');
  const home = await page(SITE + '/');
  const aboutImgs = [...new Set([...about.querySelectorAll('img')].map((i) => (i.getAttribute('src') || '').split('?')[0]))].filter((s) => s.includes('/images/') && !s.includes('0vkM8'));
  const homeImgs = [...new Set([...home.querySelectorAll('img')].map((i) => (i.getAttribute('src') || '').split('?')[0]))].filter((s) => s.includes('/images/') && !s.includes('0vkM8'));
  aboutImgs.forEach((u, i) => (extra[`hakkimizda-${i + 1}`] = ['img', u]));
  homeImgs.forEach((u, i) => (extra[`anasayfa-${i + 1}`] = ['img', u]));
  for (const [name, [kind, url]] of Object.entries(extra)) {
    console.log(name);
    if (kind === 'mp4') await vid(url, name);
    else await img(url, name);
  }

  await fs.writeFile(path.join(ROOT, 'scripts/redirects.json'), JSON.stringify(redirects, null, 2));
  console.log('bitti');
}

main();
