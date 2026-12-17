import { useEffect, useRef, useState } from 'react'
import sharkSrc from '../../assets/shark/shark.svg'
import './shark.scss'

/*
  A shark that swims across the wave divider every few minutes (see
  shark.scss for the timing). It sits in wave 1's inlay slot, behind the
  octopus, and is sunk so its body hides under the water and only the
  dorsal and tail fins break the surface.

  Clicking a fin makes it pause, tip its nose up out of the water and
  smile for a moment, then settle back and carry on swimming. It is decorative (the whole wave divider is aria-hidden), so
  the click zones are mouse/touch only and not focusable.
*/
const PEEK_MS = 2200
const FIRST_PASS_S = 300 // first swim, seconds after page load
const EVERY_S = 300 // then one swim this often
const SWIM_S = 36 // how long one crossing takes

/*
  Preview in a browser without waiting: add ?shark to the URL and the shark
  swims 2 seconds after load, then loops back-to-back, full speed.
*/
function getSchedule() {
  const loop = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('shark')
  return loop
    ? { first: 2, every: EVERY_S, swim: SWIM_S, loop: true }
    : { first: FIRST_PASS_S, every: EVERY_S, swim: SWIM_S, loop: false }
}

function Shark() {
  const [peeking, setPeeking] = useState(false)
  const [swimming, setSwimming] = useState(false)
  const timer = useRef(null)
  const schedule = useRef(getSchedule()).current

  useEffect(() => () => clearTimeout(timer.current), [])

  // Start a crossing now, then again every `every` seconds. A new one never
  // starts while the last is still going. Skipped for reduced motion.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const start = () => setSwimming(true)
    const first = setTimeout(() => {
      start()
      if (!schedule.loop) repeat = setInterval(start, schedule.every * 1000)
    }, schedule.first * 1000)
    let repeat
    return () => {
      clearTimeout(first)
      clearInterval(repeat)
    }
  }, [schedule])

  const peek = () => {
    setPeeking(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setPeeking(false), PEEK_MS)
  }

  return (
    <div className="shark-lane" aria-hidden="true">
      <div
        className={`shark${swimming ? ' is-swimming' : ''}${peeking ? ' is-peeking' : ''}`}
        style={{ '--swim-duration': `${schedule.swim}s` }}
        onAnimationEnd={(e) => {
          if (e.target !== e.currentTarget) return
          setSwimming(false)
          if (schedule.loop) setTimeout(() => setSwimming(true), 100)
        }}
      >
        <div className="shark__bob">
          <div className="shark__sprite">
            <img className="shark__img" src={sharkSrc} alt="" draggable="false" />
            <svg className="shark__smile" viewBox="0 0 1476 667">
              <path d="M48 436 Q92 468 142 442" />
            </svg>
            <span className="shark__hit shark__hit--dorsal" onClick={peek} />
            <span className="shark__hit shark__hit--tail" onClick={peek} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Shark
