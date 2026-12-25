// 1枚目の映像を、通信環境に合わせて選ぶ

export type Quality = "low" | "standard" | "high"

interface NetworkInformation {
  saveData?: boolean
  effectiveType?: string
  downlink?: number
}

const SUFFIX: Record<Quality, string> = { low: "-low", standard: "", high: "-high" }

// 高画質版が必要とする速さ(Mbps)。映像の約1.5〜2倍。Chrome の downlink は10で頭打ちになる
const REQUIRED_MBPS = { wide: 9, tall: 5 }

const isTall = () => window.matchMedia("(max-width: 760px)").matches

// スマホには中央だけを縦長に切り出した版を渡す
export function filmSource(quality: Quality) {
  return `/lp/film${isTall() ? "-sp" : ""}${SUFFIX[quality]}.mp4`
}

// 回線の速さを教えてくれないブラウザ(Safari・Firefox)では、このページの読み込みにかかった時間から見積もる。
// 小さなファイルは実際より遅く出るため、速いと誤ることは少ない
function measuredMbps() {
  const speeds = (performance.getEntriesByType("resource") as PerformanceResourceTiming[])
    .filter(({ transferSize, responseEnd, requestStart }) => transferSize > 30_000 && responseEnd > requestStart)
    .map(({ transferSize, responseEnd, requestStart }) => (transferSize * 8) / (responseEnd - requestStart) / 1000)
  return speeds.length ? Math.max(...speeds) : undefined
}

export function chooseQuality(): Quality {
  const network = (navigator as Navigator & { connection?: NetworkInformation }).connection
  if (network?.saveData) return "low"
  if (network?.effectiveType && network.effectiveType !== "4g") return "low"

  const mbps = network?.downlink ?? measuredMbps()
  if (mbps === undefined) return "standard"
  if (mbps < 2) return "low"
  return mbps >= (isTall() ? REQUIRED_MBPS.tall : REQUIRED_MBPS.wide) ? "high" : "standard"
}

export function lower(quality: Quality): Quality | undefined {
  return quality === "high" ? "standard" : quality === "standard" ? "low" : undefined
}
