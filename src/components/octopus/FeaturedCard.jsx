import { useState } from 'react'
import { Link } from 'react-router-dom'
import SquiggleLine from '../product/SquiggleLine'
import NewBadge from '../product/NewBadge'
import './featured-card.scss'

/** The featured product, held by the octopus at the top of the page. */
function FeaturedCard({ id, name, price, image, fallbackImage, isNew }) {
  const [imageFailed, setImageFailed] = useState(false)
  const [whole, cents] = price.toFixed(2).split('.')

  return (
    <div className="featured">
      <p className="featured__label" aria-hidden="true">Featured</p>
      <Link to={`/products/${id}`} className="featured__card" aria-label={`Featured: ${name}, ${price.toFixed(2)}`}>
        {isNew && <NewBadge className="featured__badge">new</NewBadge>}
        <span className="featured__title">{name}</span>
        <SquiggleLine className="featured__squiggle" />
        <span className="featured__price">
          {whole}
          <span className="featured__price-cents">.{cents}</span>
        </span>
        <img
          className="featured__image"
          src={imageFailed ? fallbackImage : image}
          alt=""
          onError={() => image !== fallbackImage && setImageFailed(true)}
        />
      </Link>
    </div>
  )
}

export default FeaturedCard
