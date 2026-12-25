"use client"

import { useEffect } from "react"
import { LOGO_LEFT, LOGO_RIGHT } from "./icons"
import s from "./lp.module.css"

const OPENING_KEY = "lh-opened"
// ロゴの窓に明かりがつき、中の映像が走り出すまでの時間(ミリ秒)
const START_DELAY = 450
// 明かりがつく順番(左上・右上・左下・右下)
const PANE_DELAYS = [0.08, 0.15, 0.29, 0.22]

// 同じタブで2回目以降は、描画される前に飛ばす
const skipScript = `try{if(sessionStorage.getItem("${OPENING_KEY}"))document.documentElement.dataset.opened="1"}catch(e){}`

// 映像を始めるまでの残り時間。開く動きを出さないときは 0
export function openingDelay() {
  return document.documentElement.dataset.opened ? 0 : Math.max(0, START_DELAY - performance.now())
}

// ロゴの窓に明かりがつくと、窓の向こうで映像が走っていて、窓がそのまま画面いっぱいに広がる。
// 窓は、暗い板を上下左右と十字に並べた隙間。動きはすべてCSSなので、読み込み中でも止まらない
export function Opening() {
  useEffect(() => {
    try {
      sessionStorage.setItem(OPENING_KEY, "1")
    } catch {
      // 保存できない環境では毎回再生する
    }
  }, [])

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: skipScript }} />
      <div className={s.opening} aria-hidden="true">
        {PANE_DELAYS.map((delay, index) => (
          <div
            key={delay}
            className={s.openingPane}
            style={{
              left: index % 2 ? "50%" : "calc(50% - var(--u) * 80)",
              top: `calc(50% - var(--u) * ${index < 2 ? 195.5 : 115.5})`,
              animationDelay: `${delay}s`,
            }}
          />
        ))}
        <div className={s.openingBarX} />
        <div className={s.openingBarY} />
        <div className={s.openingTop} />
        <div className={s.openingBottom} />
        <div className={s.openingLeft}>
          <svg viewBox="0 0 181 402" fill="currentColor">
            <path d={LOGO_LEFT} />
          </svg>
        </div>
        <div className={s.openingRight}>
          <svg viewBox="337 0 181 402" fill="currentColor">
            <path d={LOGO_RIGHT} />
          </svg>
        </div>
      </div>
    </>
  )
}
