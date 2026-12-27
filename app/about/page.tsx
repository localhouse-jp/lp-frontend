import { Arrow } from "@/components/lp/icons"
import s from "@/components/lp/lp.module.css"
import { Shell } from "@/components/lp/shell"
import { pageMetadata } from "@/lib/metadata"
import { GOLD_SPONSOR, LINKS } from "@/lib/site"

export const metadata = pageMetadata({
  path: "/about",
  title: "LOCALHOUSEとは | 近畿大学近くの学生向けハッカースペース",
  description:
    "LOCALHOUSE（ローカルハウス）は、東大阪市の一軒家を使った学生向けハッカースペースです。使える設備、利用料と条件、これまでの作品とハッカソン、八戸ノ里駅からのアクセス、見学と参加の方法をまとめました。",
})

const BLOG = "https://blog.localhouse.jp"

function Out({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

export default function AboutPage() {
  return (
    <Shell>
      <main className={`${s.legal} ${s.about}`}>
        <h1>LOCALHOUSEとは</h1>
        <section>
          <img
            src="/lp/house-night.webp"
            alt="夜、窓に明かりがついたLOCALHOUSEの外観"
            width={1920}
            height={1200}
          />
          <h2>東大阪にある、学生のためのハッカースペース</h2>
          <p>
            LOCALHOUSE（ローカルハウス）は、大阪府東大阪市の一軒家を使った、学生ITエンジニアのためのコミュニティスペースです。近畿大学の近くにあり、24時間365日利用できます。
          </p>
          <p>
            ハッカースペースとは、プログラマーやエンジニア、デザイナーなどが集まり、ものづくりや研究開発、学習をする共有の場所のことです。大学生が気軽に集まって、プログラミングや創作を楽しめる場所がほしい。そう考えた近畿大学の学生、廣瀬悠人が立ち上げました。
          </p>
          <p>メンバーは近畿大学や大阪工業大学などの53人です。</p>
        </section>
        <section>
          <h2>使える設備</h2>
          <h3>ソフトウェア開発</h3>
          <p>
            デュアルディスプレイのデスク、ゲーミングPC、4Kモニターのある「もくもくルーム」があります。サーバーもあるので、クラウドの料金を気にせずに試せます。
          </p>
          <h3>ハードウェア開発</h3>
          <p>3Dプリンター、Raspberry Pi、Arduinoなどがあります。予約が必要なのは、一部の特殊な機材だけです。</p>
          <h3>長くいるための設備</h3>
          <p>フリードリンクのあるLDK、シャワー、仮眠スペースがあります。防犯カメラと電子錠も備えています。</p>
        </section>
        <section>
          <h2>利用料と条件</h2>
          <p>
            学生は無料です。スポンサーの支援で運営しています。利用には学生証の確認が必要です。一般の方の利用はお断りしていますが、短期での利用や、ハッカソンなどイベントでの利用は歓迎します。
          </p>
          <p>イベントやワークショップには、メンバーでなくても参加できるものがあります。</p>
        </section>
        <section>
          <h2>これまでの作品とイベント</h2>
          <ul>
            <li>
              <Out href={`${BLOG}/?p=110`}>もう遅れないモン</Out>
              ：電車とバスの運行情報を表示するデジタルサイネージ。近畿大学情報学部E館に設置
            </li>
            <li>
              <Out href={`${BLOG}/?p=166`}>いないいないBAR</Out>：カメラに向けた表情で味が変わるドリンクバー
            </li>
            <li>
              <Out href={`${BLOG}/?p=158`}>nIpxel</Out>：手の向きと振りの強さに応じて振動する、グローブ型コントローラー
            </li>
            <li>
              <Out href={`${BLOG}/?p=108`}>果樹園管理システム</Out>
              ：「第1回 田舎テック 農業編」で最優秀賞を受賞
            </li>
            <li>
              <Out href={`${BLOG}/?p=100`}>Wake up ハッカソン</Out>
              ：{GOLD_SPONSOR.name}と開催した、空き家活用がテーマの4日間のハッカソン
            </li>
          </ul>
          <p>
            これからのイベントは<Out href={LINKS.connpass}>connpass</Out>で案内しています。
          </p>
        </section>
        <section>
          <h2>アクセス</h2>
          <p>
            〒577-0804 大阪府東大阪市中小阪3-10-13。最寄駅は近鉄奈良線の八戸ノ里駅で、徒歩12分です（
            <Out href={LINKS.map}>地図を開く</Out>
            ）。駐輪は場合により2台まで、駐車場はありません。
          </p>
        </section>
        <section>
          <h2>見学と参加</h2>
          <p>見学の予約と参加の申し込みは、フォームで受け付けています。</p>
          <div className={s.aboutLinks}>
            <a className={s.button} href={LINKS.visit} target="_blank" rel="noopener noreferrer">
              見学予約
              <Arrow external />
            </a>
            <a className={s.button} href={LINKS.join} target="_blank" rel="noopener noreferrer">
              参加申し込み
              <Arrow external />
            </a>
          </div>
        </section>
      </main>
    </Shell>
  )
}
