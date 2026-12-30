import { Link } from 'react-router-dom'
import PageLayout from '../components/layout/PageLayout'
import { ABOUT_INTRO } from '../data/about'

function AboutPage() {
  return (
    <PageLayout title="About" className="page--water">
      <h1 className="page__title">About Magical Minis</h1>
      <p className="page__text">{ABOUT_INTRO}</p>
      <p className="page__text">More of our story is coming soon.</p>
      <p className="page__text">
        <Link to="/designers">Meet the design team</Link>
      </p>
    </PageLayout>
  )
}

export default AboutPage
