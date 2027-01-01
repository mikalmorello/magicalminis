/*
  Writes a real HTML file for each page, with its own title, description and
  link preview, plus the sitemap. Link previews don't run the app's scripts,
  so these tags have to be in the file itself.
*/
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'fs'
import { join } from 'path'
import { ABOUT_INTRO } from '../src/data/about.js'
import { SITE_TITLE } from '../src/data/site.js'

const SITE_URL = 'https://magicalminishop.com'

// The home page artwork. Previews don't use the designers' photos.
const SHARE_IMAGE = {
  url: `${SITE_URL}/social/magical-minis.jpg`,
  alt: 'The Magical Minis octopus holding a featured mini in front of a rainbow',
}

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'))

const escape = (text) =>
  String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function listPages(env) {
  const products = readJson('src/data/products.json')
  const designers = readJson('src/data/designers.json')
  const names = new Intl.ListFormat('en-US').format(designers.map((d) => d.name))

  // A product with a hosted photo shares that photo, padded to the preview shape.
  const productImage = (product) => {
    const cloud = env.VITE_IMAGE_PROVIDER === 'cloudinary' && env.VITE_CLOUDINARY_CLOUD_NAME
    if (!cloud || !product.imageKey) return SHARE_IMAGE
    const shape = 'f_jpg,q_auto,w_1200,h_630,c_pad,b_rgb:f9dbe4'
    return {
      url: `https://res.cloudinary.com/${cloud}/image/upload/${shape}/${product.imageKey}`,
      alt: product.name,
    }
  }

  return [
    { route: '', description: ABOUT_INTRO },
    { route: 'about', title: 'About', description: `Meet ${names}, the designers behind Magical Minis.` },
    { route: 'products', title: 'All products', description: 'Browse every mini from Magical Minis, or pick a designer.' },
    { route: 'designers', title: 'Design team', description: `The Magical Minis design team: ${names}.` },
    { route: 'contact', title: 'Contact', description: 'Questions about Magical Minis? Get in touch.' },
    ...products.map((product) => {
      const ids = [product.designer ?? []].flat()
      const designer = designers.find((d) => d.id === ids[0])
      const by = ids.length > 1 ? 'a collab mini' : `a mini${designer ? ` by ${designer.name}` : ''}`
      return {
        route: `products/${product.id}`,
        title: product.name,
        description: `${product.name}, ${by} from Magical Minis.`,
        image: productImage(product),
      }
    }),
    ...designers.map((designer) => ({
      route: `designers/${designer.id}`,
      title: designer.name,
      description: `Tiny designs by ${designer.name} at Magical Minis.`,
    })),
  ]
}

// GitHub Pages serves folders with a trailing slash.
const address = (route) => `${SITE_URL}/${route ? `${route}/` : ''}`

function renderPage(template, { route, title, description, image = SHARE_IMAGE }) {
  const fullTitle = title ? `${title} · ${SITE_TITLE}` : SITE_TITLE
  const property = (name, value) => `<meta property="${name}" content="${escape(value)}" />`
  const tags = [
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${address(route)}" />`,
    property('og:type', 'website'),
    property('og:site_name', 'Magical Minis'),
    property('og:title', fullTitle),
    property('og:description', description),
    property('og:url', address(route)),
    property('og:image', image.url),
    property('og:image:width', 1200),
    property('og:image:height', 630),
    property('og:image:alt', image.alt),
    '<meta name="twitter:card" content="summary_large_image" />',
  ]

  return template
    .replace(/\s*<meta name="description"[^>]*>/, '')
    .replace(/<title>.*<\/title>/, () => `<title>${escape(fullTitle)}</title>\n    ${tags.join('\n    ')}`)
}

export function writePages(env, outDir = 'dist') {
  const template = readFileSync(join(outDir, 'index.html'), 'utf8')
  const pages = listPages(env)

  // GitHub Pages serves 404.html for unknown addresses, so the app still opens.
  writeFileSync(
    join(outDir, '404.html'),
    template.replace('</title>', '</title>\n    <meta name="robots" content="noindex" />'),
  )

  for (const page of pages) {
    mkdirSync(join(outDir, page.route), { recursive: true })
    writeFileSync(join(outDir, page.route, 'index.html'), renderPage(template, page))
  }

  const urls = pages.map((page) => `  <url><loc>${address(page.route)}</loc></url>`)
  writeFileSync(
    join(outDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
  )
  writeFileSync(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

  // GitHub Pages reads these two.
  try {
    copyFileSync('CNAME', join(outDir, 'CNAME'))
  } catch {
    // no custom domain
  }
  writeFileSync(join(outDir, '.nojekyll'), '')
}
