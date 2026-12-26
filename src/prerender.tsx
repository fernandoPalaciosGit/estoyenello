import { renderToString } from 'react-dom/server'
import { App } from './App'

/** La portada entera, ya escrita. `main.tsx` le da vida en el navegador. */
export const html = renderToString(<App />)
