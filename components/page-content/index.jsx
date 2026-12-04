import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export function PageHero({ eyebrow, title, italic, description }) {
  return <section className="page-hero"><div className="wrap"><p className="eyebrow">{eyebrow}</p><h1>{title} {italic && <em>{italic}</em>}</h1>{description && <p className="page-description">{description}</p>}</div></section>
}
export function ImageCards({ items, base }) {
  return <div className="listing-grid">{items.map((item) => <Link key={item.slug} href={`/${base}/${item.slug}`} className="listing-card"><div className="listing-image"><img src={item.image} alt="" /><span><ArrowUpRight size={20} /></span></div><p className="card-meta">{item.category}</p><h2>{item.title}</h2><p>{item.description || item.intro}</p></Link>)}</div>
}
export function ContactStrip() {
  return <section className="contact-strip"><div className="wrap contact-strip-inner"><div><p className="eyebrow">BİRLİKTE İYİ HİSSEDELİM</p><h2>İlk adımı birlikte <em>atalım.</em></h2></div><Link href="/iletisim" className="button button-dark">Bize ulaşın <ArrowUpRight size={18} /></Link></div></section>
}
