export interface ElectricalFact {
  title: string;
  body: string;
}

export const ELECTRICAL_FACTS: ElectricalFact[] = [
  {
    title: '¿Quién fue Georg Simon Ohm?',
    body: 'En 1827, este físico alemán publicó su famosa ley V = I·R usando pilas rudimentarias e hilos de cobre; al principio casi nadie le creyó y pasó años sin reconocimiento.',
  },
  {
    title: '¿Por qué se llama amperio?',
    body: 'La unidad de corriente (A) honra al francés André-Marie Ampère, pionero del electromagnetismo que describió cómo interactúan dos cables con corriente.',
  },
  {
    title: 'El origen del voltio',
    body: 'Debe su nombre al italiano Alessandro Volta, quien inventó en 1800 la primera pila eléctrica capaz de producir una corriente directa continua.',
  },
  {
    title: 'Sentido convencional vs. electrones',
    body: 'Benjamin Franklin asumió que la carga fluía de (+) a (−) antes de que se descubriera el electrón. Aunque los electrones viajan al revés, la convención sigue usándose en todos los diagramas.',
  },
  {
    title: 'Kirchhoff a los 21 años',
    body: 'Gustav Kirchhoff formuló sus leyes de corrientes y voltajes en 1845 cuando todavía era estudiante universitario de apenas 21 años.',
  },
  {
    title: '¿Por qué vatios (W)?',
    body: 'El vatio honra a James Watt, el ingeniero escocés que perfeccionó la máquina de vapor e introdujo la idea de medir cuánta energía se transforma por segundo.',
  },
];
