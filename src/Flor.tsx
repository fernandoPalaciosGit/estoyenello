/** La flor de Parada ya despierta, con los trazos y colores de la app (`src/flor/` en su repositorio). Mide unas 1400 × 1650 unidades. */
const TINTA = '#122022'
const TURQUESA = '#16a08c'
const CORAL = '#d4483a'
const ROSA = '#f4489c'
const COLORES = [TURQUESA, CORAL, ROSA]

/** x, y, radio horizontal y radio vertical, en el orden en que despiertan: del tallo hacia arriba. */
const PETALOS = [
  [560, 1142, 150, 146], [958, 1146, 148, 150], [345, 925, 150, 154], [1175, 928, 152, 148], [222, 652, 150, 148],
  [1297, 648, 148, 154], [276, 362, 152, 148], [1244, 358, 150, 152], [560, 212, 154, 150], [958, 210, 150, 154],
] as const

const CORAZON = 'M735 610C740 470 660 330 545 330 420 330 365 450 372 580 385 790 660 960 760 1215 860 960 1135 790 1148 580 1155 450 1100 330 975 330 860 330 780 470 785 610'
const SONRISA = 'M598 680C610 975 910 975 922 680'
const OJOS = 'M498 590C512 520 590 512 622 572M898 572C930 512 1008 520 1022 590'
const TALLO = 'M760 1215C752 1300 748 1400 758 1480 766 1560 770 1620 760 1690'
const HOJAS = ['M755 1410C660 1270 500 1300 520 1400 540 1490 670 1470 755 1410', 'M755 1410C850 1270 1010 1300 990 1400 970 1490 840 1470 755 1410']

export const Flor = () => (
  <g className="flor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={TALLO} stroke={TURQUESA} strokeWidth={12} transform="translate(-24 0)" />
    <path d={TALLO} stroke={ROSA} strokeWidth={12} transform="translate(24 0)" />
    <path d={TALLO} stroke={TINTA} strokeWidth={26} />
    {HOJAS.map((d, i) => (
      <g key={d}>
        <path d={d} stroke={COLORES[i]} strokeWidth={12} transform="translate(8 14)" />
        <path d={d} fill={i ? CORAL : ROSA} fillOpacity={0.3} stroke={TINTA} strokeWidth={17} />
      </g>
    ))}
    <g className="petalos">
      {PETALOS.map(([x, y, rx, ry], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="color">
            <ellipse rx={rx} ry={ry} fill={COLORES[i % 3]} fillOpacity={0.36} />
            {COLORES.map((color, n) => (
              <ellipse key={color} cx={Math.round(Math.cos(n * 2.1 + i) * 15)} cy={Math.round(Math.sin(n * 2.1 + i) * 15)} rx={rx * 1.05} ry={ry * 1.05} stroke={color} strokeWidth={11} />
            ))}
            <path d="M-78 -18A80 80 0 0 1 62 -50" stroke={ROSA} strokeWidth={17} />
          </g>
          <ellipse rx={rx} ry={ry} stroke={TINTA} strokeWidth={17} />
        </g>
      ))}
    </g>
    <path d={CORAZON} fill="#fffffa" stroke={TURQUESA} strokeWidth={13} transform="translate(-14 10)" />
    <path d={CORAZON} stroke={ROSA} strokeWidth={13} transform="translate(16 -8)" />
    <path d={CORAZON} fill="url(#flor-rubor)" stroke={TINTA} strokeWidth={21} />
    <path d={SONRISA} stroke={ROSA} strokeWidth={14} transform="translate(10 -26)" />
    <path d={SONRISA} stroke={TINTA} strokeWidth={25} />
    <path d={OJOS} stroke={TURQUESA} strokeWidth={11} transform="translate(5 22)" />
    <path d={OJOS} stroke={TINTA} strokeWidth={23} />
  </g>
)

export const DefinicionesFlor = () => (
  <>
    <linearGradient id="flor-papel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#e8faf0" />
      <stop offset="1" stopColor="#ffe2dc" />
    </linearGradient>
    <linearGradient id="flor-rubor">
      <stop offset="0.05" stopColor={ROSA} stopOpacity={0.4} />
      <stop offset="0.5" stopColor={ROSA} stopOpacity={0} />
      <stop offset="0.95" stopColor={ROSA} stopOpacity={0.4} />
    </linearGradient>
  </>
)
