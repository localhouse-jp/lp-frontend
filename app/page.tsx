import { Landing } from "@/components/lp/landing"
import { fetchAllPosts } from "@/lib/blog"
import { pageMetadata } from "@/lib/metadata"
import { SITE } from "@/lib/site"

export const metadata = pageMetadata({ path: "/", title: SITE.title, description: SITE.description })

export default async function Page() {
  const initialPosts = await fetchAllPosts(undefined, AbortSignal.timeout(10_000))
  return <Landing initialPosts={initialPosts} />
}
