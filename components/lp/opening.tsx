"use client"

import { useEffect } from "react"
import { LOGO_LEFT, LOGO_PANES, LOGO_RIGHT } from "./icons"
import s from "./lp.module.css"

const OPENING_KEY = "lh-opened"
// 扉が開き始めるまでの時間(ミリ秒)。CSS の openingLeft / openingRight と合わせる
const DOOR_DELAY = 1050

// 同じタブで2回目以降は、描画される前に飛ばす
const skipScript = `try{if(sessionStorage.getItem("${OPENING_KEY}"))document.documentElement.dataset.opened="1"}catch(e){}`

// 扉が開き始めるまでの残り時間。扉を出さないときは 0
export function openingDelay() {
  return document.documentElement.dataset.opened ? 0 : Math.max(0, DOOR_DELAY - performance.now())
}

// ロゴの窓に明かりがつき、赤い扉が左右に開く。動きはすべてCSSなので、読み込み中でも止まらない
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
        <div className={s.openingLeft}>
          <svg viewBox="0 0 518 402" fill="currentColor">
            <path d={LOGO_LEFT} />
          </svg>
        </div>
        <div className={s.openingRight}>
          <svg viewBox="0 0 518 402" fill="currentColor">
            <path d={LOGO_RIGHT} />
          </svg>
        </div>
        <div className={s.openingWindow}>
          <svg viewBox="0 0 518 402">
            {LOGO_PANES.map(([x, y]) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="70" height="70" />
            ))}
          </svg>
        </div>
      </div>
    </>
  )
}
