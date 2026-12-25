import { Landing } from "@/components/lp/landing"
import { fetchAllPosts } from "@/lib/blog"

export default async function Page() {
  const initialPosts = await fetchAllPosts(undefined, AbortSignal.timeout(10_000))
  return <Landing initialPosts={initialPosts} />
}
