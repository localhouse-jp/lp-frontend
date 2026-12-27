import { GoogleTagManager } from '@next/third-parties/google';
import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans_JP } from 'next/font/google';
import { ReactNode } from "react";
import { StructuredData } from "@/components/lp/structured-data";
import { OG_IMAGE } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import './globals.css';

// 日本語は1つの太さごとに約100個の@font-faceが付き、最初の表示を遅らせるため、2つに絞る
const plex = IBM_Plex_Sans_JP({ weight: ['400', '600'], preload: false, display: 'swap' });

// ページごとの canonical と共有時の情報は pageMetadata で付ける。ここに canonical を書くと全ページに引き継がれてしまう
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  openGraph: { type: "website", locale: "ja_JP", siteName: "LOCALHOUSE", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image" },
  robots: { googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body
        className={`${plex.className} antialiased`}
      >
        <StructuredData />
        <GoogleTagManager gtmId={"GTM-PWK8KZ9P"} />
        {children}
      </body>
    </html>
  );
}
