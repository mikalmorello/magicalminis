import { Fragment } from 'react'
import body from '../../assets/octopus/octopus.svg'
import backLeft from '../../assets/octopus/octopus-back-left.svg'
import backRight from '../../assets/octopus/octopus-back-right.svg'
import sideLeft from '../../assets/octopus/octopus-left.svg'
import sideRight from '../../assets/octopus/octopus-right.svg'
import frontLeft from '../../assets/octopus/octopus-front-left.svg'
import frontRight from '../../assets/octopus/octopus-front-right.svg'
import FeaturedCard from './FeaturedCard'
import './octopus.scss'

/*
  The octopus is split into pieces that sit between the wave layers, so
  each wave can pass in front of some limbs and behind others.

  Each piece is placed in rainbow units (1 unit = 1/1158 of the rainbow's
  width, the rainbow SVG's viewBox width), so the octopus scales with the
  rainbow it sits in. `x` is the piece's left edge measured from the
  rainbow's center line; `y` is its top edge measured from the wave line
  it is anchored to (1, 2 or 3), plus an optional `dy` in pixels. `w` is
  the piece's SVG viewBox width.

  Every limb ends in a straight cut edge where it would join the body.
  Each limb is placed so that edge stays hidden through its whole sway:
  back and side arms tuck their edge behind the body; the front arms tuck
  theirs just under wave 3's troughs. Because the waves keep a fixed
  pixel height while the octopus scales with the rainbow, the front arms
  are pinned to wave 3 in pixels (`dy`) rather than in rainbow units.
*/
const PIECES = {
  // Behind wave 1: arm tips that reach up out of the water.
  back: [
    { id: 'back-left', src: backLeft, x: -187, y: -67, w: 123, wave: 1 },
    { id: 'back-right', src: backRight, x: 68, y: -67, w: 123, wave: 1 },
  ],
  // Between wave 1 and wave 2: the body and its side arms.
  middle: [
    { id: 'side-left', src: sideLeft, x: -228, y: -39, w: 165, wave: 1 },
    { id: 'side-right', src: sideRight, x: 38, y: -41, w: 165, wave: 1 },
    { id: 'body', src: body, x: -123, y: -174, w: 246, wave: 1 },
  ],
  // Between wave 2 and wave 3: front arms poking up from the water.
  front: [
    { id: 'front-left', src: frontLeft, x: -113, y: -81, dy: 10, w: 107, wave: 3 },
    { id: 'front-right', src: frontRight, x: 4, y: -81, dy: 10, w: 107, wave: 3 },
  ],
}

/*
  The pose used while a product is featured: the octopus holds its card.
  Measured from the design at 1440px: `x` from the center line, `y` from
  wave line 3, and `w`, all in design pixels, scaled by --feature-scale.
*/
const FEATURE_PIECES = {
  back: [
    { id: 'back-left', src: backLeft, x: -225, y: -214, w: 169 },
    { id: 'back-right', src: backRight, x: 63, y: -214, w: 168 },
  ],
  middle: [
    { id: 'side-left', src: sideLeft, x: -276, y: -174, w: 220 },
    { id: 'side-right', src: sideRight, x: 62, y: -174, w: 220 },
    { id: 'body', src: body, x: -130, y: -375, w: 266 },
  ],
  front: [
    { id: 'front-left', src: frontLeft, x: -218, y: -69, w: 148 },
    { id: 'front-right', src: frontRight, x: 77, y: -69, w: 148 },
  ],
}

function OctopusLayer({ depth, featured }) {
  return (
    <div
      className={`octopus octopus--${depth}${featured ? ' octopus--featured' : ''}`}
      aria-hidden="true"
    >
      {(featured ? FEATURE_PIECES : PIECES)[depth].map((piece) => (
        <img
          key={piece.id}
          className={`octopus__piece octopus__piece--${piece.id}`}
          src={piece.src}
          alt=""
          draggable="false"
          style={{
            '--x': piece.x,
            '--y': piece.y,
            '--dy': `${piece.dy ?? 0}px`,
            '--w': piece.w,
            '--wave-line': `var(--wave-line-${piece.wave ?? 3})`,
          }}
        />
      ))}
    </div>
  )
}

/**
 * Inlays for WaveBackground: one per gap, from behind wave 1 to behind wave 3.
 * With a featured product, its card sits under the front arms and wave 3.
 */
export function getOctopusInlays(product) {
  const featured = Boolean(product)
  return [
    <OctopusLayer key="back" depth="back" featured={featured} />,
    <OctopusLayer key="middle" depth="middle" featured={featured} />,
    <Fragment key="front">
      {product && <FeaturedCard {...product} />}
      <OctopusLayer depth="front" featured={featured} />
    </Fragment>,
  ]
}
