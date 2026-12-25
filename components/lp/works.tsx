import type { Post } from "@/lib/blog"
import { WORK_IMAGES } from "@/lib/site"
import { Arrow } from "./icons"
import s from "./lp.module.css"
import { Reveal } from "./reveal"

export function Works({ posts, loading }: { posts: Post[]; loading: boolean }) {
  if (!loading && posts.length === 0) return null

  return (
    <section id="works" className={s.works} aria-busy={loading}>
      <Reveal as="h2" effect="wipe">
        作品
      </Reveal>
      <div className={s.worksGrid}>
        {posts.length === 0 && [0, 1].map((i) => <div key={i} className={s.workEmpty} />)}
        {posts.map((post) => {
          const custom = WORK_IMAGES[post.id]
          const src = custom?.src ?? post.image
          return (
            <a key={post.id} className={s.work} href={post.link} target="_blank" rel="noopener noreferrer">
              <Reveal effect="panel" className={s.photo} style={{ background: custom?.background }}>
                {src && (
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    className={custom?.fit === "contain" ? s.contain : s.cover}
                  />
                )}
              </Reveal>
              <div className={s.workText}>
                <div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </div>
                <Arrow external />
              </div>
            </a>
          )
        })}
      </div>
    </section>
  )
}
