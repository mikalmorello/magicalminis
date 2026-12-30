import designersData from './designers.json'
import allie from '../assets/team/allie.png'
import jack from '../assets/team/jack.png'
import maia from '../assets/team/maia.png'

const photos = { allie, jack, maia }

export const designers = designersData.map((designer) => ({
  ...designer,
  photo: photos[designer.id],
}))

export function getDesignerById(id) {
  return designers.find((designer) => designer.id === id)
}
