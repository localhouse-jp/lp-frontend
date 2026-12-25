"use client"

import { useEffect, useRef } from "react"
import s from "./lp.module.css"

// 映像の再生位置(秒)と、画面に出す時刻(時)の対応。空の色に合わせてある
const CLOCK: Array<[number, number]> = [
  [0, 3],
  [0.17, 4],
  [0.52, 6],
  [0.82, 10],
  [1.22, 14.5],
  [1.62, 19],
  [2.12, 24.5],
  [2.7, 27],
]

function timeAt(seconds: number) {
  const next = CLOCK.findIndex(([t]) => t > seconds)
  let hour = CLOCK[CLOCK.length - 1][1]
  if (next > 0) {
    const [t0, h0] = CLOCK[next - 1]
    const [t1, h1] = CLOCK[next]
    hour = h0 + ((h1 - h0) * (seconds - t0)) / (t1 - t0)
  }
  const minutes = Math.floor((hour % 24) * 60 + 0.01)
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`
}

interface HeroProps {
  playing: boolean
  onToggle: () => void
  onBlocked: () => void
}

export function Hero({ playing, onToggle, onBlocked }: HeroProps) {
  const video = useRef<HTMLVideoElement>(null)
  const clock = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = video.current
    if (!element) return
    if (!playing) {
      element.pause()
      return
    }

    // React は muted 属性を出力しないことがあり、付いていないと自動再生が止められる
    element.muted = true
    element.play().catch((error: DOMException) => {
      if (error.name !== "AbortError") onBlocked()
    })

    let frame = 0
    const tick = () => {
      const text = timeAt(element.currentTime)
      if (clock.current && clock.current.textContent !== text) clock.current.textContent = text
      frame = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(frame)
  }, [playing, onBlocked])

  return (
    <section className={s.hero} aria-label="夜の通りを駆け抜け、明かりのついた家に飛び込む映像">
      <video
        ref={video}
        src="/lp/film.mp4"
        poster="/lp/film-poster.webp"
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
      />
      <span ref={clock} className={s.clock} aria-hidden="true">
        03:00
      </span>
      <button
        type="button"
        className={s.playButton}
        aria-label={playing ? "動きを止める" : "動かす"}
        onClick={onToggle}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="26"
          height="26"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
        >
          <path d={playing ? "M9 6V18M15 6V18" : "M9 6L18 12L9 18Z"} />
        </svg>
      </button>
    </section>
  )
}
