import { COLORES, CORAL, HOJA, ORQUIDEA, PAPEL, SOL, TINTA } from './coloresFlor'

/** x, y, radio horizontal y radio vertical, en el orden en que despiertan: del tallo hacia arriba. */
const PETALOS = [
  [560, 1142, 150, 146], [958, 1146, 148, 150], [345, 925, 150, 154], [1175, 928, 152, 148], [222, 652, 150, 148],
  [1297, 648, 148, 154], [276, 362, 152, 148], [1244, 358, 150, 152], [560, 212, 154, 150], [958, 210, 150, 154],
] as const

const CORAZON = 'M735 610C740 470 660 330 545 330 420 330 365 450 372 580 385 790 660 960 760 1215 860 960 1135 790 1148 580 1155 450 1100 330 975 330 860 330 780 470 785 610'
const SONRISA = 'M598 680C610 975 910 975 922 680'
/** Los dos gestos previos: la boca recta de la app en reposo y media sonrisa. Solo se ven mientras despierta. */
const SERIA = 'M620 790C710 794 810 794 900 790'
const MEDIA = 'M609 735C660 880 860 880 911 735'
const OJOS = 'M498 590C512 520 590 512 622 572M898 572C930 512 1008 520 1022 590'
const TALLO = 'M760 1215C752 1300 748 1400 758 1480 766 1560 770 1620 760 1690'
const HOJAS = ['M755 1410C660 1270 500 1300 520 1400 540 1490 670 1470 755 1410', 'M755 1410C850 1270 1010 1300 990 1400 970 1490 840 1470 755 1410']

/** La flor de Parada ya despierta, con los trazos y colores de la app (`src/flor/` en su repositorio). Mide unas 1400 × 1650 unidades. */
export const Flor = () => (
  <g className="flor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={TALLO} stroke={HOJA} strokeWidth={12} transform="translate(-24 0)" />
    <path d={TALLO} stroke={CORAL} strokeWidth={12} transform="translate(24 0)" />
    <path d={TALLO} stroke={TINTA} strokeWidth={26} />
    {HOJAS.map((d, i) => (
      <g key={d}>
        <path d={d} stroke={COLORES[i]} strokeWidth={12} transform="translate(8 14)" />
        <path d={d} fill={PAPEL} />
        <path d={d} fill={i ? CORAL : ORQUIDEA} fillOpacity={0.8} stroke={TINTA} strokeWidth={17} />
      </g>
    ))}
    <g className="petalos">
      {PETALOS.map(([x, y, rx, ry], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="color">
            <ellipse rx={rx} ry={ry} fill={PAPEL} />
            <ellipse rx={rx} ry={ry} fill={COLORES[i % 3]} fillOpacity={0.8} />
            {COLORES.map((color, n) => (
              <ellipse key={color} cx={Math.round(Math.cos(n * 2.1 + i) * 15)} cy={Math.round(Math.sin(n * 2.1 + i) * 15)} rx={rx * 1.05} ry={ry * 1.05} stroke={color} strokeWidth={11} />
            ))}
            <path d="M-82 -30A87 87 0 0 1 8 -86" stroke="#fffcf0" strokeWidth={20} />
          </g>
          <ellipse rx={rx} ry={ry} stroke={TINTA} strokeWidth={17} />
        </g>
      ))}
    </g>
    <path d={CORAZON} fill="#fffcf2" stroke={SOL} strokeWidth={13} transform="translate(-14 10)" />
    <path d={CORAZON} stroke={ORQUIDEA} strokeWidth={13} transform="translate(16 -8)" />
    <path d={CORAZON} fill="url(#flor-rubor)" stroke={TINTA} strokeWidth={21} />
    <path className="seria" d={SERIA} stroke={TINTA} strokeWidth={25} />
    <path className="media" d={MEDIA} stroke={TINTA} strokeWidth={25} />
    <g className="sonrisa">
      <path d={SONRISA} stroke={CORAL} strokeWidth={14} transform="translate(10 -26)" />
      <path d={SONRISA} stroke={TINTA} strokeWidth={25} />
    </g>
    <g className="ojos">
      <path d={OJOS} stroke={ORQUIDEA} strokeWidth={11} transform="translate(5 22)" />
      <path d={OJOS} stroke={TINTA} strokeWidth={23} />
    </g>
  </g>
)

export const DefinicionesFlor = () => (
  <>
    <linearGradient id="flor-papel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff6da" />
      <stop offset="1" stopColor="#ffcbaa" />
    </linearGradient>
    <linearGradient id="flor-noche" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#b6aada" />
      <stop offset="1" stopColor="#9283c0" />
    </linearGradient>
    <radialGradient id="flor-sol">
      <stop offset="0.2" stopColor="#ffde78" stopOpacity={0.75} />
      <stop offset="1" stopColor="#ffde78" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="flor-rubor">
      <stop offset="0.05" stopColor={CORAL} stopOpacity={0.4} />
      <stop offset="0.5" stopColor={CORAL} stopOpacity={0} />
      <stop offset="0.95" stopColor={CORAL} stopOpacity={0.4} />
    </linearGradient>
  </>
)
