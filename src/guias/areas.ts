// Copia de las áreas de la Rueda de la vida (`src/data/areas.ts` de su repositorio). Si cambian allí, cambian aquí.

export const AREAS = [
  { nombre: 'Familia', pregunta: '¿Te sientes a gusto con tu familia?', paso: 'Llamar a alguien de casa sin motivo' },
  { nombre: 'Amistad', pregunta: '¿Tienes amigos con los que contar?', paso: 'Quedar para un café esta semana' },
  { nombre: 'Pareja y afecto', pregunta: '¿Das y recibes el cariño que necesitas?', paso: 'Decir en voz alta algo que sientes' },
  { nombre: 'Trabajo', pregunta: '¿Te sientes bien con lo que haces cada día?', paso: 'Cerrar la jornada a una hora fija' },
  { nombre: 'Deporte y salud', pregunta: '¿Cuidas tu cuerpo y descansas bien?', paso: 'Salir a caminar 30 minutos' },
  { nombre: 'Ocio', pregunta: '¿Sacas tiempo para lo que te gusta?', paso: 'Retomar una afición que dejaste' },
  { nombre: 'Móvil y redes', pregunta: '¿Decides tú cuándo coger el móvil y cuándo dejarlo?', paso: 'Dejar el móvil fuera del dormitorio' },
  { nombre: 'Dinero', pregunta: '¿Te da tranquilidad cómo llevas el dinero?', paso: 'Apuntar los gastos de tres días' },
] as const
