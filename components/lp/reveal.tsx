"use client"

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import s from "./lp.module.css"

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect

interface RevealProps {
  as?: "div" | "h2" | "p"
  // panel: 赤い板が左から開いて写真が出る / wipe: 文字が左から出る
  effect: "panel" | "wipe"
  className?: string
  style?: CSSProperties
  onReveal?: () => void
  children: ReactNode
}

// JavaScriptが動かない環境や「視差効果を減らす」設定では、隠さずそのまま表示する
export function Reveal({ as: Tag = "div", effect, className = "", style, onReveal, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const callback = useRef(onReveal)
  callback.current = onReveal
  const [state, setState] = useState<"plain" | "armed" | "open">("plain")

  useIsoLayoutEffect(() => {
    const element = ref.current
    if (!element || !("IntersectionObserver" in window)) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    setState("armed")
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        setState("open")
        callback.current?.()
      },
      { rootMargin: "0px 0px -12% 0px" },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const stateClass = {
    plain: "",
    armed: effect === "panel" ? s.panelArmed : s.wipeArmed,
    open: effect === "panel" ? s.panelOpen : s.wipeOpen,
  }[state]

  return (
    <Tag
      ref={ref as never}
      className={[effect === "panel" ? s.panel : "", stateClass, className].filter(Boolean).join(" ")}
      style={style}
    >
      {children}
    </Tag>
  )
}
