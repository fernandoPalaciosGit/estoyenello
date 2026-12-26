import { describe, expect, it } from 'vitest'
import portada from '../index.html?raw'
import sitemap from '../public/sitemap.xml?raw'
import vida from '../rueda-de-la-vida.html?raw'
import emociones from '../rueda-de-las-emociones.html?raw'
import { paginas } from './prerender'

describe.each([
  ['/index.html', portada, 'https://estoyenello.app/', 'Puntúa ocho áreas'],
  ['/rueda-de-la-vida.html', vida, 'https://estoyenello.app/rueda-de-la-vida', '¿Te sientes a gusto con tu familia?'],
  ['/rueda-de-las-emociones.html', emociones, 'https://estoyenello.app/rueda-de-las-emociones', 'Serenidad'],
])('lo que leen los robots en %s', (ruta, index, url, texto) => {
  it('el HTML lleva el texto de la página y un solo h1', () => {
    expect(index).toContain('<!--entrada-->')
    expect(paginas[ruta]).toContain(texto)
    expect(paginas[ruta].match(/<h1/g)).toHaveLength(1)
    // La CSP no admite atributos style en el HTML.
    expect(paginas[ruta]).not.toContain('style=')
  })

  it('se puede indexar y los datos estructurados son válidos', () => {
    expect(index).not.toContain('noindex')
    expect(index).toContain(`<link rel="canonical" href="${url}" />`)
    expect(sitemap).toContain(`<loc>${url}</loc>`)
    const datos = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(index)![1])
    expect(datos['@graph'][0].url).toBe(url)
  })
})
