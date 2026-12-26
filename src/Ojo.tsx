/** El botón rojo de Parada en reposo, con los mismos colores que en la app. Late despacio, y el halo acompaña cada latido. */
export const Ojo = () => (
  <svg className="ojo" viewBox="-180 -180 360 360" role="img" aria-label="Botón rojo encendido sobre fondo negro">
    <defs>
      <radialGradient id="ojo-halo">
        <stop offset="0.3" stopColor="#d71c0a" stopOpacity={0.55} />
        <stop offset="1" stopColor="#d71c0a" stopOpacity={0} />
      </radialGradient>
      <radialGradient id="ojo-rojo">
        <stop offset="0" stopColor="#fffade" />
        <stop offset="0.07" stopColor="#ffce54" />
        <stop offset="0.18" stopColor="#ff621a" />
        <stop offset="0.42" stopColor="#e2180a" />
        <stop offset="0.72" stopColor="#8e0c05" stopOpacity={0.97} />
        <stop offset="0.9" stopColor="#460603" stopOpacity={0.8} />
        <stop offset="1" stopColor="#280302" stopOpacity={0} />
      </radialGradient>
      <radialGradient id="ojo-brillo">
        <stop offset="0" stopColor="#fff" stopOpacity={0.3} />
        <stop offset="1" stopColor="#fff" stopOpacity={0} />
      </radialGradient>
    </defs>
    <g className="latido">
      <circle className="halo" r={148} fill="url(#ojo-halo)" />
      <circle r={112} fill="url(#ojo-rojo)" />
      <ellipse cy={-62} rx={56} ry={21} fill="url(#ojo-brillo)" />
    </g>
  </svg>
)
