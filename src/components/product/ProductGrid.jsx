import { useLayoutEffect, useRef, useState } from 'react'
import ProductCard from './ProductCard'
import { packRows } from './packRows'
import './product-grid.scss'

/*
  As many columns as fit. Rows are kept full, with wide cards taking two
  columns, and a row that cannot be filled sits in the middle of the page.
*/
function ProductGrid({ products }) {
  const ref = useRef(null)
  const [layout, setLayout] = useState({ columns: 1, column: 0, gap: 0 })

  useLayoutEffect(() => {
    const grid = ref.current
    const measure = () => {
      const style = getComputedStyle(grid)
      const gap = parseFloat(style.columnGap) || 0
      const minimum = parseFloat(style.getPropertyValue('--product-card-width')) || 280
      const width = grid.clientWidth
      const columns = Math.max(1, Math.floor((width + gap) / (minimum + gap)))
      // Rounded down, so a full row never wraps early.
      setLayout({ columns, gap, column: Math.floor((width - (columns - 1) * gap) / columns) })
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(grid)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="product-grid" ref={ref}>
      {packRows(products, layout.columns).map(({ product, span }) => (
        <div
          key={product.id}
          className="product-grid__item"
          style={{ width: span * layout.column + (span - 1) * layout.gap }}
        >
          <ProductCard {...product} />
        </div>
      ))}
    </div>
  )
}

export default ProductGrid
