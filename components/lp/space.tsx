"use client"

import { useEffect, useRef, useState } from "react"
import { CUTAWAY_ROOMS, ROOMS } from "@/lib/site"
import { Cats } from "./cats"
import s from "./lp.module.css"
import { Reveal } from "./reveal"

function Cutaway() {
  const [lit, setLit] = useState(() => CUTAWAY_ROOMS.map(() => true))
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const setRoom = (index: number, next: (on: boolean) => boolean) =>
    setLit((rooms) => rooms.map((on, i) => (i === index ? next(on) : on)))

  const lightUp = () => {
    setLit(CUTAWAY_ROOMS.map(() => false))
    timers.current = CUTAWAY_ROOMS.map((room, index) =>
      window.setTimeout(() => setRoom(index, () => true), 1100 + room.lightOrder * 260),
    )
  }

  return (
    <Reveal effect="panel" className={s.cutaway} onReveal={lightUp}>
      <div className={s.cutawayStage}>
        <img
          src="/lp/cutaway.webp"
          alt="LOCALHOUSEの家の断面。1階に洗面とシャワー、座卓のあるLDK、和室、玄関。2階にもくもくルーム、納戸、デスクの部屋、ベランダ"
          className={s.cover}
        />
        {CUTAWAY_ROOMS.map(({ name, left, top, width, height }, index) => (
          <button
            key={name}
            type="button"
            className={s.room}
            aria-pressed={lit[index]}
            aria-label={`${name}の明かり`}
            onClick={() => setRoom(index, (on) => !on)}
            style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
          >
            {/* 消灯した家の全体画像を、この部屋の枠に合わせて重ねる */}
            <img
              src="/lp/cutaway-off.webp"
              alt=""
              style={{
                left: `${(-left / width) * 100}%`,
                top: `${(-top / height) * 100}%`,
                width: `${10000 / width}%`,
                height: `${10000 / height}%`,
              }}
            />
          </button>
        ))}
        <Cats lit={{ mokumoku: lit[0], ldk: lit[4], tatami: lit[5] }} />
      </div>
    </Reveal>
  )
}

export function Space() {
  return (
    <section id="space" className={s.space}>
      <Reveal as="h2" effect="wipe">
        施設
      </Reveal>
      <Cutaway />
      <div className={s.roomTrack}>
        <ul>
          {/* 途切れずに流すため、同じ並びを2回置く */}
          {[false, true].flatMap((copy) =>
            ROOMS.map((room) => (
              <li key={`${room.name}-${copy}`} aria-hidden={copy || undefined}>
                <img src={room.image} alt={copy ? "" : `LOCALHOUSEの${room.name}`} className={s.cover} loading="lazy" />
                <p>
                  <b>{room.name}</b>
                  {room.note}
                </p>
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  )
}
