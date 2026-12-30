import { Link, useParams } from 'react-router-dom'
import PageLayout from '../components/layout/PageLayout'
import { getProductById } from '../data/products'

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
      <h1 className="page__title">{product.name}</h1>
      <p className="page__text">Product page coming soon.</p>
      <p className="page__text">
        <Link to="/products">See all products</Link>
      </p>
    </PageLayout>
  )
}

export default ProductPage
