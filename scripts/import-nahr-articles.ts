import 'dotenv/config'
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import mongoose from 'mongoose'
import BlogPostModel from '../src/lib/models/BlogPost'

type Article = {
  title: string
  slug: string
  lang: 'en' | 'ar'
  dir?: string
  meta_title: string
  meta_description: string
  focus_keyword: string
  secondary_keywords: string[]
  category: string
  tags: string[]
  reading_time: string
  alternate_lang_slug: string
  schema: string
  body: string
}

const contentRoot = path.join(process.cwd(), 'content-import', 'nahr-articles')

function scalar(value: string): string {
  const trimmed = value.trim()
  if (trimmed.startsWith('"') && trimmed.endsWith('"')) return JSON.parse(trimmed)
  if (trimmed.startsWith("'") && trimmed.endsWith("'")) return trimmed.slice(1, -1).replace(/''/g, "'")
  return trimmed
}

function parseArticle(source: string): Article {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) throw new Error('Article is missing YAML front matter')

  const fields: Record<string, string | string[]> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([a-z_]+):\s*(.*)$/)
    if (!field) continue
    const [, key, value] = field
    fields[key] = value.startsWith('[') && value.endsWith(']')
      ? value.slice(1, -1).split(',').map((item) => scalar(item))
      : scalar(value)
  }

  let body = match[2].trim()
  const required = ['title', 'slug', 'lang', 'meta_title', 'meta_description', 'category', 'reading_time']
  for (const key of required) {
    if (typeof fields[key] !== 'string' || !fields[key]) throw new Error(`Article is missing ${key}`)
  }
  const duplicateTitle = body.match(/^#\s+(.+?)(?:\r?\n+|$)/)
  if (duplicateTitle?.[1].trim() === fields.title) {
    body = body.slice(duplicateTitle[0].length).trim()
  }
  if (!body) throw new Error(`Article ${String(fields.slug)} has no body`)
  if (fields.lang !== 'en' && fields.lang !== 'ar') throw new Error(`Unsupported language: ${fields.lang}`)

  return {
    ...(fields as Omit<Article, 'body'>),
    secondary_keywords: (fields.secondary_keywords as string[] | undefined) ?? [],
    tags: (fields.tags as string[] | undefined) ?? [],
    body,
  } as Article
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function inlineMarkdown(value: string): string {
  const code: string[] = []
  let html = escapeHtml(value).replace(/`([^`]+)`/g, (_match, text: string) => {
    const token = `\u0000${code.length}\u0000`
    code.push(`<code>${text}</code>`)
    return token
  })
  html = html
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\n]+)\*/g, '<em>$1</em>')
  return html.replace(/\u0000(\d+)\u0000/g, (_match, index: string) => code[Number(index)])
}

function markdownToHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  const html: string[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i].trim()
    if (!line) { i++; continue }

    const fence = line.match(/^```(.*)$/)
    if (fence) {
      const code: string[] = []
      i++
      while (i < lines.length && !/^\s*```/.test(lines[i])) code.push(lines[i++])
      if (i < lines.length) i++
      const language = fence[1].trim().replace(/[^\w-]/g, '')
      html.push(`<pre><code${language ? ` class="language-${language}"` : ''}>${escapeHtml(code.join('\n'))}</code></pre>`)
      continue
    }

    const heading = line.match(/^(#{2,6})\s+(.+)$/)
    if (heading) {
      const level = heading[1].length
      html.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`)
      i++
      continue
    }

    const list = line.match(/^\s*([-*+] |\d+[.)] )(.*)$/)
    if (list) {
      const ordered = /^\d/.test(list[1])
      const tag = ordered ? 'ol' : 'ul'
      const items: string[] = []
      while (i < lines.length) {
        const item = lines[i].trim().match(/^([-*+] |\d+[.)] )(.*)$/)
        if (!item || /^\d/.test(item[1]) !== ordered) break
        items.push(`<li>${inlineMarkdown(item[2])}</li>`)
        i++
      }
      html.push(`<${tag}>${items.join('')}</${tag}>`)
      continue
    }

    const paragraph = [line]
    i++
    while (i < lines.length && lines[i].trim() &&
      !/^#{2,6}\s/.test(lines[i].trim()) &&
      !/^```/.test(lines[i].trim()) &&
      !/^\s*([-*+] |\d+[.)] )/.test(lines[i])) {
      paragraph.push(lines[i].trim())
      i++
    }
    html.push(`<p>${inlineMarkdown(paragraph.join(' '))}</p>`)
  }
  return html.join('\n')
}

async function loadLanguage(language: 'en' | 'ar'): Promise<Article[]> {
  const directory = path.join(contentRoot, language)
  const files = (await readdir(directory)).filter((file) => file.endsWith('.md')).sort()
  return Promise.all(files.map(async (file) => parseArticle(await readFile(path.join(directory, file), 'utf8'))))
}

async function main() {
  const [english, arabic] = await Promise.all([loadLanguage('en'), loadLanguage('ar')])
  if (english.length !== 8 || arabic.length !== 8) {
    throw new Error(`Expected 8 articles per language; found EN=${english.length}, AR=${arabic.length}`)
  }

  const arabicSlugs = new Set(arabic.map((article) => article.slug))
  const englishSlugs = new Set(english.map((article) => article.slug))
  for (const article of english) {
    if (!arabicSlugs.has(article.slug) || article.alternate_lang_slug !== `ar/${article.slug}`) {
      throw new Error(`English/Arabic pair missing or mismatched for ${article.slug}`)
    }
  }
  for (const article of arabic) {
    if (!englishSlugs.has(article.slug) || article.alternate_lang_slug !== article.slug) {
      throw new Error(`Arabic/English pair missing or mismatched for ${article.slug}`)
    }
  }

  if (process.argv.includes('--dry-run')) {
    console.log(`Validated ${english.length} English articles and ${arabic.length} Arabic articles (${englishSlugs.size} reciprocal pairs). No database changes made.`)
    return
  }

  const pairs = new Map<string, { en: Article; ar: Article }>()
  for (const article of english) pairs.set(article.slug, { en: article, ar: undefined as unknown as Article })
  for (const article of arabic) pairs.get(article.slug)!.ar = article

  const date = new Date().toISOString().slice(0, 10)
  const operations = [...pairs].map(([slug, { en, ar }]) => ({
    updateOne: {
      filter: { slug },
      update: {
        $set: {
          slug,
          title: en.title,
          excerpt: en.meta_description,
          category: en.category,
          tags: en.tags,
          focusKeyword: en.focus_keyword,
          secondaryKeywords: en.secondary_keywords,
          author: 'TechParadice',
          date,
          readingTime: en.reading_time,
          body: [markdownToHtml(en.body)],
          published: true,
          titleAr: ar.title,
          excerptAr: ar.meta_description,
          categoryAr: ar.category,
          tagsAr: ar.tags,
          focusKeywordAr: ar.focus_keyword,
          secondaryKeywordsAr: ar.secondary_keywords,
          readingTimeAr: ar.reading_time,
          bodyAr: [markdownToHtml(ar.body)],
          metaTitle: en.meta_title,
          metaDescription: en.meta_description,
          metaKeywords: en.secondary_keywords,
          metaTitleAr: ar.meta_title,
          metaDescriptionAr: ar.meta_description,
          metaKeywordsAr: ar.secondary_keywords,
          publishedAr: true,
          draft: true,
          importSource: 'nahr-articles',
        },
      },
      upsert: true,
    },
  }))

  const uri = process.env.MONGODB_URI
  if (!uri) throw new Error('MONGODB_URI is required to import articles into the existing blog CMS')
  await mongoose.connect(uri)
  try {
    const slugs = [...pairs.keys()]
    if (process.argv.includes('--verify')) {
      const posts = await BlogPostModel.find({ slug: { $in: slugs } }).lean()
      const bySlug = new Map(posts.map((post) => [post.slug, post]))
      const missing = slugs.filter((slug) => !bySlug.has(slug))
      const invalid = slugs.filter((slug) => {
        const post = bySlug.get(slug)
        return !post || post.importSource !== 'nahr-articles' || post.draft !== true ||
          post.published !== true || post.publishedAr !== true || !post.body?.[0] || !post.bodyAr?.[0]
      })
      if (missing.length || invalid.length || posts.length !== slugs.length) {
        throw new Error(`Verification failed: found ${posts.length}/8 posts; missing=${missing.join(',')}; invalid=${invalid.join(',')}`)
      }
      console.log(`Verified ${posts.length} bilingual draft posts in MongoDB; all 8 have both languages, body content, and draft=true.`)
      return
    }

    const existingPosts = await BlogPostModel.find({ slug: { $in: slugs } }, { slug: 1, importSource: 1 }).lean()
    const conflicts = existingPosts.filter((post) => post.importSource !== 'nahr-articles').map((post) => post.slug)
    if (conflicts.length) {
      throw new Error(`Refusing to overwrite existing blog posts with these slugs: ${conflicts.join(', ')}`)
    }
    const result = await BlogPostModel.bulkWrite(operations, { ordered: true })
    console.log(`Imported ${pairs.size} bilingual draft pairs (${result.upsertedCount} created, ${result.modifiedCount} updated).`)
  } finally {
    await mongoose.disconnect()
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
