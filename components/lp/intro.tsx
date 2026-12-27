import Link from "next/link"
import { Arrow } from "./icons"
import s from "./lp.module.css"

// 言葉の途中で折り返さないよう、文節ごとに分ける
const PHRASES = [
  "LOCALHOUSE（ローカルハウス）は、",
  "近畿大学の近くにある、",
  "学生ITエンジニアのための",
  "コミュニティスペースです。",
  "24時間365日開いていて、",
  "学生は無料で使えます。",
]

// 映像のすぐ後で、ここが何の場所かを伝える
export function Intro() {
  return (
    <section className={s.intro} aria-label="LOCALHOUSEの紹介">
      <p>
        {PHRASES.map((phrase) => (
          <span key={phrase} className={s.phrase}>
            {phrase}
          </span>
        ))}
      </p>
      <Link className={s.introLink} href="/about">
        LOCALHOUSEについて
        <Arrow />
      </Link>
    </section>
  )
}
