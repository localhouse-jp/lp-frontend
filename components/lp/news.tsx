"use client"

import { useState } from "react"
import { CATEGORY_LABEL, type Post, type Posts } from "@/lib/blog"
import { LINKS } from "@/lib/site"
import { Arrow } from "./icons"
import s from "./lp.module.css"
import { Reveal } from "./reveal"

const TABS = [
  { id: "all", label: "すべて" },
  { id: "news", label: "お知らせ" },
  { id: "projects", label: "作品" },
  { id: "blog", label: "ブログ" },
  { id: "calendar", label: "イベント" },
] as const

type Tab = (typeof TABS)[number]["id"]

function select(posts: Posts, tab: Exclude<Tab, "calendar">): Post[] {
  if (tab !== "all") return posts[tab].slice(0, 5)
  return [...posts.news, ...posts.projects, ...posts.blog].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)
}

export function News({ posts, loading }: { posts: Posts; loading: boolean }) {
  const [tab, setTab] = useState<Tab>("all")
  const rows = tab === "calendar" ? [] : select(posts, tab)

  return (
    <section id="news" className={s.news}>
      <Reveal as="h2" effect="wipe">
        お知らせ
      </Reveal>
      <div className={s.newsCard}>
        <div className={s.tabs}>
          {TABS.map(({ id, label }) => (
            <button key={id} type="button" className={s.tab} aria-pressed={tab === id} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </div>
        {tab === "calendar" ? (
          <iframe className={s.calendar} title="イベントカレンダー" src={LINKS.calendar} />
        ) : (
          <div className={s.newsList} aria-live="polite">
            {rows.map((post) => (
              <a key={post.id} className={s.newsRow} href={post.link} target="_blank" rel="noopener noreferrer">
                <time dateTime={post.date.replaceAll(".", "-")}>{post.date}</time>
                <span className={s.kind}>{CATEGORY_LABEL[post.category]}</span>
                <span className={s.newsTitle}>{post.title}</span>
                <Arrow external />
              </a>
            ))}
            {rows.length === 0 && (
              <p className={s.newsEmpty}>{loading ? "読み込み中" : "記事を読み込めませんでした。"}</p>
            )}
          </div>
        )}
      </div>
      <a className={s.button} href={LINKS.blog} target="_blank" rel="noopener noreferrer">
        一覧を見る
        <Arrow external />
      </a>
    </section>
  )
}
