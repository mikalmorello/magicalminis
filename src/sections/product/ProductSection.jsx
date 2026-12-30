import ProductGrid from '../../components/product/ProductGrid'
import { getProducts } from '../../data/products'
import './product-section.scss'

const products = getProducts()

function ProductSection() {
  return (
    <section className="product-section" id="products" aria-label="Latest designs">
      <div className="product-section__sand" aria-hidden="true" />
      <div className="product-section__layout">
        <div className="product-section__products">
          <ProductGrid products={products} />
        </div>
      </div>
    </section>
  )
}

export default ProductSection
