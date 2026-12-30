import { useEffect } from 'react'
import SiteHeader from './SiteHeader'
import FooterSection from '../../sections/footer/FooterSection'
import { SITE_TITLE } from '../../data/site'
import './page-layout.scss'

/** Header, content and footer for every page other than the home page. */
function PageLayout({ title, className = '', children }) {
  useEffect(() => {
    document.title = `${title} · ${SITE_TITLE}`
    return () => {
      document.title = SITE_TITLE
    }
  }, [title])

  return (
    <div className={`page ${className}`.trim()}>
      <SiteHeader />
      <main className="page__main">{children}</main>
      <FooterSection />
    </div>
  )
}

export default PageLayout
