import { useState } from 'react'
import { Link } from 'react-router-dom'
import SquiggleLine from './SquiggleLine'
import NewBadge from './NewBadge'
import './product-card.scss'

function formatPrice(price) {
  const [whole, cents = '00'] = price.toFixed(2).split('.')
  return { whole, cents }
}

function ProductCard({ id, name, price, image, fallbackImage, variant, alignment, size, isNew }) {
  const { whole, cents } = formatPrice(price)
  const [imageFailed, setImageFailed] = useState(false)

  const classNames = [
    'product-card',
    `product-card--${variant}`,
    `product-card--info-${alignment}`,
    size === 'wide' && 'product-card--wide',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Link to={`/products/${id}`} className={classNames} aria-label={`View ${name}`}>
      {isNew && <NewBadge className="product-card__badge">new</NewBadge>}
      <div className="product-card__info">
        <h3 className="product-card__title">{name}</h3>
        <SquiggleLine className="product-card__squiggle" />
        <p className="product-card__price">
          <span className="product-card__price-whole">{whole}</span>
          <span className="product-card__price-cents">.{cents}</span>
        </p>
        <span className="product-card__action" aria-hidden="true">
          <span className="product-card__arrow">
            <svg viewBox="6 6 12 12" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
              <path d="M12 6.65625L7.19531 11.4609L8.25 12.5391L11.25 9.53906V17.25H12.75V9.53906L15.75 12.5391L16.8047 11.4609L12 6.65625Z" fill="currentColor" />
            </svg>
          </span>
        </span>
      </div>
      <div className="product-card__media">
        {image && (
          <img
            className="product-card__image"
            src={imageFailed ? fallbackImage : image}
            alt=""
            onError={() => image !== fallbackImage && setImageFailed(true)}
          />
        )}
        {imageFailed && <span className="product-card__sample">sample image</span>}
      </div>
    </Link>
  )
}

export default ProductCard
