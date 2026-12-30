import { Link, useParams } from 'react-router-dom'
import PageLayout from '../components/layout/PageLayout'
import ProductGrid from '../components/product/ProductGrid'
import TeamCard from '../components/team/TeamCard'
import { getDesignerById } from '../data/designers'
import { getProducts } from '../data/products'

function DesignerPage() {
  const { id } = useParams()
  const designer = getDesignerById(id)

  if (!designer) {
    return (
      <PageLayout title="Designer not found">
        <p className="page__text">Designer not found.</p>
        <p className="page__text">
          <Link to="/#team">Meet the design team</Link>
        </p>
      </PageLayout>
    )
  }

  const products = getProducts().filter((product) => product.designer === designer.id)

  return (
    <PageLayout title={designer.name}>
      <div className="page__profile">
        <TeamCard
          name={designer.name}
          photo={designer.photo}
          decorations={designer.decorations}
          style={designer.style}
        />
      </div>
      <h1 className="page__title">Designs by {designer.name}</h1>
      <p className="page__text">More about {designer.name} coming soon.</p>
      <ProductGrid products={products} />
    </PageLayout>
  )
}

export default DesignerPage
