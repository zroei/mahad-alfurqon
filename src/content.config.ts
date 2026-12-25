
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const metadataDefinition = () =>
  z.object({
    title: z.string().optional(),
    ignoreTitleTemplate: z.boolean().optional(),
    canonical: z.url().optional(),
    description: z.string().optional(),
  }).optional();

// BLOG
const postCollection = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/data/post' }),
  schema: z.object({
    publishDate: z.date().optional(),
    updateDate: z.date().optional(),
    draft: z.boolean().optional(),
    title: z.string(),
    excerpt: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    author: z.string().optional(),
    metadata: metadataDefinition(),
  }),
});

// HALAMAN INFORMASI MA'HAD
const mahadPagesCollection = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/data/mahad-pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    section: z.string().optional(),
  }),
});

// PENGASUH DAN PENGELOLA
const staffCollection = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/data/staff' }),
  schema: z.object({
    name: z.string(),
    position: z.string(),
    category: z.enum(['pengasuh', 'pengelola']),
    photo: z.string().optional(),
    order: z.number().default(0),
    bio: z.string().optional(),
  }),
});

// JADWAL KEGIATAN
const schedulesCollection = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/data/schedules' }),
  schema: z.object({
    title: z.string(),
    day: z.string(),
    startTime: z.string(),
    endTime: z.string().optional(),
    description: z.string().optional(),
    order: z.number().default(0),
  }),
});

// LAPORAN HARIAN
const reportsCollection = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/data/reports' }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    excerpt: z.string().optional(),
    images: z.array(z.string()).optional(),
    author: z.string().optional(),
  }),
});

// GALERI MULTI-FOTO
const galleriesCollection = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/data/galleries' }),
  schema: z.object({
    title: z.string(),
    date: z.date().optional(),
    description: z.string().optional(),
    cover: z.string().optional(),
    images: z.array(z.string()),
  }),
});

// PENGUMUMAN
const announcementsCollection = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/data/announcements' }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    content: z.string(),
    important: z.boolean().default(false),
  }),
});

const mahadPagesCollection = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: 'src/data/mahad-pages',
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    section: z.string().optional(),
  }),
});

export const collections = {
  post: postCollection,
  mahadPages: mahadPagesCollection,
  staff: staffCollection,
  schedules: schedulesCollection,
  reports: reportsCollection,
  galleries: galleriesCollection,
  announcements: announcementsCollection,
};
