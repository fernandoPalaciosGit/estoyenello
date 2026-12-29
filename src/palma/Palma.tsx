import { MANO } from '../mano'

/**
 * Maqueta inventada de Palma en perspectiva isométrica: nueve barrios junto al mar. No sale de ningún mapa.
 * `x` corre a lo largo de la costa e `y` va hacia el mar; una unidad son 12,6 puntos del dibujo.
 */
const U = 12.6
const punto = (x: number, y: number, z = 0) => `${Math.round(500 + (x - y + 5) * 0.866 * U)} ${Math.round(130 + (x + y) * 0.5 * U - z)}`
const cara = (...p: string[]) => `M${p.join('L')}Z`

const LADO = 10
const PASO = 11.6
const TIERRA = 3 * PASO + 0.6
const MAR = TIERRA + 9
/** Lo que se levanta el barrio elegido; el mismo valor está en `.alzado`, en `index.css`. */
const ALZADO = 46

interface Caja {
  x: number
  y: number
  ancho: number
  fondo: number
  alto: number
  /** Tejado, fachada que mira al mar y fachada lateral. */
  tonos: readonly string[]
  z?: number
}

const Caja = ({ x, y, ancho, fondo, alto, tonos, z = 0 }: Caja) => {
  const [a, b, t] = [x + ancho, y + fondo, z + alto]
  return (
    <>
      <path d={cara(punto(x, b, t), punto(a, b, t), punto(a, b, z), punto(x, b, z))} fill={tonos[1]} />
      <path d={cara(punto(a, y, t), punto(a, b, t), punto(a, b, z), punto(a, y, z))} fill={tonos[2]} />
      <path d={cara(punto(x, y, t), punto(a, y, t), punto(a, b, t), punto(x, b, t))} fill={tonos[0]} />
    </>
  )
}

const VECINAS = [
  ['#e9b79b', '#f8ead9', '#d9bfa9'],
  ['#e2a88b', '#f3e0cb', '#d1b39b'],
  ['#efc5a8', '#fbf1e4', '#dfc9b4'],
] as const
const VIVAS = [
  ['#e2492f', '#fff3df', '#eec79a'],
  ['#ee6a45', '#ffe3b0', '#e3ad6c'],
  ['#d63f28', '#ffffff', '#e8cfae'],
] as const
const PIEDRA = ['#e0b368', '#f6d796', '#c9974f'] as const

const Arbol = ({ x, y }: { x: number; y: number }) => {
  const [cx, cy] = punto(x, y, 9).split(' ')
  return <circle cx={cx} cy={cy} r={9} fill="#628d58" />
}

/** Casas de un barrio, de atrás hacia delante, con alturas que bajan hacia el mar. */
function Casas({ i, j }: { i: number; j: number }) {
  const elegido = i === 1 && j === 2
  const [x0, y0] = [0.8 + i * PASO, 0.8 + j * PASO]
  return [0, 1, 2, 3, 4].flatMap((suma) =>
    [0, 1, 2].map((a) => {
      const b = suma - a
      if (b < 0 || b > 2) return null
      const [x, y] = [x0 + 0.5 + a * 3.1, y0 + 0.5 + b * 3.1]
      const azar = (i * 7 + j * 5 + a * 11 + b * 3 + a * b) % 6
      const clave = `${a}${b}`
      if (elegido && a === 1 && b === 2) return <Molino key={clave} x={x + 1.4} y={y + 1.2} />
      if (i === 0 && j === 2 && a < 2 && b > 0) return a === 1 && b === 2 ? <Seu key={clave} x={x0 + 0.8} y={y0 + 4.2} /> : null
      if ((i + a + 2 * b + j) % 5 === 3) return <Arbol key={clave} x={x + 1.3} y={y + 1.3} />
      const tonos = (elegido ? VIVAS : VECINAS)[(azar + b) % 3]
      return <Caja key={clave} x={x} y={y} ancho={2.6} fondo={2.6} alto={16 + azar * 3 + (2 - j) * 9} tonos={tonos} />
    }),
  )
}

/** La Seu: nave alta y cuatro torres. */
const Seu = ({ x, y }: { x: number; y: number }) => (
  <>
    <Caja x={x} y={y} ancho={6} fondo={4} alto={34} tonos={PIEDRA} />
    <Caja x={x + 0.8} y={y + 1} ancho={4.4} fondo={2} alto={20} z={34} tonos={PIEDRA} />
    {[0.2, 1.7, 3.2, 4.7].map((d) => (
      <Caja key={d} x={x + d} y={y + 3.8} ancho={0.7} fondo={0.7} alto={48} tonos={PIEDRA} />
    ))}
  </>
)

const Molino = ({ x, y }: { x: number; y: number }) => {
  const [cx, cy] = punto(x, y).split(' ')
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <path d="M-17 0L-12 -58H12L17 0A17 8 0 0 1 -17 0Z" fill="#fffdf6" />
      <path d="M3 8L2 -58H12L17 0A17 8 0 0 1 3 8Z" fill="#ecd3ae" />
      <path d="M-15 -57L0 -80L15 -57Z" fill="#0f7583" />
      <g transform="translate(-3 -60)">
        <g className="aspas" stroke="#3d1a10" strokeWidth={2.5} strokeLinejoin="round" fill="#fffdf6">
          {[20, 110, 200, 290].map((giro) => (
            <path key={giro} transform={`rotate(${giro})`} d="M0 0V-40H11V-11H0" />
          ))}
        </g>
      </g>
    </g>
  )
}

const suelo = (i: number, j: number, z = 0) => {
  const [x, y] = [0.6 + i * PASO, 0.6 + j * PASO]
  return cara(punto(x, y, z), punto(x + LADO, y, z), punto(x + LADO, y + LADO, z), punto(x, y + LADO, z))
}

const [EX, EY] = [0.6 + PASO, 0.6 + 2 * PASO]
/** Solo se ve lo que ya ha salido del suelo: todo lo que queda por encima del borde delantero del barrio. */
const FUERA = `M${punto(EX, EY + LADO)}L${punto(EX + LADO, EY + LADO)}L${punto(EX + LADO, EY)}V0H${punto(EX, EY + LADO).split(' ')[0]}Z`

const ORDEN = [0, 1, 2, 3, 4].flatMap((suma) => [0, 1, 2].map((i) => [i, suma - i]).filter(([, j]) => j >= 0 && j <= 2))

/** Palma en maqueta con El Molinar levantado, como al tocarlo en barris. */
export const Palma = () => (
  <svg viewBox="56 72 900 610" role="img" aria-label="Maqueta de Palma dividida en barrios, junto al mar; una mano toca El Molinar, que se levanta">
    <defs>
      <clipPath id="palma-fuera">
        <path d={FUERA} />
      </clipPath>
    </defs>
    <Caja x={0} y={TIERRA} ancho={TIERRA} fondo={MAR - TIERRA} alto={26} z={-38} tonos={['#35a9ae', '#0f7583', '#0b5468']} />
    <Caja x={0} y={0} ancho={TIERRA} fondo={TIERRA} alto={38} z={-38} tonos={['#fffaf0', '#e8c48f', '#cfa267']} />
    <path d={cara(punto(0, TIERRA), punto(TIERRA, TIERRA), punto(TIERRA, TIERRA, -12), punto(0, TIERRA, -12))} fill="#e8c48f" />
    <g fill="none" stroke="#d5f3ee" strokeWidth={4} strokeLinecap="round">
      {[
        [5, 3],
        [13, 6],
        [22, 3.4],
        [29, 6.2],
      ].map(([x, y]) => (
        <path key={x} d={`M${punto(x, TIERRA + y, -12)}q9 -3 14 5t14 5`} />
      ))}
    </g>
    {ORDEN.map(([i, j]) =>
      i === 1 && j === 2 ? (
        <g key="elegido">
          <path d={suelo(i, j)} fill="#7a2b18" opacity={0.5} />
          <g clipPath="url(#palma-fuera)">
            <g className="alzado">
              <Caja x={EX} y={EY} ancho={LADO} fondo={LADO} alto={ALZADO} z={-ALZADO} tonos={['#b3c776', '#d9a45c', '#b57f3f']} />
              <path d={suelo(i, j)} fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" />
              <Casas i={i} j={j} />
            </g>
          </g>
        </g>
      ) : (
        <g key={`${i}${j}`}>
          <path d={suelo(i, j)} fill="#dbe0b6" />
          <Casas i={i} j={j} />
        </g>
      ),
    )}
    <g className="mano">
      <path
        transform={`translate(${punto(EX + 7.2, EY + 8.2)}) rotate(-14) scale(2.7) translate(-19 -3)`}
        d={MANO}
        fill="#fff"
        stroke="#3d1a10"
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
    </g>
  </svg>
)
