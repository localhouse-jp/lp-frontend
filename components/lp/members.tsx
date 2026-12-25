"use client"

import { useActiveAvatars } from "@/hooks/use-active-avatars"
import { LINKS, MEMBERS, SPONSORS } from "@/lib/site"
import { Arrow } from "./icons"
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
      <div className={s.sponsors}>
        <ul aria-label="スポンサー">
          {SPONSORS.map(({ name, logo, href }) => {
            const label = logo ? <img src={logo} alt={name} /> : name
            return (
              <li key={name}>
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                ) : (
                  label
                )}
              </li>
            )
          })}
        </ul>
        <a className={s.button} href={LINKS.donate} target="_blank" rel="noopener noreferrer">
          支援する
          <Arrow external />
        </a>
      </div>
    </section>
  )
}
