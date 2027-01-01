import { Link, useSearchParams } from 'react-router-dom'
import PageLayout from '../components/layout/PageLayout'
import ProductGrid from '../components/product/ProductGrid'
import { designers, getDesignerById } from '../data/designers'
import { getProducts } from '../data/products'
import './products-page.scss'

const products = getProducts()

const FILTERS = [
  { label: 'everyone', to: '/products' },
  ...designers.map((designer) => ({
    id: designer.id,
    label: designer.name,
    to: `/products?designer=${designer.id}`,
  })),
]

function ProductsPage() {
  // The choice lives in the address, so a filtered list can be linked.
  const [params] = useSearchParams()
  const designer = getDesignerById(params.get('designer'))
  const shown = designer ? products.filter((product) => product.designerIds.includes(designer.id)) : products

  return (
    <PageLayout title="All products">
      <h1 className="page__title">All products</h1>
      <nav className="product-filters" aria-label="Filter by designer">
        {FILTERS.map((filter) => (
          <Link
            key={filter.to}
            to={filter.to}
            replace
            className="product-filters__choice"
            aria-current={filter.id === designer?.id ? 'true' : undefined}
          >
            {filter.label}
          </Link>
        ))}
      </nav>
      <ProductGrid products={shown} />
    </PageLayout>
  )
}

export default ProductsPage
