import productsData from './products.json'
import { imageUrl } from '../lib/images'
import placeholderImage from '../assets/products/placeholder.png'

const imageModules = import.meta.glob('../assets/products/*.{png,webp}', {
  eager: true,
  import: 'default',
})

export const MAX_VIEWS = 3

function resolveImage(filename) {
  if (!filename) return placeholderImage
  return imageModules[`../assets/products/${filename}`] ?? placeholderImage
}

function computeNewestIds(products, count = 3) {
  const sorted = [...products].sort(
    (a, b) => new Date(b.addedAt) - new Date(a.addedAt),
  )
  return new Set(sorted.slice(0, count).map((product) => product.id))
}

/* The default picture first, then up to two more views listed in "images". */
function productViews(product, mainImage) {
  const extras = (product.images ?? [])
    .filter((view) => view.id !== product.imageKey)
    .map((view) => ({ src: imageUrl(view.id, { width: 900 }), alt: view.alt }))
    .filter((view) => view.src)
    .slice(0, MAX_VIEWS - 1)

  return [{ src: mainImage, alt: product.name }, ...extras]
}

export function getProducts() {
  const newestIds = computeNewestIds(productsData)

  // Newest first, so new items always lead the page.
  const newestFirst = [...productsData].sort(
    (a, b) => new Date(b.addedAt) - new Date(a.addedAt),
  )

  return newestFirst.map((product) => {
    // A hosted image key wins; otherwise fall back to the bundled local image.
    const image = imageUrl(product.imageKey, { width: 900 }) ?? resolveImage(product.image)

    return {
      ...product,
      // "designer" is one id, or a list of ids for a collab.
      designerIds: [product.designer ?? []].flat(),
      image,
      views: productViews(product, image),
      // Shown, and labeled as a sample, if the hosted image fails to load.
      fallbackImage: resolveImage(product.image),
      isNew: newestIds.has(product.id),
    }
  })
}

/** The one product shown with the octopus at the top (the first marked). */
export function getFeaturedProduct() {
  return getProducts().find((product) => product.featured)
}

export function getProductById(id) {
  return getProducts().find((product) => product.id === id)
}
