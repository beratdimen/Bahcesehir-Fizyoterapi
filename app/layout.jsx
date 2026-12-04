import { DM_Sans, Playfair_Display } from 'next/font/google'
import SiteLayout from '../components/layout'
import './globals.css'

const sans = DM_Sans({ subsets: ['latin'], variable: '--font-dm' })
const serif = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata = {
  title: { default: 'Bahçeşehir Fizyoterapi | Hareketle İyi Yaşa', template: '%s | Bahçeşehir Fizyoterapi' },
  description: 'Bahçeşehir Fizyoterapi: fizyoterapi, manuel terapi, Schroth terapi, skolyoz ve kifoz, klinik pilates ve hamile pilatesi.',
}
export const viewport = { themeColor: '#edf4f0' }

export default function RootLayout({ children }) {
  return <html lang="tr" className={`bg-background ${sans.variable} ${serif.variable}`}><body className="font-sans"><SiteLayout>{children}</SiteLayout></body></html>
}
