import { centroDe, corona, mezclar, PASO, punto } from './geometria'

const R = 197
const R0 = 28
const radio = (nivel: number) => R0 + ((R - R0) * nivel) / 10

/** Ejemplo de rueda puntuada. Tonos Material 100, 300 y 400, los mismos que en la app. */
const AREAS = [
  { nombre: 'Ocio', nota: 3, tonos: ['#b2ebf2', '#4dd0e1', '#26c6da'] },
  { nombre: 'Móvil', nota: 5, tonos: ['#cfd8dc', '#90a4ae', '#78909c'] },
  { nombre: 'Dinero', nota: 6, tonos: ['#dcedc8', '#aed581', '#9ccc65'] },
  { nombre: 'Familia', nota: 9, tonos: ['#ffecb3', '#ffd54f', '#ffca28'] },
  { nombre: 'Amistad', nota: 7, tonos: ['#ffccbc', '#ff8a65', '#ff7043'] },
  { nombre: 'Pareja', nota: 5, tonos: ['#f8bbd0', '#f06292', '#ec407a'] },
  { nombre: 'Trabajo', nota: 8, tonos: ['#d1c4e9', '#b39ddb', '#9575cd'] },
  { nombre: 'Salud', nota: 6, tonos: ['#bbdefb', '#64b5f6', '#42a5f5'] },
] as const

type Tonos = (typeof AREAS)[number]['tonos']

/** El área de la flecha sube un punto cuando la tarjeta se anima; en reposo, el paso no se ve. */
const ELEGIDA = 'Ocio'

/** El color se intensifica con el nivel, igual que en la app. */
const colorNivel = ([vacio, medio, intenso]: Tonos, nivel: number) =>
  nivel <= 6 ? mezclar(vacio, medio, 0.25 + (0.75 * nivel) / 6) : mezclar(medio, intenso, (nivel - 6) / 4)

export function RuedaVida() {
  return (
    <svg viewBox="-200 -214 400 414" role="img" aria-label="Rueda de la vida con ocho áreas puntuadas; la flecha señala Ocio, con un 3">
      <circle r={199} fill="#fff" />
      {AREAS.map(({ nombre, nota, tonos }, i) => {
        const centro = centroDe(i)
        const a = centro - PASO / 2
        const b = centro + PASO / 2
        const { x, y } = punto(R * 0.7, centro)
        return (
          <g key={nombre} textAnchor="middle" fill="#1d1b20">
            <path d={corona(R0, R, a, b)} fill={tonos[0]} />
            <g className="nota">
              {Array.from({ length: nota }, (_, j) => (
                <path key={j} d={corona(radio(j), radio(j + 1) + 0.4, a, b)} fill={colorNivel(tonos, j + 1)} />
              ))}
            </g>
            {nombre === ELEGIDA && (
              <path className="paso" opacity={0} d={corona(radio(nota), radio(nota + 1), a, b)} fill={colorNivel(tonos, nota + 2)} />
            )}
            <path d={corona(R0, R, a, b)} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
            <text x={x} y={y - 2} fontSize={16.5} fontWeight={750}>
              {nombre}
            </text>
            <text className={nombre === ELEGIDA ? 'antes' : undefined} x={x} y={y + 19} fontSize={19} fontWeight={800}>
              {nota}
            </text>
            {nombre === ELEGIDA && (
              <text className="despues" opacity={0} x={x} y={y + 19} fontSize={19} fontWeight={800}>
                {nota + 1}
              </text>
            )}
          </g>
        )
      })}
      <circle r={29} fill="#fff0c2" stroke="#fff" strokeWidth={4} />
      <path className="aguja" d="M0 -180C-3 -190 -9 -196 -9 -203A9 9 0 0 1 9 -203C9 -196 3 -190 0 -180Z" fill="#1d1b20" stroke="#fff" strokeWidth={2.5} />
    </svg>
  )
}
