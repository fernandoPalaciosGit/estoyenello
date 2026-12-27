import { ALGAIDA, TERMINOS } from './terminos'

/** Del llano a la Tramuntana, con los verdes del relieve de la app. */
const TONOS = ['#dcd9a2', '#b3c776', '#86aa5e', '#628d58']

/** Curvas del mar alrededor de la costa: ancho del trazo y opacidad. */
const MAR = [
  [130, 0.1],
  [84, 0.16],
  [44, 0.26],
] as const

const MANO =
  'M15 30V7.5a4.5 4.5 0 0 1 9 0V21c.6-1.7 2-2.5 3.7-2.5 2 0 3.5 1.3 3.9 3 .8-.9 1.9-1.4 3.2-1.4 2.1 0 3.7 1.4 4 3.3.7-.6 1.6-.9 2.6-.9 2.3 0 4 1.8 4 4.1V37c0 9-5.6 15-14.4 15-6.3 0-10-2.4-13.2-7.3L8.3 33.6c-1.2-1.9-.8-4.2.9-5.3 1.7-1.1 3.8-.7 5.1.9Z'

/** Los pueblos de Mallorca con Algaida levantada, como al tocarla en pobles. */
export const Mallorca = () => (
  <svg viewBox="-50 -40 1100 860" role="img" aria-label="Mapa de Mallorca dividido en pueblos; una mano toca Algaida, que se levanta">
    <defs>
      <path id="mallorca-isla" d={TERMINOS.join('')} />
    </defs>
    <g fill="none" stroke="#8fd6cd" strokeLinejoin="round">
      {MAR.map(([ancho, opacidad]) => (
        <use key={ancho} href="#mallorca-isla" strokeWidth={ancho} opacity={opacidad} />
      ))}
    </g>
    {/* Tapa las rendijas entre pueblos. */}
    <use href="#mallorca-isla" fill="#c9d3a0" stroke="#fdfdfb" strokeWidth={9} strokeLinejoin="round" />
    <g stroke="#fdfdfb" strokeWidth={2.5} strokeLinejoin="round">
      {TERMINOS.map((d, i) => (
        <path key={TONOS[i]} d={d} fill={TONOS[i]} />
      ))}
    </g>
    <path className="hueco" d={ALGAIDA} fill="#0f2e3a" opacity={0.55} />
    <path className="pieza" d={ALGAIDA} fill="#e2492f" stroke="#fff" strokeWidth={5} strokeLinejoin="round" />
    <g className="mano">
      <path transform="translate(468 440) rotate(-14 19 3) scale(2.7)" d={MANO} fill="#fff" stroke="#0f2e3a" strokeWidth={2.2} strokeLinejoin="round" />
    </g>
  </svg>
)
