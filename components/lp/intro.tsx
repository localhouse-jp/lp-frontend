import Link from "next/link"
import { Arrow } from "./icons"
import s from "./lp.module.css"
import { Reveal } from "./reveal"

export function Intro() {
  return (
    <section className={s.intro}>
      <Reveal as="h2" effect="wipe">
        <span className={s.phrase}>学生エンジニアが</span>
        <span className={s.phrase}>集まる、</span>
        <br />
        <span className={s.phrase}>東大阪の一軒家</span>
      </Reveal>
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
