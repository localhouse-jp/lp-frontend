"use client"

import { useCallback, useEffect, useState } from "react"
import { fetchAllPosts, type Posts } from "@/lib/blog"
import { AroundTheClock } from "./around-the-clock"
import { Hero } from "./hero"
import { Intro } from "./intro"
import { Members } from "./members"
import { News } from "./news"
import { Opening, openingDelay } from "./opening"
import { Access, Door, Faq, Sponsors } from "./sections"
import { Shell } from "./shell"
import { Space } from "./space"
import { Works } from "./works"

// 書き出し時に取った記事をまず表示し、開いたあとに最新へ差し替える
function useLatestPosts(initial: Posts) {
  const [posts, setPosts] = useState(initial)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()
    fetchAllPosts(initial, controller.signal).then((latest) => {
      if (controller.signal.aborted) return
      setPosts(latest)
      setLoading(false)
    })
    return () => controller.abort()
  }, [initial])

  return { posts, loading }
}

export function Landing({ initialPosts }: { initialPosts: Posts }) {
  const { posts, loading } = useLatestPosts(initialPosts)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    // ロゴの窓に明かりがつくのに合わせて、映像を頭から始める
    const start = window.setTimeout(() => setPlaying(!reduced.matches), reduced.matches ? 0 : openingDelay())
    const onChange = () => reduced.matches && setPlaying(false)
    reduced.addEventListener("change", onChange)
    return () => {
      clearTimeout(start)
      reduced.removeEventListener("change", onChange)
    }
  }, [])

  const toggle = useCallback(() => setPlaying((value) => !value), [])
  const stop = useCallback(() => setPlaying(false), [])

  return (
    <>
      <Opening />
      <Shell overlayHeader paused={!playing}>
        <main>
          <h1 className="sr-only">LOCALHOUSE ローカルハウス 東大阪の学生ITエンジニアコミュニティ</h1>
          <Hero playing={playing} onToggle={toggle} onBlocked={stop} />
          <Intro />
          <Space />
          <Works posts={posts.projects} loading={loading} />
          <AroundTheClock />
          <News posts={posts} loading={loading} />
          <Members />
          <Sponsors />
          <Access />
          <Faq />
          <Door />
        </main>
      </Shell>
    </>
  )
}
