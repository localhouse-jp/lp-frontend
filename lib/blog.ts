// blog.localhouse.jp(WordPress)の記事を取得する

export type Category = "projects" | "news" | "blog"

const CATEGORY_ID: Record<Category, number> = { projects: 3, news: 5, blog: 6 }
const PER_PAGE: Record<Category, number> = { projects: 9, news: 5, blog: 5 }

export const CATEGORY_LABEL: Record<Category, string> = {
  projects: "作品",
  news: "お知らせ",
  blog: "ブログ",
}

export interface Post {
  id: number
  category: Category
  date: string
  title: string
  excerpt: string
  link: string
  image?: string
}

export type Posts = Record<Category, Post[]>

interface WpPost {
  id: number
  date: string
  link: string
  title: { rendered: string }
  excerpt: { rendered: string }
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url?: string
      media_details?: { sizes?: Record<string, { source_url: string }> }
    }>
  }
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…" }

// APIのタイトルと抜粋はHTMLで届くため、タグを外して文字だけにする
function toText(html: string) {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (all, name) => ENTITIES[name.toLowerCase()] ?? all)
    .replace(/\s+/g, " ")
    .trim()
}

export async function fetchPosts(category: Category, signal?: AbortSignal): Promise<Post[]> {
  const url = `https://blog.localhouse.jp/?rest_route=/wp/v2/posts&per_page=${PER_PAGE[category]}&categories=${CATEGORY_ID[category]}&_embed=wp:featuredmedia`
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`${category}の取得に失敗しました (${response.status})`)
  const data: WpPost[] = await response.json()

  return data.map((post) => {
    const media = post._embedded?.["wp:featuredmedia"]?.[0]
    return {
      id: post.id,
      category,
      date: post.date.slice(0, 10).replaceAll("-", "."),
      title: toText(post.title.rendered),
      excerpt: toText(post.excerpt.rendered),
      link: post.link,
      image: media?.media_details?.sizes?.large?.source_url ?? media?.source_url,
    }
  })
}

// 取れなかった種類は fallback をそのまま使う
export async function fetchAllPosts(fallback?: Posts, signal?: AbortSignal): Promise<Posts> {
  const get = (category: Category) =>
    fetchPosts(category, signal).catch((error) => {
      if (!signal?.aborted) console.error(error)
      return fallback?.[category] ?? []
    })
  const [projects, news, blog] = await Promise.all([get("projects"), get("news"), get("blog")])
  return { projects, news, blog }
}
