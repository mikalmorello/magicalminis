import PageLayout from '../components/layout/PageLayout'
import ProductGrid from '../components/product/ProductGrid'
import { getProducts } from '../data/products'

const products = getProducts()

function ProductsPage() {
  return (
    <PageLayout title="All products">
      <h1 className="page__title">All products</h1>
      <ProductGrid products={products} centered />
    </PageLayout>
  )
}

export default ProductsPage
