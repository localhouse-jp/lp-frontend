import { LINKS, SITE } from "@/lib/site"

// next/script だと書き出したHTMLに載らないため、素の script で出す
const data = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: "LOCALHOUSE",
      alternateName: ["ローカルハウス", "LOCALHOUSE ローカルハウス"],
      inLanguage: "ja",
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: "LOCALHOUSE",
      alternateName: "ローカルハウス",
      url: `${SITE.url}/`,
      description: SITE.description,
      logo: `${SITE.url}/logo.png`,
      image: `${SITE.url}/ogp.jpg`,
      email: "info@localhouse.jp",
      address: {
        "@type": "PostalAddress",
        postalCode: "577-0804",
        addressRegion: "大阪府",
        addressLocality: "東大阪市",
        streetAddress: "中小阪3-10-13",
        addressCountry: "JP",
      },
      parentOrganization: { "@type": "Organization", name: "STARTHYPE, Inc." },
      sameAs: [LINKS.x, LINKS.instagram, LINKS.connpass, LINKS.blog, "https://github.com/localhouse-jp"],
    },
  ],
}

export function StructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
