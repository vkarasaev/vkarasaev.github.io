// Коллекции контента (описание: «(A2-10) Сайт / 03 Архитектура» на Диске)
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    seoTitle: z.string().trim().min(1).optional(),
    seoDescription: z.string().trim().min(1).optional(),
    date: z.coerce.date(),
    publishedAt: z.coerce.date().optional(),
    lang: z.enum(['ru', 'en']).default('ru'),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
    format: z.enum(['article', 'analysis', 'case', 'personal', 'series']).default('article'),
    tags: z.array(z.string()).default([]),
    source_channel: z.enum(['telegram', 'b17', 'dzen', 'vc', 'linkedin', 'original']).default('original'),
    source_url: z.string().optional(),
    cover: z.string().optional(),
    related: z.array(z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)).max(3).default([]),
    toc: z.array(z.object({
      heading: z.string(),
      label: z.string().optional(),
    })).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

// Профессиональная библиотека (/library/<раздел>/<статья>/): отдельно от клиентского блога.
// Описание полей и порядок выпуска: «(A2-05) Гештальт-подход / 06 Публичная библиотека / Оформление и выпуск / Как выпустить статью» на Диске.
const library = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/library' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    section: z.string(),
    // номер части раздела (с единицы), если раздел разбит на части; number тогда считается внутри части
    part: z.number().int().positive().optional(),
    number: z.number().int().positive(),
    question: z.string(),
    concepts: z.string(),
    support: z.string(),
    // «См. также»: номера статей своего цикла; название берётся из плана раздела, опубликованная становится ссылкой
    see: z.array(z.number().int().positive()).default([]),
    toc: z.array(z.object({ heading: z.string(), label: z.string().optional() })).default([]),
    cover: z.string(),
    og: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, library };
