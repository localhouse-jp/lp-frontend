"use client"

import { useActiveAvatars } from "@/hooks/use-active-avatars"
import { MEMBERS } from "@/lib/site"
import s from "./lp.module.css"
import { Reveal } from "./reveal"

export function Members() {
  const { avatars } = useActiveAvatars()

  return (
    <section id="members" className={s.members}>
      <Reveal as="h2" effect="wipe">
        メンバー
      </Reveal>
      <ul className={s.memberGrid}>
        {MEMBERS.map(({ name, affiliation }) => (
          <li key={name}>
            <b>{name}</b>
            <span>{affiliation}</span>
          </li>
        ))}
      </ul>
      {avatars.length > 0 && (
        <div className={s.avatars}>
          {avatars.map((avatar) => (
            <img key={avatar} src={`https://kitade.localhouse.jp${avatar}`} alt="" loading="lazy" />
          ))}
        </div>
      )}
    </section>
  )
}
