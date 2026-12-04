import { PageHero, ImageCards, ContactStrip } from '../../components/page-content'
import { articles } from '../../data/content'
export const metadata = { title: 'Blog' }
export default function BlogPage() { return <><PageHero eyebrow="BİLGİ, İLHAM & İYİ YAŞAM" title="Kendinize iyi gelmek için" italic="küçük notlar." description="Hareket, beden farkındalığı ve iyi yaşam üzerine sizin için derlediklerimiz." /><section className="wrap section-pad"><ImageCards items={articles} base="blog" /></section><ContactStrip /></> }
