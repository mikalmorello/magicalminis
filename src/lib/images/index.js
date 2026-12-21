/*
  Image URLs, independent of where images are hosted.

  Product data stores only a neutral image key (e.g. "products/mini-easel/front"),
  never a URL. This module turns a key into a URL using the host chosen in .env,
  so swapping hosts means changing env values, not the JSON or components.

  To add a host: write an adapter in this folder that returns { url(key, opts),
  supportsResize }, then register it in ADAPTERS below.

  Env (see .env.example):
    VITE_IMAGE_PROVIDER        cloudinary | static
    VITE_CLOUDINARY_CLOUD_NAME for cloudinary
    VITE_IMAGE_BASE_URL        for static (e.g. https://images.magicalminishop.com)
*/
import { createCloudinary } from './cloudinary'
import { createStaticHost } from './static-host'

const env = import.meta.env

const ADAPTERS = {
  cloudinary: () => env.VITE_CLOUDINARY_CLOUD_NAME && createCloudinary({ cloudName: env.VITE_CLOUDINARY_CLOUD_NAME }),
  static: () => env.VITE_IMAGE_BASE_URL && createStaticHost({ baseUrl: env.VITE_IMAGE_BASE_URL }),
}

const adapter = ADAPTERS[env.VITE_IMAGE_PROVIDER]?.() ?? null

// Returns null when no host is configured, so callers can fall back to local images.
export function imageUrl(key, options) {
  if (!key || !adapter) return null
  return adapter.url(key, options)
}

// Responsive srcSet; undefined if unconfigured or the host can't resize.
export function imageSrcSet(key, widths = [300, 600, 900]) {
  if (!key || !adapter?.supportsResize) return undefined
  return widths.map((w) => `${adapter.url(key, { width: w })} ${w}w`).join(', ')
}
