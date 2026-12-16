import { Heart } from 'lucide-react'
import balloons from './assets/balloons.webp'
import cake from './assets/cake.webp'
import ribbon from './assets/ribbon.webp'

const glints = [
  [24, 13, 26], [27, 16, 11], [33, 30, 13], [14, 63, 23], [12, 66, 10],
  [34, 86, 21], [69, 24, 22], [83, 47, 28], [85, 44, 11], [67, 76, 17],
]
const hearts = [[34, 17, -17], [20, 72, 12], [78, 35, 18], [63, 89, -12]]
const mobileGlints = [[13, 30, 19], [40, 82, 20], [80, 26, 22]]
const mobileHearts = [[56, 14, -12], [8, 77, 12]]

export default function Decorations() {
  return (
    <div className="decor" aria-hidden="true">
      <img className="balloons" src={balloons} alt="" />
      <img className="cake" src={cake} alt="" />
      <img className="ribbon top" src={ribbon} alt="" />
      <img className="ribbon bottom" src={ribbon} alt="" />
      {[...glints, ...mobileGlints].map(([x, y, size], i) => (
        <svg className={i < glints.length ? 'glint' : 'glint mobile'} key={x} width={size} height={size}
          style={{ left: x + '%', top: y + '%', animationDelay: -x / 8 + 's' }}
          viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C13.6 9.5 14.5 10.4 24 12C14.5 13.6 13.6 14.5 12 24C10.4 14.5 9.5 13.6 0 12C9.5 10.4 10.4 9.5 12 0Z" />
        </svg>
      ))}
      {[...hearts, ...mobileHearts].map(([x, y, angle], i) => (
        <Heart key={x} className={i < hearts.length ? 'confetti' : 'confetti mobile'} fill="currentColor" strokeWidth={0}
          style={{ left: x + '%', top: y + '%', rotate: angle + 'deg' }} />
      ))}
    </div>
  )
}
