import { Link } from 'react-router-dom'
import PageLayout from '../components/layout/PageLayout'
import Ribbon from '../components/team/Ribbon'
import TeamCard from '../components/team/TeamCard'
import { designers } from '../data/designers'
import './design-team-page.scss'

function DesignTeamPage() {
  return (
    <PageLayout title="Design team" className="page--water">
      <div className="design-team">
        <Ribbon as="h1">Meet the design team</Ribbon>
        <ul className="design-team__list">
          {designers.map((designer) => (
            <li key={designer.id} className="design-team__member">
              <TeamCard
                to={`/designers/${designer.id}`}
                name={designer.name}
                photo={designer.photo}
                decorations={designer.decorations}
                style={designer.style}
              />
              <p className="design-team__about">{designer.about}</p>
              <Link className="design-team__link" to={`/products?designer=${designer.id}`}>
                See designs by {designer.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PageLayout>
  )
}

export default DesignTeamPage
