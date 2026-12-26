import type { ReactNode } from 'react'

interface Props {
  tema: 'vida' | 'emociones'
  titulo: string
  intro: string
  app: { url: string; accion: string }
  /** La otra guía, para seguir leyendo. */
  otra: { url: string; titulo: string }
  rueda: ReactNode
  children: ReactNode
}

/** Marco común de las guías. Son HTML sin JavaScript: se escriben enteras al compilar. */
export function Guia({ tema, titulo, intro, app, otra, rueda, children }: Props) {
  const abrir = (
    <a className="abrir" href={app.url}>
      {app.accion}
    </a>
  )
  return (
    <div className={`guia ${tema}`}>
      <nav aria-label="Inicio">
        <a href="/">Estoy en ello</a>
      </nav>
      <main>
        <header>
          <div>
            <h1>{titulo}</h1>
            <p>{intro}</p>
            {abrir}
          </div>
          {rueda}
        </header>
        <article>{children}</article>
        <aside>
          <p>Gratis, sin cuenta y sin anuncios. Lo que anotas se queda en tu navegador.</p>
          {abrir}
        </aside>
      </main>
      <footer>
        <p>
          Sigue con: <a href={otra.url}>{otra.titulo}</a>
        </p>
        <p>
          Esta guía ayuda a mirar, no diagnostica ni sustituye a un profesional. En una urgencia, llama al <a href="tel:112">112</a>.
        </p>
      </footer>
    </div>
  )
}
