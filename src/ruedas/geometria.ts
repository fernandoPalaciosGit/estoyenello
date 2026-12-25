// Ruedas centradas en (0, 0). Ángulos en grados: 0 a la derecha, crecen en sentido horario.

/** Ocho sectores por rueda; el primero queda centrado arriba. */
export const PASO = 45
export const centroDe = (i: number) => -90 + i * PASO

export const punto = (r: number, grados: number) => {
  const t = (grados * Math.PI) / 180
  return { x: r * Math.cos(t), y: r * Math.sin(t) }
}

const p = (r: number, grados: number) => {
  const { x, y } = punto(r, grados)
  return `${x.toFixed(1)} ${y.toFixed(1)}`
}

/** Porción de corona entre dos radios y dos ángulos. */
export const corona = (r1: number, r2: number, a: number, b: number) =>
  `M${p(r1, a)}L${p(r2, a)}A${r2} ${r2} 0 0 1 ${p(r2, b)}L${p(r1, b)}A${r1} ${r1} 0 0 0 ${p(r1, a)}Z`

/** Mezcla dos colores #rrggbb: t = 0 da el primero y t = 1 el segundo. */
export const mezclar = (a: string, b: string, t: number) =>
  '#' +
  [1, 3, 5]
    .map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t))
    .map((c) => c.toString(16).padStart(2, '0'))
    .join('')
