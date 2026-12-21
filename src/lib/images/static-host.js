// Adapter for any host that serves files as-is from a base URL: Cloudflare R2
// behind a custom domain, S3/CloudFront, Supabase Storage, or your own /public folder.
// No on-the-fly resizing, so upload web-sized WebP files.
export function createStaticHost({ baseUrl }) {
  const base = baseUrl.replace(/\/+$/, '')
  const url = (key) => `${base}/${key}`
  return { url, supportsResize: false }
}
