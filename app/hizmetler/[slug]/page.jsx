import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { services } from '../../../data/content'
import { ContactStrip } from '../../../components/page-content'

export function generateStaticParams() { return services.map(({ slug }) => ({ slug })) }
export async function generateMetadata({ params }) { const { slug } = await params; const service = services.find((item) => item.slug === slug); return { title: service?.title || 'Hizmetler' } }
export default async function ServiceDetail({ params }) { const { slug } = await params; const service = services.find((item) => item.slug === slug); if (!service) notFound(); return <><section className="detail-section wrap"><Link href="/hizmetler" className="back-link"><ArrowLeft size={16} /> Tüm hizmetler</Link><div className="detail-grid"><div className="detail-copy"><p className="eyebrow">{service.category}</p><h1>{service.title}<span>.</span></h1><p className="detail-lead">{service.description}</p><p>{service.detail}</p><p>Size uygun yaklaşım, bireysel ihtiyaçlarınız ve yapılacak değerlendirme doğrultusunda belirlenir.</p><Link href="/iletisim" className="button button-dark">Bilgi alın <ArrowUpRight size={18} /></Link></div><div className="detail-image"><img src={service.image} alt={`${service.title} için hareket ve terapi çalışması`} /></div></div></section><ContactStrip /></> }
