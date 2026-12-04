import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return <footer className="footer"><div className="wrap"><div className="footer-top"><div><p className="eyebrow light">DAHA İYİ HİSSETMEYE BİR ADIM</p><h2>Hareket güzel<br /><em>hissettirir.</em></h2></div><Link className="footer-button" href="/iletisim">Birlikte başlayalım <ArrowUpRight size={18} /></Link></div><div className="footer-main"><Link className="brand footer-brand" href="/"><span className="brand-mark">b<span>.</span></span><span className="brand-name">bahçeşehir<small>FİZYOTERAPİ</small></span></Link><p>Hareketinize alan açın,<br />kendinize iyi gelin.</p><div className="footer-links"><Link href="/hakkimizda">Hakkımızda</Link><Link href="/hizmetler">Hizmetler</Link><Link href="/blog">Blog</Link><Link href="/iletisim">İletişim</Link></div><div className="footer-place"><span>BİZİ BULUN</span><p>Bahçeşehir, İstanbul</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Bahçeşehir Fizyoterapi</span><span>İyi hissetmek, hareketle başlar.</span></div></div></footer>
}
