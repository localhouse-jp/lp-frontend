import { Arrow } from "@/components/lp/icons"
import s from "@/components/lp/lp.module.css"
import { Reveal } from "@/components/lp/reveal"
import { Access, Door } from "@/components/lp/sections"
import { Shell } from "@/components/lp/shell"
import { pageMetadata } from "@/lib/metadata"
import { GOLD_SPONSOR, LINKS } from "@/lib/site"

export const metadata = pageMetadata({
  path: "/about",
  title: "LOCALHOUSEとは | 近畿大学近くの学生向けハッカースペース",
  description:
    "LOCALHOUSE（ローカルハウス）は、東大阪市の一軒家を使った学生向けハッカースペースです。使える設備、利用料と条件、これまでの作品とハッカソン、八戸ノ里駅からのアクセス、見学と参加の方法をまとめました。",
})

const EQUIPMENT = [
  {
    title: "ソフトウェア開発",
    image: "/lp/room-desk.webp",
    alt: "モニターが3枚並ぶLOCALHOUSEのデスク",
    text: "デュアルディスプレイのデスク、ゲーミングPC、4Kモニターのある「もくもくルーム」があります。サーバーもあるので、クラウドの料金を気にせずに試せます。",
  },
  {
    title: "ハードウェア開発",
    image: "/lp/room-make.webp",
    alt: "LOCALHOUSEの機材棚に並ぶ2台の3Dプリンター",
    text: "3Dプリンター、Raspberry Pi、Arduinoなどがあります。予約が必要なのは、一部の特殊な機材だけです。",
  },
  {
    title: "長くいるための設備",
    image: "/lp/room-ldk.webp",
    alt: "座卓とキッチンのあるLOCALHOUSEのLDK",
    text: "フリードリンクのあるLDK、シャワー、仮眠スペースがあります。防犯カメラと電子錠も備えています。",
  },
]

const TERMS = [
  { term: "利用料", detail: "学生は無料です。スポンサーの支援で運営しています。" },
  { term: "利用できる人", detail: "学生の方。利用には学生証の確認が必要です。一般の方の利用はお断りしています。" },
  { term: "利用時間", detail: "24時間365日" },
  { term: "短期・イベント", detail: "短期での利用や、ハッカソンなどイベントでの利用は歓迎します。" },
  { term: "メンバー以外", detail: "イベントやワークショップには、メンバーでなくても参加できるものがあります。" },
  { term: "駐輪・駐車", detail: "駐輪は場合により2台まで。駐車場はありません。" },
]

// post: blog.localhouse.jp の記事ID
const RESULTS = [
  { post: 166, name: "いないいないBAR", text: "カメラに向けた表情で味が変わるドリンクバー" },
  { post: 158, name: "nIpxel", text: "手の向きと振りの強さに応じて振動する、グローブ型コントローラー" },
  { post: 110, name: "もう遅れないモン", text: "電車とバスの運行情報を表示するデジタルサイネージ。近畿大学情報学部E館に設置" },
  { post: 108, name: "果樹園管理システム", text: "「第1回 田舎テック 農業編」で最優秀賞を受賞" },
  { post: 100, name: "Wake up ハッカソン", text: `${GOLD_SPONSOR.name}と開催した、空き家活用がテーマの4日間のハッカソン` },
]

export default function AboutPage() {
  return (
    <Shell overlayHeader>
      <main>
        <section className={s.aboutHero}>
          <img src="/lp/house-dusk.webp" alt="夕暮れに窓の明かりがついたLOCALHOUSEの外観" className={s.cover} />
          <h1>LOCALHOUSEとは</h1>
        </section>

        <section className={s.lead}>
          <h2>
            <span className={s.phrase}>東大阪にある、</span>
            <span className={s.phrase}>学生のための</span>
            <span className={s.phrase}>ハッカースペース</span>
          </h2>
          <div>
            <p>
              LOCALHOUSE（ローカルハウス）は、大阪府東大阪市の一軒家を使った、学生ITエンジニアのためのコミュニティスペースです。近畿大学の近くにあり、24時間365日利用できます。
            </p>
            <p>
              ハッカースペースとは、プログラマーやエンジニア、デザイナーなどが集まり、ものづくりや研究開発、学習をする共有の場所のことです。大学生が気軽に集まって、プログラミングや創作を楽しめる場所がほしい。そう考えた近畿大学の学生、廣瀬悠人が立ち上げました。
            </p>
            <p>メンバーは近畿大学や大阪工業大学などの53人です。</p>
          </div>
        </section>

        <section className={s.equipment}>
          <Reveal as="h2" effect="wipe">
            使える設備
          </Reveal>
          {EQUIPMENT.map(({ title, image, alt, text }) => (
            <article key={title} className={s.equipmentRow}>
              <Reveal effect="panel" className={s.equipmentPhoto}>
                <img src={image} alt={alt} className={s.cover} loading="lazy" />
              </Reveal>
              <div className={s.equipmentText}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </section>

        <section className={s.terms}>
          <Reveal as="h2" effect="wipe">
            利用条件
          </Reveal>
          <dl>
            {TERMS.map(({ term, detail }) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={s.results}>
          <Reveal as="h2" effect="wipe">
            作品とイベント
          </Reveal>
          <div className={s.resultList}>
            {RESULTS.map(({ post, name, text }) => (
              <a
                key={post}
                className={s.resultRow}
                href={`${LINKS.blog}?p=${post}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <b>{name}</b>
                <span>{text}</span>
                <Arrow external />
              </a>
            ))}
          </div>
          <a className={s.button} href={LINKS.connpass} target="_blank" rel="noopener noreferrer">
            これからのイベント
            <Arrow external />
          </a>
        </section>

        <Access />
        <Door />
      </main>
    </Shell>
  )
}
