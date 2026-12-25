"use client"

import { useEffect, useRef } from "react"
import s from "./lp.module.css"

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
    if (!playing) {
      element.pause()
      return
    }

    // React は muted 属性を出力しないことがあり、付いていないと自動再生が止められる
    element.muted = true
    element.play().catch((error: DOMException) => {
      if (error.name !== "AbortError") onBlocked()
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
      >
        {/* スマホには中央だけを縦長に切り出した軽い版を渡す */}
        <source src="/lp/film-sp.mp4" type="video/mp4" media="(max-width: 760px)" />
        <source src="/lp/film.mp4" type="video/mp4" />
      </video>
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
