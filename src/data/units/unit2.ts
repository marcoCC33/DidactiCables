import { Unit } from '../../types/circuit';

export const UNIT_2: Unit = {
  id: 2,
  title: 'Asociaciones y Divisores',
  description:
    'Reduce redes de resistencias en serie, paralelo y mixtas, y calcula voltajes o corrientes de rama al instante con las reglas de división.',
  accentColor: 'blue',
  levels: [
    {
      id: 3,
      unitId: 2,
      title: 'Serie y paralelo',
      subtitle: 'Resistencia equivalente en conexiones serie, paralelo y mixtas',
      estimatedMinutes: 6,
      theory: {
        intro:
          'Casi ningún circuito real tiene una sola resistencia. Simplificar resistencias en serie o paralelo hacia una resistencia equivalente (Req) permite encontrar la corriente total que entrega la fuente.',
        concepts: [
          {
            title: 'Conexión en serie',
            description:
              'Las resistencias comparten un único camino: por todas circula exactamente la misma corriente I, y sus voltajes se suman. La resistencia total siempre aumenta.',
          },
          {
            title: 'Conexión en paralelo',
            description:
              'Todas las ramas se conectan entre el mismo par de nodos, por lo que comparten exactamente el mismo voltaje V. La resistencia equivalente siempre es menor que la menor resistencia individual.',
          },
          {
            title: 'Circuitos mixtos',
            description:
              'Se resuelven paso a paso desde los bloques internos hacia la fuente: primero reduces el grupo paralelo y luego lo sumas con las resistencias en serie.',
          },
        ],
        formulas: [
          {
            expression: 'Req = R1 + R2 + R3',
            label: 'Resistencias en serie',
            note: 'Misma corriente I en cada elemento',
          },
          {
            expression: 'Req = (R1 · R2) / (R1 + R2)',
            label: 'Dos resistencias en paralelo',
            note: 'General: 1/Req = 1/R1 + 1/R2 + ...',
          },
        ],
        workedExample: {
          statement:
            'Dos resistencias de R1 = 6 Ω y R2 = 3 Ω se conectan en paralelo a una fuente de V = 12 V. Calcula la resistencia equivalente Req y la corriente total IT.',
          diagram: {
            type: 'parallel-2',
            voltageLabel: '12 V',
            r1: '6 Ω',
            r2: '3 Ω',
            currentLabel: 'IT = ?',
          },
          steps: [
            'Aplicamos producto sobre suma para el paralelo: Req = (6 · 3) / (6 + 3) = 18 / 9 = 2 Ω.',
            'Observamos que 2 Ω es menor que la menor resistencia (3 Ω), lo cual confirma el cálculo.',
            'Hallamos la corriente total con Ley de Ohm: IT = V / Req = 12 V / 2 Ω = 6 A.',
          ],
          result: 'Req = 2 Ω  ·  IT = 6 A',
        },
      },
      exercises: [
        {
          id: 'u2-l3-e1',
          levelId: 3,
          order: 1,
          kind: 'numeric',
          prompt:
            'Tres resistencias de R1 = 10 Ω, R2 = 22 Ω y R3 = 18 Ω están conectadas en serie. Calcula la resistencia equivalente total Req.',
          diagram: {
            type: 'series-3',
            voltageLabel: '25 V',
            r1: '10 Ω',
            r2: '22 Ω',
            r3: '18 Ω',
            currentLabel: 'I',
          },
          exactValue: 50,
          unit: 'Ω',
          placeholder: 'Ej. 50',
          hint: 'En una asociación en serie la corriente atraviesa todas las resistencias una tras otra, así que sus valores se suman directamente.',
          solutionSteps: [
            'Las tres resistencias comparten el mismo camino único (conexión en serie).',
            'Aplicamos Req = R1 + R2 + R3.',
            'Sumamos: Req = 10 + 22 + 18 = 50 Ω.',
          ],
          correctAnswerDisplay: '50 Ω',
        },
        {
          id: 'u2-l3-e2',
          levelId: 3,
          order: 2,
          kind: 'numeric',
          prompt:
            'Dos resistencias de R1 = 12 Ω y R2 = 4 Ω están conectadas en paralelo. ¿Cuál es su resistencia equivalente Req?',
          diagram: {
            type: 'parallel-2',
            voltageLabel: '12 V',
            r1: '12 Ω',
            r2: '4 Ω',
            currentLabel: 'IT',
          },
          exactValue: 3,
          unit: 'Ω',
          placeholder: 'Ej. 3',
          hint: 'Usa la regla de producto dividido entre la suma: Req = (R1 · R2) / (R1 + R2). El resultado debe ser menor que 4 Ω.',
          solutionSteps: [
            'Como hay dos resistencias en paralelo, aplicamos Req = (R1 · R2) / (R1 + R2).',
            'Sustituimos: Req = (12 · 4) / (12 + 4) = 48 / 16.',
            'Dividimos: Req = 3 Ω.',
          ],
          correctAnswerDisplay: '3 Ω',
        },
        {
          id: 'u2-l3-e3',
          levelId: 3,
          order: 3,
          kind: 'multiple-choice',
          prompt:
            '¿Cuál de las siguientes propiedades se cumple SIEMPRE en un circuito de resistencias conectadas en paralelo?',
          diagram: {
            type: 'parallel-2',
            voltageLabel: '15 V',
            r1: '10 Ω',
            r2: '30 Ω',
            currentLabel: 'IT',
          },
          options: [
            {
              id: 'A',
              text: 'Todas las ramas tienen el mismo voltaje y Req es menor que la resistencia más pequeña',
            },
            {
              id: 'B',
              text: 'Circula exactamente la misma corriente por todas las ramas sin importar sus valores',
            },
            {
              id: 'C',
              text: 'La resistencia equivalente se obtiene sumando R1 + R2 directamente',
            },
            {
              id: 'D',
              text: 'Si se abre una rama, se corta inmediatamente la corriente en todas las demás',
            },
          ],
          correctOptionId: 'A',
          hint: 'Todas las ramas en paralelo nacen y terminan en el mismo par de nodos, y al agregar caminos adicionales la oposición total disminuye.',
          solutionSteps: [
            'Por estar conectadas entre los mismos dos nodos, todas las ramas comparten el mismo voltaje V.',
            'Cada nueva rama paralela abre un camino extra para la corriente, haciendo que Req sea siempre menor que la resistencia individual más baja.',
          ],
          correctAnswerDisplay:
            'Opción A: Todas las ramas tienen el mismo voltaje y Req es menor que la resistencia más pequeña',
        },
        {
          id: 'u2-l3-e4',
          levelId: 3,
          order: 4,
          kind: 'numeric',
          prompt:
            'En el circuito mixto, R1 = 4 Ω está en serie con el paralelo de R2 = 6 Ω y R3 = 12 Ω, alimentados por V = 16 V. Calcula la corriente total IT que entrega la fuente.',
          diagram: {
            type: 'series-parallel',
            voltageLabel: '16 V',
            r1: '4 Ω',
            r2: '6 Ω',
            r3: '12 Ω',
            currentLabel: 'IT = ?',
          },
          exactValue: 2,
          unit: 'A',
          placeholder: 'Ej. 2',
          hint: 'Resuelve en 2 pasos: primero obtén el paralelo R23 entre 6 Ω y 12 Ω, luego súmalo a R1 = 4 Ω y aplica IT = V / Req.',
          solutionSteps: [
            'Reducimos el paralelo de R2 y R3: R23 = (6 · 12) / (6 + 12) = 72 / 18 = 4 Ω.',
            'Sumamos R1 en serie con R23: Req = 4 Ω + 4 Ω = 8 Ω.',
            'Aplicamos la Ley de Ohm para la corriente total: IT = V / Req = 16 V / 8 Ω = 2 A.',
          ],
          correctAnswerDisplay: '2 A',
        },
      ],
    },
    {
      id: 4,
      unitId: 2,
      title: 'Divisores de voltaje y corriente',
      subtitle: 'Atajos directos para repartir tensión en serie y corriente en paralelo',
      estimatedMinutes: 6,
      theory: {
        intro:
          'Las reglas de divisor de voltaje y divisor de corriente permiten hallar directamente el voltaje de una resistencia en serie o la corriente de una rama en paralelo sin resolver todo el circuito paso a paso.',
        concepts: [
          {
            title: 'Divisor de voltaje (circuito en serie)',
            description:
              'El voltaje total Vs se reparte de forma directamente proporcional al valor de cada resistencia: la resistencia más grande absorbe una mayor fracción del voltaje.',
          },
          {
            title: 'Divisor de corriente (dos ramas en paralelo)',
            description:
              'La corriente total IT se reparte de forma inversamente proporcional a la resistencia: la rama con menor resistencia recibe la mayor parte de la corriente (en el numerador va la resistencia contraria).',
          },
        ],
        formulas: [
          {
            expression: 'Vx = Vs · [ Rx / (R1 + R2) ]',
            label: 'Divisor de voltaje',
            note: 'Válido para resistencias en serie',
          },
          {
            expression: 'I1 = IT · [ R2 / (R1 + R2) ]',
            label: 'Divisor de corriente (2 ramas)',
            note: 'Usa la resistencia opuesta R2 en el numerador',
          },
        ],
        workedExample: {
          statement:
            'Un divisor de voltaje tiene Vs = 20 V, R1 = 30 Ω y R2 = 70 Ω. Calcula el voltaje de salida V2 en la resistencia R2.',
          diagram: {
            type: 'voltage-divider',
            vs: '20 V',
            r1: '30 Ω',
            r2: '70 Ω',
            v2Label: 'V2 = ?',
            highlightResistor: 'r2',
          },
          steps: [
            'Identificamos la resistencia total en serie: R1 + R2 = 30 + 70 = 100 Ω.',
            'Aplicamos el divisor de voltaje para R2: V2 = Vs · [ R2 / (R1 + R2) ].',
            'Sustituimos: V2 = 20 V · (70 / 100) = 20 · 0.7 = 14 V.',
          ],
          result: 'V2 = 14 V',
        },
      },
      exercises: [
        {
          id: 'u2-l4-e1',
          levelId: 4,
          order: 1,
          kind: 'numeric',
          prompt:
            'En el divisor de voltaje mostrado, la fuente entrega Vs = 18 V y las resistencias en serie son R1 = 10 Ω y R2 = 20 Ω. Calcula el voltaje V2 en R2.',
          diagram: {
            type: 'voltage-divider',
            vs: '18 V',
            r1: '10 Ω',
            r2: '20 Ω',
            v2Label: 'V2 = ?',
            highlightResistor: 'r2',
          },
          exactValue: 12,
          unit: 'V',
          placeholder: 'Ej. 12',
          hint: 'Usa V2 = Vs · [ R2 / (R1 + R2) ]. Fíjate que R2 representa dos tercios de la resistencia total.',
          solutionSteps: [
            'Sumamos las resistencias en serie: R1 + R2 = 10 + 20 = 30 Ω.',
            'Aplicamos la fórmula del divisor de voltaje: V2 = 18 V · (20 / 30).',
            'Resolvemos: V2 = 18 · (2/3) = 12 V.',
          ],
          correctAnswerDisplay: '12 V',
        },
        {
          id: 'u2-l4-e2',
          levelId: 4,
          order: 2,
          kind: 'numeric',
          prompt:
            'Una fuente de corriente de IT = 10 A alimenta dos resistencias en paralelo: R1 = 6 Ω y R2 = 4 Ω. Calcula la corriente I1 que pasa por R1.',
          diagram: {
            type: 'current-divider',
            it: '10 A',
            r1: '6 Ω',
            r2: '4 Ω',
            i1Label: 'I1 = ?',
            i2Label: 'I2',
            highlightBranch: 'r1',
          },
          exactValue: 4,
          unit: 'A',
          placeholder: 'Ej. 4',
          hint: '¡Atención al numerador! En el divisor de corriente para I1 debes colocar la resistencia opuesta R2 arriba: I1 = IT · [ R2 / (R1 + R2) ].',
          solutionSteps: [
            'Aplicamos la regla del divisor de corriente para dos ramas: I1 = IT · [ R2 / (R1 + R2) ].',
            'Sustituimos valores: I1 = 10 A · [ 4 / (6 + 4) ] = 10 · (4 / 10).',
            'Obtenemos: I1 = 4 A (y los 6 A restantes fluyen por R2 = 4 Ω).',
          ],
          correctAnswerDisplay: '4 A',
        },
        {
          id: 'u2-l4-e3',
          levelId: 4,
          order: 3,
          kind: 'multiple-choice',
          prompt:
            'En un divisor de corriente formado por dos resistencias en paralelo (R1 = 2 Ω y R2 = 8 Ω), ¿por qué rama circula la mayor parte de la corriente total?',
          diagram: {
            type: 'current-divider',
            it: 'IT',
            r1: '2 Ω',
            r2: '8 Ω',
            i1Label: 'I1',
            i2Label: 'I2',
            highlightBranch: 'r1',
          },
          options: [
            {
              id: 'A',
              text: 'Por R1 (2 Ω), porque ofrece menor oposición y recibe el 80% de la corriente total',
            },
            {
              id: 'B',
              text: 'Por R2 (8 Ω), ya que su resistencia es cuatro veces mayor que R1',
            },
            {
              id: 'C',
              text: 'Se divide exactamente al 50% en cada rama por estar en paralelo',
            },
            {
              id: 'D',
              text: 'No circula corriente por R1 porque todo el voltaje cae en R2',
            },
          ],
          correctOptionId: 'A',
          hint: 'La corriente eléctrica prefiere el camino de menor resistencia. Calcula qué porcentaje da R2 / (R1 + R2).',
          solutionSteps: [
            'La corriente se reparte de manera inversamente proporcional a la resistencia de cada rama.',
            'Fracción en R1: R2 / (R1 + R2) = 8 / (2 + 8) = 8 / 10 = 80%.',
            'Por lo tanto, R1 (2 Ω) recibe el 80% de la corriente total y R2 solo el 20%.',
          ],
          correctAnswerDisplay:
            'Opción A: Por R1 (2 Ω), porque ofrece menor oposición y recibe el 80% de la corriente total',
        },
        {
          id: 'u2-l4-e4',
          levelId: 4,
          order: 4,
          kind: 'numeric',
          prompt:
            'En el divisor de voltaje con Vs = 15 V, R1 = 5 Ω y R2 = 10 Ω, calcula ahora el voltaje V1 en la resistencia superior R1.',
          diagram: {
            type: 'voltage-divider',
            vs: '15 V',
            r1: '5 Ω',
            r2: '10 Ω',
            v1Label: 'V1 = ?',
            highlightResistor: 'r1',
          },
          exactValue: 5,
          unit: 'V',
          placeholder: 'Ej. 5',
          hint: 'Como buscas el voltaje sobre R1, coloca R1 en el numerador: V1 = Vs · [ R1 / (R1 + R2) ].',
          solutionSteps: [
            'Resistencia total de la serie: R1 + R2 = 5 + 10 = 15 Ω.',
            'Aplicamos divisor de voltaje sobre R1: V1 = 15 V · (5 / 15).',
            'Simplificamos: V1 = 5 V (y V2 absorbe los 10 V restantes).',
          ],
          correctAnswerDisplay: '5 V',
        },
      ],
    },
  ],
};
