/*
  Signed upload to Cloudinary. Reads CLOUDINARY_URL from .env.local (never printed).
    node .claude/skills/add-product/upload.mjs <file> <name, e.g. products/mini-easel/front>
    node .claude/skills/add-product/upload.mjs --check
*/
import { createHash } from 'crypto'
import { existsSync, readFileSync } from 'fs'

const line = existsSync('.env.local') && readFileSync('.env.local', 'utf8').match(/^CLOUDINARY_URL=["']?(cloudinary:\/\/[^\s"']+)/m)
if (!line) {
  console.error('No CLOUDINARY_URL=cloudinary://... line in .env.local (see SKILL.md).')
  process.exit(1)
}
const { username: key, password: secret, hostname: cloud } = new URL(line[1])
const [file, publicId] = process.argv.slice(2)
if (file === '--check') {
  console.log(`Key found for cloud "${cloud}".`)
  process.exit(0)
}
if (!file || !publicId) throw new Error('usage: upload.mjs <file> <name>')

const params = { public_id: publicId, timestamp: Math.floor(Date.now() / 1000) }
const toSign = Object.keys(params).sort().map((name) => `${name}=${params[name]}`).join('&')
const body = new FormData()
for (const [name, value] of Object.entries(params)) body.set(name, String(value))
body.set('api_key', key)
body.set('signature', createHash('sha1').update(toSign + secret).digest('hex'))
body.set('file', new Blob([readFileSync(file)]), 'upload')

const response = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: 'POST', body })
const result = await response.json()
if (!response.ok) {
  console.error(`Upload failed (${response.status}): ${result.error?.message}`)
  process.exit(1)
}
console.log(`Uploaded ${result.public_id} (${result.width}x${result.height}) ${result.secure_url}`)
