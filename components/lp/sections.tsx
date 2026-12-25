import { FAQ, GOLD_SPONSOR, LINKS, SUPPORTERS } from "@/lib/site"
import { Arrow } from "./icons"
import s from "./lp.module.css"
import { Reveal } from "./reveal"

export function Motto() {
  return (
    <section className={s.motto}>
      <Reveal as="p" effect="wipe">
        <span>自分たちの課題は、</span>
        <span>自分たちの手で解決する。</span>
      </Reveal>
    </section>
  )
}

// 同じ家を、夜・朝・昼・夕の4枚で斜めに割って見せる
const DAY_SLICES = [
  { time: "night", polygon: "0% 0, 29% 0, 23% 100%, 0% 100%" },
  { time: "dawn", polygon: "29.3% 0, 54% 0, 48% 100%, 23.3% 100%" },
  { time: "day", polygon: "54.3% 0, 79% 0, 73% 100%, 48.3% 100%" },
  { time: "dusk", polygon: "79.3% 0, 100% 0, 100% 100%, 73.3% 100%" },
]

export function AroundTheClock() {
  return (
    <section className={s.day} aria-label="24時間365日、窓の明かりが消えない家">
      {DAY_SLICES.map(({ time, polygon }) => (
        <div key={time} className={s.daySlice} style={{ clipPath: `polygon(${polygon})` }}>
          <img src={`/lp/house-${time}.webp`} alt="" className={s.cover} loading="lazy" />
        </div>
      ))}
    </section>
  )
}

export function Sponsors() {
  return (
    <section id="sponsors" className={s.sponsors}>
      <Reveal as="h2" effect="wipe">
        スポンサー
      </Reveal>
      <div className={s.sponsorGrid}>
        <a className={s.sponsorGold} href={GOLD_SPONSOR.href} target="_blank" rel="noopener noreferrer">
          <img src={GOLD_SPONSOR.logo} alt={GOLD_SPONSOR.name} />
        </a>
        {SUPPORTERS.map(({ name, href }) =>
          href ? (
            <a key={name} className={s.supporter} href={href} target="_blank" rel="noopener noreferrer">
              {name}
            </a>
          ) : (
            <span key={name} className={s.supporter}>
              {name}
            </span>
          ),
        )}
        <a className={s.button} href={LINKS.donate} target="_blank" rel="noopener noreferrer">
          支援する
          <Arrow external />
        </a>
      </div>
    </section>
  )
}

export function Access() {
  return (
    <section id="access" className={s.access}>
      <Reveal as="h2" effect="wipe">
        アクセス
      </Reveal>
      <Reveal effect="panel" className={s.accessPhoto}>
        <img
          src="/lp/path.webp"
          alt="八戸ノ里駅から赤いベランダの家まで、12本の街灯が続く夜の街"
          className={s.cover}
          loading="lazy"
        />
        <p className={s.station}>八戸ノ里</p>
      </Reveal>
      <div className={s.address}>
        <dl>
          <dt>最寄駅</dt>
          <dd>
            <span>近鉄奈良線 八戸ノ里駅</span>から<span>徒歩12分</span>
          </dd>
          <dt>住所</dt>
          <dd>
            <span>〒577-0804</span> <span>大阪府東大阪市中小阪3-10-13</span>
          </dd>
        </dl>
        <a className={s.button} href={LINKS.map} target="_blank" rel="noopener noreferrer">
          地図を開く
          <Arrow external />
        </a>
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section id="faq" className={s.faq}>
      <h2>よくある質問</h2>
      <div>
        {FAQ.map(({ q, a }) => (
          <details key={q}>
            <summary>
              {q}
              <svg
                className={s.plus}
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke="#b3200f"
                strokeWidth="1.8"
              >
                <path d="M12 5V19M5 12H19" />
              </svg>
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function Door() {
  return (
    <section className={s.door} aria-label="見学と参加">
      <img src="/lp/door.webp" alt="明かりのついた、開いた玄関" className={s.cover} loading="lazy" />
      <div className={s.doorLinks}>
        <a className={s.doorLink} href={LINKS.visit} target="_blank" rel="noopener noreferrer">
          見学予約
          <Arrow external />
        </a>
        <a className={s.doorLink} href={LINKS.join} target="_blank" rel="noopener noreferrer">
          参加申し込み
          <Arrow external />
        </a>
      </div>
    </section>
  )
}
