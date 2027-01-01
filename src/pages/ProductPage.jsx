import { Fragment, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageLayout from '../components/layout/PageLayout'
import NewBadge from '../components/product/NewBadge'
import ProductGrid from '../components/product/ProductGrid'
import { getDesignerById } from '../data/designers'
import { getProductById, getProducts } from '../data/products'
import './product-page.scss'

const AVAILABILITY = {
  available: 'Available',
  sold_out: 'Sold out',
  coming_soon: 'Coming soon',
}

/*
  A proposed layout: the parts a product page needs, ready to be designed.
  Text facts come from fields of the same name in products.json; until a
  product has one, it reads "To be added".
*/
const FACTS = [
  { field: 'dimensions', label: 'Dimensions' },
  { field: 'materials', label: 'Materials' },
  { field: 'ageGuidance', label: 'Recommended age' },
  { field: 'care', label: 'Care' },
]
function ProductDetails({ product }) {
  const [viewIndex, setViewIndex] = useState(0)
  const [failed, setFailed] = useState([])
  // The first picture always shows; an extra view only if its image loads.
  const views = product.views.filter((each, index) => index === 0 || !failed.includes(each.src))
  const view = views[viewIndex] ?? views[0]
  const imageFailed = failed.includes(view.src)
  const markFailed = (src) => setFailed((all) => (all.includes(src) ? all : [...all, src]))
  const makers = product.designerIds.map(getDesignerById).filter(Boolean)
  const collab = makers.length > 1

  return (
    <article className="product-detail">
      <div className="product-detail__gallery">
        <div className="product-detail__media">
          {product.isNew && <NewBadge className="product-detail__badge">new</NewBadge>}
          <img
            className="product-detail__image"
            src={imageFailed ? product.fallbackImage : view.src}
            alt={imageFailed ? '' : view.alt}
            onError={() => view.src !== product.fallbackImage && markFailed(view.src)}
          />
          {imageFailed && <span className="product-detail__sample">sample image</span>}
        </div>

        {views.length > 1 && (
          <ul className="product-detail__views">
            {views.map((each, index) => (
              <li key={each.src}>
                <button
                  type="button"
                  className="product-detail__view"
                  aria-label={`Show view ${index + 1}: ${each.alt}`}
                  aria-pressed={each === view}
                  onClick={() => setViewIndex(index)}
                >
                  <img
                    src={failed.includes(each.src) ? product.fallbackImage : each.src}
                    alt=""
                    onError={() => each.src !== product.fallbackImage && markFailed(each.src)}
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="product-detail__info">
        <h1 className="product-detail__name">{product.name}</h1>
        <p className="product-detail__price">${product.price.toFixed(2)}</p>
        <p className="product-detail__description">
          {product.description ?? 'A short description of this mini will go here.'}
        </p>

        {makers.length > 0 && (
          <Link
            className="product-detail__creator"
            to={collab ? '/designers' : `/designers/${makers[0].id}`}
          >
            <span className="product-detail__creator-photos">
              {makers.map((maker) => (
                <img key={maker.id} src={maker.photo} alt={collab ? maker.name : ''} />
              ))}
            </span>
            Made by {collab ? 'a collab or artists' : makers[0].name}
          </Link>
        )}

        <dl className="product-detail__facts">
          <dt>Availability</dt>
          <dd>{AVAILABILITY[product.availability] ?? 'To be added'}</dd>
          {FACTS.map(({ field, label }) => (
            <Fragment key={field}>
              <dt>{label}</dt>
              <dd>{product[field] ?? 'To be added'}</dd>
            </Fragment>
          ))}
        </dl>

        <div className="product-detail__buy">
          <label className="product-detail__quantity">
            Quantity
            <input type="number" min="1" defaultValue="1" disabled />
          </label>
          <button type="button" className="product-detail__cart" disabled>
            Add to cart
          </button>
        </div>
        <p className="product-detail__note">Ordering is not open while we are in beta.</p>
        <p className="product-detail__note">Free shipping on orders over $20.</p>
      </div>
    </article>
  )
}

/* Other products, ones sharing a designer first. */
function MoreMinis({ product }) {
  const shares = (other) => other.designerIds.some((id) => product.designerIds.includes(id))
  const others = getProducts()
    .filter((other) => other.id !== product.id)
    .sort((a, b) => shares(b) - shares(a))
    .slice(0, 3)

  return (
    <section className="product-more" aria-labelledby="more-minis">
      <h2 id="more-minis" className="page__title">
        You might also like
      </h2>
      <ProductGrid products={others} />
    </section>
  )
}

function ProductPage() {
  const { id } = useParams()
  const product = getProductById(id)

  if (!product) {
    return (
      <PageLayout title="Product not found">
        <p className="page__text">Product not found.</p>
        <p className="page__text">
          <Link to="/products">See all products</Link>
        </p>
      </PageLayout>
    )
  }

  return (
    <PageLayout title={product.name}>
      <p className="page__text">
        <Link to="/products">All products</Link>
      </p>
      {/* key: a different product starts fresh, with its own image state */}
      <ProductDetails key={product.id} product={product} />
      <MoreMinis product={product} />
    </PageLayout>
  )
}

export default ProductPage
