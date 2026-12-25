"use client"

import Link from "next/link"
import { useRef, type ReactNode } from "react"
import { LINKS, NAV } from "@/lib/site"
import { Arrow, Logo } from "./icons"
import s from "./lp.module.css"

export function Header() {
  const menu = useRef<HTMLDetailsElement>(null)
  const close = () => menu.current?.removeAttribute("open")

  return (
    <header className={s.header}>
      <Link className={s.logo} href="/" aria-label="LOCALHOUSE">
        <Logo />
        LOCALHOUSE
      </Link>
      <div className={s.headerRight}>
        <nav className={s.nav} aria-label="メイン">
          {NAV.map(({ text, href }) => (
            <Link key={href} href={href}>
              {text}
            </Link>
          ))}
        </nav>
        <a className={s.reserve} href={LINKS.visit} target="_blank" rel="noopener noreferrer">
          見学予約
        </a>
        <details className={s.menu} ref={menu}>
          <summary aria-label="メニュー">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 8H21M3 16H21" />
            </svg>
          </summary>
          <nav aria-label="メニュー">
            {NAV.map(({ text, href }) => (
              <Link key={href} href={href} onClick={close}>
                {text}
                <Arrow />
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.footerGrid}>
        <div className={s.footerAddress}>
          <div className={s.logo}>
            <Logo />
            LOCALHOUSE
          </div>
          <p>
            〒577-0804
            <br />
            大阪府東大阪市中小阪3-10-13
          </p>
        </div>
        <div className={s.footerLinks}>
          <b>LOCALHOUSE</b>
          {[...NAV, { text: "よくある質問", href: "/#faq" }].map(({ text, href }) => (
            <Link key={href} href={href}>
              {text}
            </Link>
          ))}
        </div>
        <div className={s.footerLinks}>
          <b>SNS</b>
          <a href={LINKS.x}>X</a>
          <a href={LINKS.instagram}>Instagram</a>
          <a href={LINKS.connpass}>connpass</a>
        </div>
        <div className={s.footerLinks}>
          <b>参加と支援</b>
          <a href={LINKS.visit}>見学予約</a>
          <a href={LINKS.join}>参加申し込み</a>
          <a href={LINKS.donate}>支援する</a>
        </div>
      </div>
      <div className={s.footerBottom}>
        運営 STARTHYPE, Inc.
        <span>
          <Link href="/terms">利用規約</Link>
          <Link href="/privacy">プライバシーポリシー</Link>
        </span>
      </div>
    </footer>
  )
}

export function Shell({ children, paused = false }: { children: ReactNode; paused?: boolean }) {
  return (
    <div className={`${s.root} ${paused ? s.paused : ""}`}>
      <Header />
      {children}
      <Footer />
    </div>
  )
}

export function LegalPage({ title, sections }: { title: string; sections: Array<{ title: string; text: string }> }) {
  return (
    <Shell>
      <main className={s.legal}>
        <h1>{title}</h1>
        {sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </section>
        ))}
      </main>
    </Shell>
  )
}
