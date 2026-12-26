import { APPS } from '../apps'
import { RuedaVida } from '../ruedas/RuedaVida'
import { AREAS } from './areas'
import { Guia } from './Guia'

export const GuiaVida = () => (
  <Guia
    tema="vida"
    titulo="Rueda de la vida: qué es y cómo hacerla"
    intro="Es un dibujo de cómo va tu vida hoy: un círculo partido en áreas, cada una con una nota del 1 al 10. En unos minutos ves de un vistazo dónde estás a gusto y qué has dejado de lado."
    app={{ url: APPS.rueda!, accion: 'Hacer mi rueda de la vida' }}
    otra={{ url: '/rueda-de-las-emociones', titulo: 'Rueda de las emociones: lista y significado' }}
    rueda={<RuedaVida />}
  >
    <h2>Las ocho áreas y su pregunta</h2>
    <p>Hay muchas versiones. Esta usa ocho áreas, y cada una se responde de 1, nada, a 10, mucho. Un número alto siempre es bueno.</p>
    <table>
      <thead>
        <tr>
          <th scope="col">Área</th>
          <th scope="col">Pregunta</th>
          <th scope="col">Un paso pequeño</th>
        </tr>
      </thead>
      <tbody>
        {AREAS.map((a) => (
          <tr key={a.nombre}>
            <th scope="row">{a.nombre}</th>
            <td>{a.pregunta}</td>
            <td>{a.paso}</td>
          </tr>
        ))}
      </tbody>
    </table>

    <h2>Cómo hacerla paso a paso</h2>
    <ol>
      <li>
        <strong>Puntúa cada área del 1 al 10.</strong> Piensa en cómo estás ahora, no en cómo deberías estar. Suele valer la primera nota
        que te viene.
      </li>
      <li>
        <strong>Anota el porqué.</strong> Una frase basta. Dentro de un mes te dirá más que el número.
      </li>
      <li>
        <strong>Mira la forma entera.</strong> Fíjate en los hundimientos y también en lo que sostiene a lo demás.
      </li>
      <li>
        <strong>Elige una sola área.</strong> No tiene que ser la más baja: elige aquella en la que moverte un poco se notaría más.
      </li>
      <li>
        <strong>Decide un paso para esta semana.</strong> Pequeño y concreto: «salir a caminar 30 minutos» se puede hacer; «cuidarme más»,
        no se sabe cuándo está hecho.
      </li>
      <li>
        <strong>Repítela más adelante.</strong> Comparar dos ruedas enseña qué se ha movido.
      </li>
    </ol>

    <h2>Un ejemplo</h2>
    <p>
      En la rueda de arriba, Familia tiene un 9 y Trabajo un 8, pero Ocio se queda en un 3. La pregunta no es cómo llegar al 10, sino qué
      lo subiría a 4. Una respuesta posible es retomar una afición.
    </p>

    <h2>Cómo leer el resultado</h2>
    <ul>
      <li>
        <strong>No hay una rueda perfecta.</strong> Una mudanza o un trabajo nuevo descompensa la rueda, y puede estar bien
        así.
      </li>
      <li>
        <strong>Las notas son tuyas.</strong> Un 6 tuyo y un 6 de otra persona no significan lo mismo, así que no sirven para compararse.
      </li>
      <li>
        <strong>No es un test.</strong> Es una forma de ordenar lo que ya sabes y de empezar una conversación.
      </li>
    </ul>

    <h2>De dónde viene</h2>
    <p>
      La rueda de la vida es un ejercicio clásico del <em>coaching</em>. Suele{' '}
      <a href="https://positivepsychology.com/wheel-of-life/">atribuirse a Paul J. Meyer, en los años sesenta</a>. No hemos encontrado
      estudios que midan qué efecto tiene por sí sola, y por eso la proponemos como un punto de partida, sin prometer resultados.
    </p>

    <h2>Hacerla en papel</h2>
    <p>
      La <a href={APPS.rueda!}>rueda interactiva</a> incluye una hoja en blanco para imprimir y colorear: está en el botón del centro de
      la rueda.
    </p>
  </Guia>
)
