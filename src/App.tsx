import { Fragment, useRef, type ReactNode } from 'react'
import { APPS } from './apps'
import { Mallorca } from './mallorca/Mallorca'
import { Palma } from './palma/Palma'
import { Parada } from './Parada'
import { RuedaEmociones } from './ruedas/RuedaEmociones'
import { RuedaVida } from './ruedas/RuedaVida'
import { useAnimarAlVer } from './useAnimarAlVer'

interface TarjetaProps {
  tema: 'vida' | 'emociones' | 'parada' | 'pobles' | 'barris'
  titulo: string
  texto: string
  /** Pasos que resumen lo que hace la app, de izquierda a derecha. */
  camino: readonly string[]
  url: string | null
  accion: string
  children: ReactNode
}

const Flecha = () => (
  <svg className="flecha" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

function Tarjeta({ tema, titulo, texto, camino, url, accion, children }: TarjetaProps) {
  const ref = useRef<HTMLElement>(null)
  useAnimarAlVer(ref)
  return (
    <article ref={ref} className={`tarjeta ${tema}`}>
      {children}
      <div className="camino">
        {camino.map((paso, i) => (
          <Fragment key={paso}>
            {i > 0 && <Flecha />}
            <span>{paso}</span>
          </Fragment>
        ))}
      </div>
      <div className="texto">
        <h2>{titulo}</h2>
        <p>{texto}</p>
      </div>
      {url ? (
        <a className="abrir" href={url}>
          {accion}
        </a>
      ) : (
        <p className="pronto">Muy pronto</p>
      )}
    </article>
  )
}

export function App() {
  return (
    <div className="pagina">
      <header>
        <h1>Estoy en ello</h1>
      </header>
      <main>
        <Tarjeta
          tema="vida"
          titulo="Rueda de la vida"
          texto="Puntúa ocho áreas, mira la forma que dibujan y elige un paso pequeño para una de ellas."
          camino={['Ocio, 3', 'Retomar una afición']}
          url={APPS.rueda}
          accion="Abrir la rueda de la vida"
        >
          <RuedaVida />
        </Tarjeta>
        <Tarjeta
          tema="emociones"
          titulo="Rueda de los sentimientos"
          texto="Parte de una emoción grande y acércate, poco a poco, a la palabra que encaja con lo que sientes."
          camino={['Miedo', 'Inquietud', 'Nervios']}
          url={APPS.comEstam}
          accion="Abrir la rueda de los sentimientos"
        >
          <RuedaEmociones />
        </Tarjeta>
        <Tarjeta
          tema="parada"
          titulo="Botón de parada"
          texto="Cuando llega un impulso, mantén el dedo en el botón y respira mientras la cuenta baja del 10 al 1. Dura menos de un minuto."
          camino={['Pulsa', 'Respira', 'Llama']}
          url={APPS.parada}
          accion="Abrir el botón de parada"
        >
          <Parada />
        </Tarjeta>
        <Tarjeta
          tema="pobles"
          titulo="Pobles de Mallorca"
          texto="Recorre la isla en relieve, toca un pueblo y descubre de dónde viene su nombre y qué puedes hacer allí todo el año."
          camino={['Mallorca', 'Algaida', 'Historia']}
          url={APPS.pobles}
          accion="Abrir el mapa de los pueblos"
        >
          <Mallorca />
        </Tarjeta>
        <Tarjeta
          tema="barris"
          titulo="Barris de Palma"
          texto="Recorre la ciudad en relieve, toca un barrio y descubre de dónde viene su nombre y qué puedes hacer allí todo el año."
          camino={['Palma', 'El Molinar', 'Historia']}
          url={APPS.barris}
          accion="Abrir el mapa de los barrios"
        >
          <Palma />
        </Tarjeta>
      </main>
      <footer>
        <p>
          Para saber más: <a href="/rueda-de-la-vida">qué es la rueda de la vida</a> y{' '}
          <a href="/rueda-de-las-emociones">qué significa cada emoción</a>.
        </p>
        <p>Lo que anotas es tuyo. Sin anuncios, sin rachas y sin prisa.</p>
        <p>
          Estas herramientas ayudan, no diagnostican. Si hoy pesa demasiado, habla con alguien de confianza. En una urgencia, llama al{' '}
          <a href="tel:112">112</a>.
        </p>
        <p>
          El mapa de Mallorca es obra derivada de <a href="https://www.icgib.org">icgib.org</a>, CC BY.
        </p>
      </footer>
    </div>
  )
}
