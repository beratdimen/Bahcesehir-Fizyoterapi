import Header from '../header'
import Footer from '../footer'
import Welcome from '../welcome'

export default function SiteLayout({ children }) {
  return <><Welcome /><Header /><main>{children}</main><Footer /></>
}
