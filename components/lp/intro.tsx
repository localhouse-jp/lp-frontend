import Link from "next/link"
import { Arrow } from "./icons"
import s from "./lp.module.css"

export function Intro() {
  return (
    <section className={s.intro}>
      <h2>学生エンジニアが集まる、東大阪の一軒家</h2>
      <div>
        <p>
          LOCALHOUSE（ローカルハウス）は、近畿大学の近くにある、学生ITエンジニアのためのコミュニティスペースです。24時間365日開いていて、学生は無料で使えます。
        </p>
        <Link className={s.button} href="/about">
          LOCALHOUSEとは
          <Arrow />
        </Link>
      </div>
    </section>
  )
}
