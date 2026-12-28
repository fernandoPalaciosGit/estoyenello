import { DefinicionesFlor, Flor } from './Flor'
import { DefinicionesOjo, Ojo } from './Ojo'

/** El trazo que separa las dos modalidades. Sigue más allá del dibujo, por si la tarjeta es más alta. */
const CORTE = 'M412 -230L148 670'
/** El mismo corte a mano alzada, con los tres rotuladores de la flor. */
const TRAZO = 'M412 -230C372 -84 332 40 318 90 296 160 274 250 249 326 226 408 196 520 148 670'

/** Las dos modalidades de Parada: la flor, sobre papel claro, y el ojo, sobre el negro de la tarjeta. */
export const Parada = () => (
  <svg viewBox="0 0 560 440" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Las dos formas del botón: una flor sonriente y un ojo rojo encendido">
    <defs>
      <DefinicionesFlor />
      <DefinicionesOjo />
    </defs>
    <g transform="translate(420 236)">
      <Ojo />
    </g>
    <path d={`${CORTE}H-400V-230Z`} fill="url(#flor-papel)" />
    <g fill="none" strokeWidth={4}>
      <path d={TRAZO} stroke="#d4483a" transform="translate(-5 0)" />
      <path d={TRAZO} stroke="#f4489c" transform="translate(5 0)" />
      <path d={TRAZO} stroke="#16a08c" />
    </g>
    <g transform="translate(12 58) scale(0.18)">
      <Flor />
    </g>
  </svg>
)
