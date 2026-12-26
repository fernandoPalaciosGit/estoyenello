import { APPS } from '../apps'
import { RuedaEmociones } from '../ruedas/RuedaEmociones'
import { FAMILIAS } from './emociones'
import { Guia } from './Guia'

export const GuiaEmociones = () => (
  <Guia
    tema="emociones"
    titulo="Rueda de las emociones: lista y significado"
    intro="«Estoy mal» puede ser miedo, tristeza o vergüenza. La rueda ayuda a afinar: partes de una emoción grande y avanzas hacia fuera hasta la palabra que encaja con lo que sientes."
    app={{ url: APPS.comEstam!, accion: 'Abrir la rueda de las emociones' }}
    otra={{ url: '/rueda-de-la-vida', titulo: 'Rueda de la vida: qué es y cómo hacerla' }}
    rueda={<RuedaEmociones />}
  >
    <h2>Cómo usarla</h2>
    <ol>
      <li>
        <strong>Elige un momento concreto.</strong> Es más fácil ponerle nombre a lo que pasó esta mañana que a toda la semana.
      </li>
      <li>
        <strong>Empieza por el cuerpo.</strong> Un nudo en el estómago o la mandíbula apretada son pistas.
      </li>
      <li>
        <strong>Escoge la familia que más se acerque.</strong> No hace falta acertar a la primera.
      </li>
      <li>
        <strong>Avanza hacia fuera.</strong> De Miedo a Inquietud, y de Inquietud a Nervios. Quédate donde la palabra encaje.
      </li>
    </ol>
    <p>Pueden caber dos emociones a la vez, aunque parezcan opuestas. Ninguna es buena o mala: cada una avisa de algo.</p>

    <h2>Las ocho familias de emociones</h2>
    <p>Las definiciones están en primera persona, tal como se notan por dentro.</p>
    <ul className="indice">
      {FAMILIAS.map((f) => (
        <li key={f.id}>
          <a className={f.id} href={`#${f.id}`}>
            {f.nombre}
          </a>
        </li>
      ))}
    </ul>
    {FAMILIAS.map((f) => (
      <section key={f.id} id={f.id} className={`familia ${f.id}`}>
        <h3>{f.nombre}</h3>
        <p>
          <strong>{f.definicion}</strong> Suele pedir {f.pide}.
        </p>
        <dl>
          {f.ramas.map((r) => (
            <div key={r.nombre}>
              <dt>{r.nombre}</dt>
              <dd>
                {r.definicion} <span>Matices: {r.matices.join(' y ').toLowerCase()}.</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    ))}

    <h2>De dónde viene</h2>
    <p>
      Hay varias ruedas, y ninguna es la definitiva. La de{' '}
      <a href="https://health.clevelandclinic.org/feelings-wheel">Gloria Willcox, de 1982</a>, va de unas pocas emociones en el centro a
      palabras más precisas en el borde. La de Robert Plutchik ordena ocho emociones básicas en parejas opuestas. La de esta página sigue la
      idea de Willcox con un vocabulario propio en español: 8 familias, 24 emociones y 48 matices.
    </p>
  </Guia>
)
