import type { Metadata } from "next"
import { Arrow } from "@/components/lp/icons"
import s from "@/components/lp/lp.module.css"
import { Shell } from "@/components/lp/shell"

export const metadata: Metadata = { title: "ページが見つかりません | LOCALHOUSE" }

export default function NotFound() {
  return (
    <Shell>
      <main className={s.notFound}>
        <img src="/lp/cutaway-off.webp" alt="" className={s.cover} />
        <div>
          <h1>ページが見つかりません</h1>
          <a className={s.button} href="/">
            トップへ
            <Arrow />
          </a>
        </div>
      </main>
    </Shell>
  )
}
