import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import { App } from './App'
import { GuiaEmociones } from './guias/GuiaEmociones'
import { GuiaVida } from './guias/GuiaVida'

/** Texto de cada página. `main.tsx` da vida a la portada en el navegador; las guías no llevan JavaScript. */
export const paginas: Record<string, string> = {
  '/index.html': renderToString(<App />),
  '/rueda-de-la-vida.html': renderToStaticMarkup(<GuiaVida />),
  '/rueda-de-las-emociones.html': renderToStaticMarkup(<GuiaEmociones />),
}
