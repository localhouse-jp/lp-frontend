export const SITE = {
  url: "https://localhouse.jp",
  title: "LOCALHOUSE（ローカルハウス）| 東大阪の学生ITエンジニアコミュニティ",
  description:
    "LOCALHOUSE（ローカルハウス）は、大阪府東大阪市、近畿大学の近くにある学生ITエンジニアのためのコミュニティスペースです。24時間365日、学生は無料。3DプリンターやゲーミングPC、サーバー、シャワー、仮眠スペースを備えています。見学予約受付中。",
}

export const LINKS = {
  visit: "https://forms.gle/dYPewmnqoh7Z7BdE8",
  join: "https://forms.gle/mqfjzmtAiQnug1qg6",
  donate: "https://donate.stripe.com/aEU2cdayq8194RqeUU",
  blog: "https://blog.localhouse.jp/",
  x: "https://x.com/localhouse_",
  instagram: "https://instagram.com/localhouse.jp",
  connpass: "https://localhouse.connpass.com/",
  map: "https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E9%98%AA%E5%BA%9C%E6%9D%B1%E5%A4%A7%E9%98%AA%E5%B8%82%E4%B8%AD%E5%B0%8F%E9%98%AA3-10-13",
  calendar:
    "https://calendar.google.com/calendar/embed?src=classroom108557204569355481911%40group.calendar.google.com&ctz=Asia%2FTokyo&showTitle=0&showNav=1&showDate=1&showPrint=0&showTabs=1&showCalendars=0&showTz=0",
}

export const NAV = [
  { text: "LOCALHOUSEとは", href: "/about" },
  { text: "施設", href: "/#space" },
  { text: "作品", href: "/#works" },
  { text: "お知らせ", href: "/#news" },
  { text: "メンバー", href: "/#members" },
  { text: "スポンサー", href: "/#sponsors" },
  { text: "アクセス", href: "/#access" },
]

export const ROOMS = [
  { image: "/lp/room-ldk.webp", name: "LDK", note: "フリードリンク" },
  { image: "/lp/room-mokumoku.webp", name: "もくもくルーム", note: "4Kモニター" },
  { image: "/lp/room-desk.webp", name: "デスク", note: "デュアルディスプレイ、ゲーミングPC" },
  { image: "/lp/room-make.webp", name: "機材", note: "3Dプリンター、サーバー、Raspberry Pi、Arduino" },
  { image: "/lp/room-shower.webp", name: "シャワー", note: "" },
  { image: "/lp/room-nap.webp", name: "仮眠スペース", note: "" },
]

// 断面図の上での各部屋の位置(%)。lightOrder はスクロールで現れたときに明かりがつく順番
export const CUTAWAY_ROOMS = [
  { name: "もくもくルーム", left: 9.063, top: 25.357, width: 25.937, height: 29.714, lightOrder: 4 },
  { name: "納戸", left: 35.804, top: 25.357, width: 26.205, height: 29.714, lightOrder: 3 },
  { name: "デスクの部屋", left: 62.634, top: 25.357, width: 19.33, height: 29.714, lightOrder: 5 },
  { name: "洗面とシャワー", left: 9.063, top: 57.857, width: 12.679, height: 30.714, lightOrder: 2 },
  { name: "LDK", left: 22.545, top: 57.857, width: 40.313, height: 30.714, lightOrder: 1 },
  { name: "和室と玄関", left: 63.705, top: 57.857, width: 26, height: 33.6, lightOrder: 0 },
]

// 作品記事のうち、専用の画像を用意したもの(キーはWordPressの記事ID)。無い記事はアイキャッチ画像を使う
export const WORK_IMAGES: Record<number, { src: string; fit?: "contain"; background?: string }> = {
  166: { src: "/lp/work-bar.webp", background: "#7a2413" },
  158: { src: "/lp/work-glove.webp", background: "#17181c" },
  153: { src: "/lp/work-app.webp", fit: "contain", background: "#eceae6" },
  149: { src: "/lp/work-signage.webp", background: "#d5d5d4" },
}

export const MEMBERS = [
  { name: "廣瀬悠人", affiliation: "近畿大学" },
  { name: "xpadev", affiliation: "近畿大学" },
  { name: "Nova", affiliation: "近畿大学" },
  { name: "しお", affiliation: "近畿大学" },
  { name: "tenhou", affiliation: "近畿大学" },
  { name: "鶴田航大", affiliation: "近畿大学" },
  { name: "シュレスタアロク", affiliation: "大阪工業大学" },
  { name: "その他", affiliation: "計53人" },
]

export const GOLD_SPONSOR = {
  name: "タスキホールディングス",
  logo: "/lp/tasuki.svg",
  href: "https://tasuki-holdings.co.jp/",
}

export const SUPPORTERS: Array<{ name: string; href?: string }> = [
  { name: "HIROSSY", href: "https://x.com/hirossy" },
  { name: "ひろせファーム", href: "http://hirose-f.com/" },
  { name: "加藤 翔" },
]

export const FAQ = [
  { q: "一般・短期の利用は?", a: "一般の方は利用できません。短期やハッカソンなどイベントでの利用は歓迎です。" },
  { q: "非会員のイベント参加は?", a: "イベントやワークショップなど、一部は参加できます。" },
  { q: "機材の予約は?", a: "一部の特殊機材のみ予約制です。基本設備は予約不要です。" },
  { q: "セキュリティは?", a: "セキュリティカメラと電子錠、緊急時の連絡体制があります。" },
  { q: "駐輪・駐車は?", a: "駐輪は場合により2台まで。駐車場はありません。" },
  { q: "利用料は?", a: "学生は無料です。学生証を確認します。" },
]
