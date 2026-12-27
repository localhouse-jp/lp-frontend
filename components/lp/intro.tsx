import Link from "next/link"
import { Arrow } from "./icons"
import s from "./lp.module.css"
import { Reveal } from "./reveal"

export function Intro() {
  return (
    <section className={s.intro}>
      <Reveal as="h2" effect="wipe">
        LOCALHOUSEとは
      </Reveal>
      <div className={s.introText}>
        <p>
          LOCALHOUSE（ローカルハウス）は、近畿大学の近くにある、学生ITエンジニアのためのコミュニティスペースです。24時間365日開いていて、学生は無料で使えます。
        </p>
        <Link className={s.introLink} href="/about">
          詳しく見る
          <Arrow />
        </Link>
      </div>
    </section>
  )
}
