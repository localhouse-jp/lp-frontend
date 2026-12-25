import type { MouseEvent } from "react"
import s from "./lp.module.css"

const JUMP: Keyframe[] = [
  { transform: "none", easing: "cubic-bezier(.2,.7,.4,1)" },
  { transform: "translateY(-46%) rotate(-5deg)", offset: 0.42, easing: "cubic-bezier(.6,0,.8,.4)" },
  { transform: "translateY(0) scaleY(.88)", offset: 0.82 },
  { transform: "none" },
]

function jump(event: MouseEvent<HTMLElement>) {
  event.currentTarget.firstElementChild?.animate(JUMP, { duration: 560 })
}

// 1枚の横長画像にコマを並べ、CSS の steps() で送る。暗い部屋では目の光る画像に切り替える
function Sprite({ name, frames, seconds, className = "", hasDark = true }: SpriteProps) {
  const style = (file: string) => ({
    backgroundImage: `url(/lp/${file}.webp)`,
    backgroundSize: `${frames * 100}% 100%`,
    animationDuration: `${seconds}s`,
    animationTimingFunction: `steps(${frames}, jump-none)`,
  })
  return (
    <span className={`${s.sprite} ${className}`}>
      <span className={s.spriteLit} style={style(name)} />
      {hasDark && <span className={s.spriteDark} style={style(`${name}-dark`)} />}
    </span>
  )
}

interface SpriteProps {
  name: string
  frames: number
  seconds: number
  className?: string
  hasDark?: boolean
}

const dim = (lit: boolean) => (lit ? "" : s.dim)

export function Cats({ lit }: { lit: { mokumoku: boolean; ldk: boolean; tatami: boolean } }) {
  return (
    <>
      <button type="button" className={`${s.cat} ${s.catRoof}`} aria-label="屋根の上の猫" onClick={jump}>
        <span className={s.catBody}>
          <Sprite name="cat-roof" frames={16} seconds={3.6} hasDark={false} />
        </span>
      </button>
      <button
        type="button"
        className={`${s.cat} ${s.catRide} ${dim(lit.mokumoku)}`}
        aria-label="ロボット掃除機に乗る猫"
        onClick={jump}
      >
        <span className={s.catBody}>
          <Sprite name="cat-ride" frames={16} seconds={2.4} className={s.catTurn} />
        </span>
      </button>
      <button type="button" className={`${s.cat} ${s.catWalk} ${dim(lit.ldk)}`} aria-label="歩き回る猫" onClick={jump}>
        <span className={s.catBody}>
          <span className={s.catTurn}>
            <Sprite name="cat-walk" frames={12} seconds={0.9} className={s.whileWalking} />
            <Sprite name="cat-sit" frames={16} seconds={3} className={s.whileSitting} />
          </span>
        </span>
      </button>
      <button
        type="button"
        className={`${s.cat} ${s.catSleep} ${dim(lit.tatami)}`}
        aria-label="布団で眠る猫"
        onClick={jump}
      >
        <span className={s.catBody}>
          <Sprite name="cat-sleep" frames={12} seconds={3.4} />
        </span>
      </button>
    </>
  )
}
