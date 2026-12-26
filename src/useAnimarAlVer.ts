import { useEffect, type RefObject } from 'react'

const enMarcha = (el: Element) => el.getAnimations({ subtree: true }).some((a) => a instanceof CSSAnimation && a.playState === 'running')

/**
 * Cuenta la historia del dibujo una vez, cuando se ve (clase `viva`), y otra vez al volver a él.
 * Con ratón, también al pasar por encima (clase `otra`). Los movimientos están en `index.css`.
 */
export function useAnimarAlVer(tarjeta: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = tarjeta.current
    const dibujo = el?.querySelector('svg')
    if (!el || !dibujo) return

    const observador = new IntersectionObserver(
      ([{ intersectionRatio: visto }]) => {
        if (visto >= 0.6) el.classList.add('viva')
        else if (visto === 0) el.classList.remove('viva', 'otra')
      },
      { threshold: [0, 0.6] },
    )
    const repetir = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !el.classList.contains('viva') || enMarcha(dibujo)) return
      el.classList.remove('viva')
      void el.offsetWidth // Sin este recálculo, el navegador no reinicia la animación.
      el.classList.add('viva', 'otra')
    }
    observador.observe(dibujo)
    el.addEventListener('pointerenter', repetir)
    return () => {
      observador.disconnect()
      el.removeEventListener('pointerenter', repetir)
    }
  }, [tarjeta])
}
