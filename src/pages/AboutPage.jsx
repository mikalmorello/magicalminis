import { Link } from 'react-router-dom'
import PageLayout from '../components/layout/PageLayout'
import TeamCard from '../components/team/TeamCard'
import { ABOUT_INTRO } from '../data/about'
import { designers } from '../data/designers'
import './about-page.scss'

function AboutPage() {
  return (
    <PageLayout title="About" className="page--water about-page" fullWidth>
      <div className="about-page__intro">
        <h1 className="page__title">About Magical Minis</h1>
        <p className="page__text">{ABOUT_INTRO}</p>
      </div>

      {designers.map((designer) => (
        <section
          key={designer.id}
          className="about-page__band"
          style={{ '--band': designer.style['--team-card-bg'] }}
          aria-labelledby={`about-${designer.id}`}
        >
          <div className="about-page__inner">
            <TeamCard
              to={`/designers/${designer.id}`}
              name={designer.name}
              photo={designer.photo}
              decorations={designer.decorations}
              style={designer.style}
            />
            <div className="about-page__story">
              <h2 id={`about-${designer.id}`} className="about-page__name">
                {designer.name}
              </h2>
              <p>{designer.about}</p>
              <Link to={`/products?designer=${designer.id}`}>See designs by {designer.name}</Link>
            </div>
          </div>
        </section>
      ))}
    </PageLayout>
  )
}

export default AboutPage
