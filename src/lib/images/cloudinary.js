// Cloudinary adapter. Resizes and converts through the URL.
export function createCloudinary({ cloudName }) {
  const url = (key, { width, height, crop = 'fill' } = {}) => {
    const t = ['f_auto', 'q_auto']
    if (width) t.push(`w_${width}`)
    if (height) t.push(`h_${height}`, `c_${crop}`)
    return `https://res.cloudinary.com/${cloudName}/image/upload/${t.join(',')}/${key}`
  }
  return { url, supportsResize: true }
}
