import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const videolar = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/videolar' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number().default(99),
      year: z.coerce.string().default(''),
      category: z.string().default(''),
      duration: z.string().default(''),
      client: z.string().default(''),
      youtube: z.string().default(''),
      previewVideo: z.string().default(''),
      featured: z.boolean().default(false),
      ai: z.boolean().default(false),
      showOn: z.array(z.enum(['kampanya', 'sosyal-medya', 'marka-kimligi', 'animasyon', 'fotograf', 'web'])).default([]),
      hidden: z.boolean().default(false),
      seoDescription: z.string().default(''),
      cover: image(),
      gallery: z.array(image()).default([]),
    }),
});

const tasarim = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/tasarim' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number().default(99),
      year: z.coerce.string().default(''),
      featured: z.boolean().default(false),
      ai: z.boolean().default(false),
      showOn: z.array(z.enum(['kampanya', 'sosyal-medya', 'marka-kimligi', 'animasyon', 'fotograf', 'web'])).default([]),
      hidden: z.boolean().default(false),
      seoDescription: z.string().default(''),
      videos: z.array(z.string()).default([]),
      cover: image(),
      gallery: z.array(image()).default([]),
    }),
});

const yapayzeka = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/yapayzeka' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      kind: z.enum(['film', 'reklam', 'proje']).default('film'),
      order: z.number().default(99),
      featured: z.boolean().default(false),
      showOn: z.array(z.enum(['kampanya', 'sosyal-medya', 'marka-kimligi', 'animasyon', 'fotograf', 'web'])).default([]),
      hidden: z.boolean().default(false),
      year: z.coerce.string().default(''),
      client: z.string().default(''),
      tools: z.string().default(''),
      youtube: z.string().default(''),
      previewVideo: z.string().default(''),
      link: z.string().default(''),
      seoDescription: z.string().default(''),
      cover: image(),
      gallery: z.array(image()).default([]),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date().optional(),
      order: z.number().default(99),
      description: z.string().default(''),
      author: z.string().default('Kaltfilm'),
      category: z.enum(['ekip', 'stajyer']).default('ekip'),
      draft: z.boolean().default(false),
      cover: image().optional(),
    }),
});

const ekip = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/ekip' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      order: z.number().default(99),
      photo: image(),
    }),
});

const musteriler = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/musteriler' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number().default(99),
      logo: image(),
      scale: z.number().default(1),
      mobilSira: z.number().optional(),
    }),
});

const referanslar = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/referanslar' }),
  schema: ({ image }) =>
    z.object({
      client: z.string(),
      quote: z.string(),
      project: z.string().default(''),
      order: z.number().default(99),
      image: image().optional(),
    }),
});

const ilanlar = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/ilanlar' }),
  schema: z.object({
    title: z.string(),
    location: z.string().default('İstanbul, Kadıköy'),
    type: z.string().default(''),
    mode: z.string().default('Onsite'),
    summary: z.string().default(''),
    question: z.string().default(''),
    order: z.number().default(99),
    open: z.boolean().default(true),
  }),
});

const ayarlar = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/ayarlar' }),
  schema: ({ image }) =>
    z.object({
      siteTitle: z.string(),
      siteDescription: z.string(),
      slogan: z.string(),
      heroLine1: z.string(),
      heroLine2: z.string(),
      heroVideo: z.string(),
      heroPoster: image(),
      aboutTitle: z.string(),
      aboutLead: z.string(),
      aboutImage: image(),
      manifesto: z.string(),
      services: z.array(z.object({ title: z.string(), image: image(), link: z.string().default('') })),
      emails: z.array(z.string()),
      formEmail: z.string(),
      legalName: z.string().default(''),
      address: z.string(),
      phone: z.string().default(''),
      mapQuery: z.string(),
      social: z.array(z.object({ label: z.string(), url: z.string() })),
      shareImage: image(),
    }),
});

export const collections = { videolar, tasarim, yapayzeka, blog, ekip, musteriler, referanslar, ilanlar, ayarlar };
