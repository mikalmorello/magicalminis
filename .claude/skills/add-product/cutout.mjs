/*
  Removes photo backgrounds and pads each result to a transparent square.
  Run a COPY of this file from a scratch folder that has the two packages:
    npm i @imgly/background-removal-node@1 sharp
    node cutout.mjs <out-dir> front=photo1.jpg box=photo2.jpg
*/
import { removeBackground } from '@imgly/background-removal-node'
import sharp from 'sharp'
import { mkdirSync, readFileSync } from 'fs'

const [out, ...pairs] = process.argv.slice(2)
if (!out || !pairs.length) throw new Error('usage: node cutout.mjs <out-dir> name=photo.jpg ...')
mkdirSync(out, { recursive: true })

for (const pair of pairs) {
  const [name, file] = pair.split('=')
  const input = await sharp(file).rotate().jpeg({ quality: 95 }).toBuffer()
  const result = await removeBackground(new Blob([input], { type: 'image/jpeg' }), { model: 'medium' })
  const { data, info } = await sharp(Buffer.from(await result.arrayBuffer()))
    .trim({ threshold: 10 })
    .toBuffer({ resolveWithObject: true })
  const side = Math.round(Math.max(info.width, info.height) * 1.06)
  const left = Math.floor((side - info.width) / 2)
  const top = Math.floor((side - info.height) / 2)
  await sharp(data)
    .extend({ left, top, right: side - info.width - left, bottom: side - info.height - top, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(`${out}/${name}.png`)
  console.log(`${out}/${name}.png ${side}x${side}`)
}
