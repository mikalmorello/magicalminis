import ProductCard from './ProductCard'
import './product-grid.scss'

/* `centered` keeps a short or unfinished row in the middle of the page. */
function ProductGrid({ products, centered = false }) {
  return (
    <div className={`product-grid${centered ? ' product-grid--centered' : ''}`}>
      {products.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  )
}

export default ProductGrid
