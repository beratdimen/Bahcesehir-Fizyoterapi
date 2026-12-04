import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { articles } from '../../../data/content'
import { ContactStrip } from '../../../components/page-content'
export function generateStaticParams() { return articles.map(({ slug }) => ({ slug })) }
export async function generateMetadata({ params }) { const { slug } = await params; return { title: articles.find((item) => item.slug === slug)?.title || 'Blog' } }
export default async function ArticlePage({ params }) { const { slug } = await params; const article = articles.find((item) => item.slug === slug); if (!article) notFound(); return <><article className="article wrap"><Link href="/blog" className="back-link"><ArrowLeft size={16} /> Tüm yazılar</Link><p className="eyebrow">{article.category}</p><h1>{article.title}<span>.</span></h1><p className="article-lead">{article.intro}</p><div className="article-image"><img src={article.image} alt="" /></div><div className="article-body"><h2>Kendinize zaman ayırın.</h2><p>{article.body}</p><p className="article-note">Bu yazı genel bilgilendirme amaçlıdır; kişisel değerlendirme ve tedavi önerisi yerine geçmez.</p></div></article><ContactStrip /></> }
