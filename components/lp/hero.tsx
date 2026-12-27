"use client"

import { useEffect, useRef } from "react"
import { chooseQuality, filmSource, lower } from "./film-quality"
import s from "./lp.module.css"
import { openWindow } from "./opening"

// 映像がこの時間(ミリ秒)止まったままなら、軽い版に切り替える
const STALL_LIMIT = 2500

interface HeroProps {
  playing: boolean
  onToggle: () => void
  onBlocked: () => void
}

export function Hero({ playing, onToggle, onBlocked }: HeroProps) {
  const video = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const element = video.current
    if (!element) return
    let quality = chooseQuality()
    let timer: number | undefined
    element.src = filmSource(quality)

    const clear = () => window.clearTimeout(timer)
    const watch = () => {
      clear()
      timer = window.setTimeout(() => {
        const next = lower(quality)
        if (!next || element.paused || document.hidden) return
        const time = element.currentTime
        quality = next
        element.src = filmSource(next)
        element.currentTime = time
        element.play().catch(() => {})
        watch()
      }, STALL_LIMIT)
    }

    element.addEventListener("waiting", watch)
    element.addEventListener("playing", clear)
    element.addEventListener("playing", openWindow)
    element.addEventListener("pause", clear)
    return () => {
      clear()
      element.removeEventListener("waiting", watch)
      element.removeEventListener("playing", clear)
      element.removeEventListener("playing", openWindow)
      element.removeEventListener("pause", clear)
    }
  }, [])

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
      if (error.name === "AbortError") return
      openWindow()
      onBlocked()
    })
  }, [playing, onBlocked])

  return (
    <section className={s.hero} aria-label="通りを駆け抜けて家の中をめぐり、街の上空から地球へ飛び出し、また通りへ戻る映像">
      <video
        ref={video}
        poster="/lp/film-poster.webp"
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
      />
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
