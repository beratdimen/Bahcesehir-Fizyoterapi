import { PageHero, ImageCards, ContactStrip } from '../../components/page-content'
import { services } from '../../data/content'
export const metadata = { title: 'Hizmetlerimiz' }
export default function ServicesPage() { return <><PageHero eyebrow="HAREKETİNİZE ALAN AÇIN" title="Size iyi gelen" italic="hareketi keşfedin." description="İhtiyaçlarınız ve hedefleriniz doğrultusunda, hareketin her halinde yanınızdayız." /><section className="wrap section-pad"><ImageCards items={services} base="hizmetler" /></section><ContactStrip /></> }
