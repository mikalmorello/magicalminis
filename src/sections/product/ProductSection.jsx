import ProductCard from '../../components/product/ProductCard'
import { getProducts } from '../../data/products'
import './product-section.scss'

const products = getProducts()

function ProductSection() {
  return (
    <section className="product-section" id="products" aria-label="Latest designs">
      <div className="product-section__sand" aria-hidden="true" />
      <div className="product-section__layout">
        <div className="product-section__products">
          <div className="product-section__grid">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductSection
