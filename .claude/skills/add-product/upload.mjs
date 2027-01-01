/*
  Signed upload of every picture in uploads/ to Cloudinary, run by the
  "Upload product images" GitHub workflow. The file's path is its name:
  uploads/products/mini-easel/front.png -> products/mini-easel/front
  The key comes from the CLOUDINARY_URL secret and is never printed.
    node .claude/skills/add-product/upload.mjs --all
*/
import { createHash } from 'crypto'
import { existsSync, readdirSync, readFileSync } from 'fs'
import { join } from 'path'

// Accepts the bare value or the whole "CLOUDINARY_URL=..." line from the console.
const address = process.env.CLOUDINARY_URL?.trim().replace(/^CLOUDINARY_URL=/, '')
if (!address?.startsWith('cloudinary://')) {
  console.error('The CLOUDINARY_URL secret is missing or does not start with cloudinary://')
  process.exit(1)
}
const { username: key, password: secret, hostname: cloud } = new URL(address)

// No uploads folder just means nothing is waiting.
const found = existsSync('uploads') ? readdirSync('uploads', { recursive: true }) : []
const files = found.filter((file) => /\.(png|jpe?g|webp)$/i.test(file))

for (const file of files) {
  const params = { public_id: file.replace(/\.\w+$/, ''), timestamp: Math.floor(Date.now() / 1000) }
  const toSign = Object.keys(params).sort().map((name) => `${name}=${params[name]}`).join('&')
  const body = new FormData()
  for (const [name, value] of Object.entries(params)) body.set(name, String(value))
  body.set('api_key', key)
  body.set('signature', createHash('sha1').update(toSign + secret).digest('hex'))
  body.set('file', new Blob([readFileSync(join('uploads', file))]), 'upload')

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: 'POST', body })
  const result = await response.json()
  if (!response.ok) {
    console.error(`${file}: upload failed (${response.status}): ${result.error?.message}`)
    process.exit(1)
  }
  console.log(`Uploaded ${result.public_id} (${result.width}x${result.height})`)
}
