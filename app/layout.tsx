import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google';
import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans_JP } from 'next/font/google';
import Script from "next/script";
import { ReactNode } from "react";
import './globals.css';

// 日本語は1つの太さごとに約100個の@font-faceが付き、最初の表示を遅らせるため、2つに絞る
const plex = IBM_Plex_Sans_JP({ weight: ['400', '600'], preload: false, display: 'swap' });

const title = "LOCALHOUSE ローカルハウス | IT系学生コミュニティ";
const description = "自由と創造性を追求する、学生ITエンジニアのためのオープンコミュニティ";

// next/head は App Router では出力されないため、共有時の画像などはすべてここに書く
export const metadata: Metadata = {
  metadataBase: new URL("https://localhouse.jp"),
  title,
  description,
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "LOCALHOUSE",
    url: "/",
    title,
    description,
    images: [{ url: "/ogp.jpg", width: 1200, height: 630, alt: "夜に明かりが灯るLOCALHOUSEの家の断面。各部屋にパソコンや3Dプリンターが並び、猫がいる" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <Script
        id="ldjson"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "LOCALHOUSE",
            "url": "https://localhouse.jp",
            "description": description,
            "logo": "https://localhouse.jp/favicon.ico",
          }),
        }}
      />
      <Script id="gtag">
        {`(function(w,d,s,l,i){w[l] = w[l] || [];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PWK8KZ9P');`}
      </Script>
      <body
        className={`${plex.className} antialiased`}
      >
        <GoogleTagManager gtmId={"GTM-PWK8KZ9P"} />
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}