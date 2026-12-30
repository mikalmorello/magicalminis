import { useEffect } from 'react'
import SiteHeader from './SiteHeader'
import FooterSection from '../../sections/footer/FooterSection'
import './page-layout.scss'

/** Header, content and footer for every page other than the home page. */
function PageLayout({ title, children }) {
  useEffect(() => {
    document.title = `${title} · Magical Minis`
    return () => {
      document.title = 'Magical Minis'
    }
  }, [title])

  return (
    <div className="page">
      <SiteHeader />
      <main className="page__main">{children}</main>
      <FooterSection />
    </div>
  )
}

export default PageLayout
