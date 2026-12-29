import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from './App'
import { APPS } from './apps'

describe('portada', () => {
  it('presenta las cinco aplicaciones con su dibujo', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Estoy en ello' })).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(5)
    expect(screen.getByRole('img', { name: /Rueda de la vida/ })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /Rueda de emociones/ })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /una flor sonriente y un ojo rojo/ })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /Mapa de Mallorca/ })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /Maqueta de Palma/ })).toBeInTheDocument()
  })

  it('enlaza cada aplicación publicada y avisa de las que faltan', () => {
    render(<App />)
    const tarjetas = screen.getAllByRole('article')
    Object.values(APPS).forEach((url, i) => {
      const tarjeta = within(tarjetas[i])
      if (url) expect(tarjeta.getByRole('link')).toHaveAttribute('href', url)
      else expect(tarjeta.getByText('Muy pronto')).toBeInTheDocument()
    })
  })

  it('recuerda el teléfono de urgencias', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: '112' })).toHaveAttribute('href', 'tel:112')
  })
})
