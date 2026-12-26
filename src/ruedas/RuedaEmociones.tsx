import { centroDe, corona, mezclar, PASO, punto } from './geometria'

/** Familias y colores de Com estam?. */
const FAMILIAS = [
  { nombre: 'Calma', color: '#8fd8c6' },
  { nombre: 'Alegría', color: '#ffd23f' },
  { nombre: 'Desconcierto', color: '#ffa45f' },
  { nombre: 'Miedo', color: '#b9a3f7' },
  { nombre: 'Enfado', color: '#ff7a68' },
  { nombre: 'Rechazo', color: '#acd354' },
  { nombre: 'Vergüenza', color: '#ff9fc6' },
  { nombre: 'Tristeza', color: '#7fbcf5' },
] as const

const FONDO = '#33133b'
const tinte = (color: string, porcentaje: number) => mezclar('#ffffff', color, porcentaje / 100)

// Camino marcado: Miedo, Inquietud (primera rama) y Nervios (su segundo matiz).
const MIEDO = centroDe(3) - PASO / 2
const CAMINO = [
  { d: corona(26, 134, MIEDO, MIEDO + 45), color: '#b9a3f7' },
  { d: corona(134, 166, MIEDO, MIEDO + 15), color: '#cdbdf9' },
  { d: corona(166, 197, MIEDO + 7.5, MIEDO + 15), color: '#ffffff' },
]

export function RuedaEmociones() {
  return (
    <svg viewBox="-200 -214 400 414" role="img" aria-label="Rueda de emociones con ocho familias; está marcado el camino de Miedo a Inquietud y a Nervios">
      <g stroke={FONDO} strokeWidth={2.5}>
        {FAMILIAS.map(({ nombre, color }, i) => {
          const a = centroDe(i) - PASO / 2
          return (
            <g key={nombre}>
              <path d={corona(26, 134, a, a + 45)} fill={color} />
              {[0, 1, 2].map((j) => (
                <path key={j} d={corona(134, 166, a + j * 15, a + j * 15 + 15)} fill={tinte(color, 72 - j * 9)} />
              ))}
              {[0, 1, 2, 3, 4, 5].map((j) => (
                <path key={j} d={corona(166, 197, a + j * 7.5, a + j * 7.5 + 7.5)} fill={tinte(color, 50 - j * 5)} />
              ))}
            </g>
          )
        })}
      </g>
      <g className="tramos" stroke="#fff" strokeWidth={5} strokeLinejoin="round">
        {CAMINO.map(({ d, color }) => (
          <path key={d} d={d} fill={color} />
        ))}
      </g>
      <g className="familias" textAnchor="middle" fontSize={16} fontWeight={700} fill="#2a1230">
        {FAMILIAS.map(({ nombre }, i) => {
          // Las etiquetas en horizontal van más cerca del centro para que quepan.
          const { x, y } = punto(i % 4 === 2 ? 80 : 90, centroDe(i))
          return (
            <text key={nombre} x={x} y={y + 5}>
              {nombre}
            </text>
          )
        })}
      </g>
    </svg>
  )
}
