import type { Metadata } from "next"

export const OG_IMAGE = {
  url: "/ogp.jpg",
  width: 1200,
  height: 630,
  alt: "夜に明かりが灯るLOCALHOUSEの家の断面。各部屋にパソコンや3Dプリンターが並び、猫がいる",
}

// openGraph はページ側で書くと layout の分が丸ごと置き換わるため、毎回すべて書き出す
export function pageMetadata({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "ja_JP", siteName: "LOCALHOUSE", url: path, title, description, images: [OG_IMAGE] },
  }
}
