'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'

const links = [['Ana Sayfa', '/'], ['Hakkımızda', '/hakkimizda'], ['Hizmetler', '/hizmetler'], ['Blog', '/blog'], ['İletişim', '/iletisim']]
export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  return <header className="header"><div className="header-inner wrap"><Link className="brand" href="/" onClick={() => setOpen(false)} aria-label="Bahçeşehir Fizyoterapi ana sayfa"><span className="brand-mark">b<span>.</span></span><span className="brand-name">bahçeşehir<small>FİZYOTERAPİ</small></span></Link><nav className={open ? 'nav nav-open' : 'nav'} aria-label="Ana menü">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className={pathname === href || (href !== '/' && pathname.startsWith(href)) ? 'active' : ''}>{label}</Link>)}<Link className="mobile-contact" href="/iletisim" onClick={() => setOpen(false)}>Bize Ulaşın <ArrowUpRight size={16} /></Link></nav><Link className="header-cta" href="/iletisim">Bize Ulaşın <ArrowUpRight size={16} /></Link><button className="menu-toggle" aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div></header>
}
