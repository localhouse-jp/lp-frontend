"use client"

import { useEffect, useRef, useState } from "react"
import s from "./lp.module.css"

const TIMES = [
  { id: "night", name: "夜" },
  { id: "dawn", name: "朝" },
  { id: "day", name: "昼" },
  { id: "dusk", name: "夕方" },
]

const TILT = 6 // 境目の傾き(上端と下端の横のずれ、%)
const NARROW = 7 // ほかの時間帯が広がったときに残る幅(%)

// index 番目の時間帯の形。active があれば、その時間帯だけを大きく広げる
function shape(index: number, active: number | null) {
  const edge = (i: number) => {
    if (i === 0) return 0
    if (active === null) return i * 25 + TILT / 2
    return i <= active ? i * NARROW + TILT / 2 : 100 - (TIMES.length - i) * NARROW + TILT / 2
  }
  const isFirst = index === 0
  const isLast = index === TIMES.length - 1
  const left = isFirst ? 0 : edge(index) + 0.15
  const right = isLast ? 100 : edge(index + 1) - 0.15
  return `polygon(${left}% 0, ${right}% 0, ${isLast ? 100 : right - TILT}% 100%, ${isFirst ? 0 : left - TILT}% 100%)`
}

// 同じ家の、夜・朝・昼・夕。触れた時間帯が横に広がる
export function AroundTheClock() {
  const section = useRef<HTMLElement>(null)
  const [active, setActive] = useState<number | null>(null)
  const timers = useRef<number[]>([])
  const stopDemo = () => timers.current.forEach(clearTimeout)

  // 初めて見えたときに一巡させ、触れると動くことを伝える
  useEffect(() => {
    if (!section.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        const steps = [0, 1, 2, 3, null]
        timers.current = steps.map((step, i) => window.setTimeout(() => setActive(step), 300 + i * 620))
      },
      { threshold: 0.6 },
    )
    observer.observe(section.current)
    return () => {
      observer.disconnect()
      stopDemo()
    }
  }, [])

  const select = (index: number | null) => {
    stopDemo()
    setActive(index)
  }

  return (
    <section
      ref={section}
      className={s.day}
      aria-label="24時間365日、窓の明かりが消えない家"
      onPointerLeave={(event) => event.pointerType === "mouse" && select(null)}
    >
      {TIMES.map(({ id, name }, index) => (
        <button
          key={id}
          type="button"
          className={s.daySlice}
          aria-label={`${name}の家を広げる`}
          aria-pressed={active === index}
          style={{ clipPath: shape(index, active) }}
          onPointerEnter={(event) => event.pointerType === "mouse" && select(index)}
          onClick={(event) => {
            const byMouse = (event.nativeEvent as PointerEvent).pointerType === "mouse"
            select(!byMouse && active === index ? null : index)
          }}
        >
          <img src={`/lp/house-${id}.webp`} alt="" className={s.cover} loading="lazy" />
        </button>
      ))}
    </section>
  )
}
