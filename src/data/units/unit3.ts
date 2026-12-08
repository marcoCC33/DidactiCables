import { Unit } from '../../types/circuit';

export const UNIT_3: Unit = {
  id: 3,
  title: 'Análisis de Circuitos',
  description:
    'Aplica las Leyes de Kirchhoff (LCK y LVK) en nodos y trayectorias cerradas con múltiples fuentes, y resuelve redes con análisis nodal y de mallas.',
  accentColor: 'purple',
  levels: [
    {
      id: 5,
      unitId: 3,
      title: 'Leyes de Kirchhoff',
      subtitle: 'LCK (∑ I_in = ∑ I_out) en nodos y LVK (∑ V = 0 V) en mallas',
      estimatedMinutes: 7,
      theory: {
        intro:
          'Las Leyes de Kirchhoff permiten analizar cualquier circuito con una o varias fuentes de voltaje y corriente aplicando la conservación de la carga en nodos y de la energía en trayectorias cerradas.',
        concepts: [
          {
            title: 'Ley de Corrientes de Kirchhoff (LCK)',
            description:
              'Un nodo es el punto de unión de 2 o más elementos de un circuito. La suma de todas las corrientes que entran en un nodo debe ser igual a la suma de las corrientes que salen de él: ∑ I_in = ∑ I_out.',
          },
          {
            title: 'Ley de Voltajes de Kirchhoff (LVK / LTK)',
            description:
              'La suma algebraica de todos los voltajes en cualquier trayectoria cerrada (o malla) debe ser igual a 0 V: ∑ V = 0 V.',
          },
        ],
        formulas: [
          {
            expression: '∑ I_in = ∑ I_out',
            texList: ['\\sum I_{\\text{in}} = \\sum I_{\\text{out}}'],
            label: 'Ley de Corrientes de Kirchhoff (LCK)',
            note: 'En cualquier nodo del circuito',
          },
          {
            expression: '∑ V = 0 V',
            texList: ['\\sum V = 0\\,\\text{V}'],
            label: 'Ley de Voltajes de Kirchhoff (LVK)',
            note: 'En cualquier trayectoria cerrada del circuito',
          },
        ],
        workedExample: {
          statement:
            'A un nodo entran las corrientes I1 = 1 A e I3 = 2 A, y salen I2 = 2.5 A e IL. Determina el valor de IL aplicando LCK.',
          diagram: { id: 'circuit-u3-n5-example' },
          steps: [
            'Planteamos LCK en el nodo: ∑ I_in = ∑ I_out  ⇒  I1 + I3 = I2 + IL.',
            'Sustituimos valores: 1 A + 2 A = 2.5 A + IL  ⇒  3 A = 2.5 A + IL.',
            'Despejamos: IL = 3 A − 2.5 A = 0.5 A.',
          ],
          result: 'IL = 0.5 A',
          resultTex: 'I_L = 0.5\\,\\text{A}',
        },
      },
      exercises: [
        {
          id: 'u3-l5-e1',
          levelId: 5,
          order: 1,
          kind: 'numeric',
          prompt:
            'Al nodo A entran I1 = 7 A e I2, y salen I3 = 6 A e I4 = 5 A. Aplica LCK (∑ I_in = ∑ I_out) para calcular la corriente I2 que entra al nodo.',
          diagram: { id: 'circuit-u3-n5-e1' },
          exactValue: 4,
          unit: 'A',
          placeholder: 'Ej. 4',
          hint: 'Iguala la suma de las corrientes que entran al nodo (7 A + I2) con la suma de las que salen (6 A + 5 A).',
          solutionSteps: [
            'Aplicamos LCK en el Nodo A: ∑ I_in = ∑ I_out  ⇒  I1 + I2 = I3 + I4.',
            'Sustituimos: 7 A + I2 = 6 A + 5 A  ⇒  7 A + I2 = 11 A.',
            'Despejamos: I2 = 11 A − 7 A = 4 A.',
          ],
          correctAnswerDisplay: '4 A',
        },
        {
          id: 'u3-l5-e2',
          levelId: 5,
          order: 2,
          kind: 'numeric',
          prompt:
            'En el circuito paralelo alimentado por VT = 12 V con R1 = 4 Ω y R2 = 6 Ω, calcula las corrientes de rama (I1 e I2) y aplica LCK (∑ I_in = ∑ I_out) en el nodo superior para hallar la corriente total IT.',
          diagram: { id: 'circuit-u3-n5-e2' },
          exactValue: 5,
          unit: 'A',
          placeholder: 'Ej. 5',
          hint: 'En paralelo ambas resistencias tienen 12 V: calcula I1 = 12 V / 4 Ω e I2 = 12 V / 6 Ω, y súmalas por LCK (IT = I1 + I2).',
          solutionSteps: [
            'En paralelo el voltaje es igual en ambas ramas (12 V): I1 = 12 V / 4 Ω = 3 A.',
            'Calculamos la segunda rama: I2 = 12 V / 6 Ω = 2 A.',
            'Aplicamos LCK en el nodo superior: IT = I1 + I2 = 3 A + 2 A = 5 A.',
          ],
          correctAnswerDisplay: '5 A',
        },
        {
          id: 'u3-l5-e3',
          levelId: 5,
          order: 3,
          kind: 'multiple-choice',
          prompt:
            'En el circuito mixto alimentado por VS = 18 V, circula una corriente total IT = 3 A y la caída de voltaje en R1 = 3 Ω es V1 = 9 V. Aplicando LVK en la trayectoria cerrada exterior, ¿cuánto vale el voltaje en las ramas en paralelo R2 y R3?',
          diagram: { id: 'circuit-u3-n5-e3' },
          options: [
            {
              id: 'A',
              text: 'V2 = V3 = 9 V, porque por LVK restan 9 V tras R1 y ambas ramas están en paralelo',
            },
            {
              id: 'B',
              text: 'V2 = V3 = 18 V, porque todas las resistencias reciben el voltaje total de la fuente',
            },
            {
              id: 'C',
              text: 'V2 = 4.5 V y V3 = 4.5 V, porque los 9 V restantes se dividen a la mitad en paralelo',
            },
            {
              id: 'D',
              text: 'V2 = V3 = 6 V, porque el voltaje se reparte en partes iguales entre las tres resistencias',
            },
          ],
          correctOptionId: 'A',
          hint: 'Recorre la trayectoria cerrada en sentido horario entrando por el signo menos (−) de la fuente: −VS + V1 + V2 = 0 V. Recuerda que en paralelo los voltajes son iguales.',
          solutionSteps: [
            'Recorremos la trayectoria cerrada en sentido horario desde el polo negativo (−) de la fuente: −18 V + 9 V + V2 = 0 V.',
            'Simplificamos y despejamos el voltaje del bloque paralelo: −9 V + V2 = 0 V  ⇒  V2 = 9 V.',
            'Como R2 y R3 están en paralelo, comparten el mismo voltaje: V2 = V3 = 9 V.',
          ],
          correctAnswerDisplay: 'Opción A: V2 = V3 = 9 V',
        },
        {
          id: 'u3-l5-e4',
          levelId: 5,
          order: 4,
          kind: 'numeric',
          prompt:
            'En la malla cerrada con fuente VT = 24 V y tres resistencias R1, R2 y R3 en serie, las caídas son V1 = 8 V y V2 = 9 V. Aplicando LVK (∑ V = 0 V), calcula V3.',
          diagram: { id: 'circuit-u3-n5-e4' },
          exactValue: 7,
          unit: 'V',
          placeholder: 'Ej. 7',
          hint: 'La suma de las tres caídas V1 + V2 + V3 debe igualar al voltaje de la fuente VT = 24 V.',
          solutionSteps: [
            'Recorremos la trayectoria cerrada en sentido horario desde el signo menos (−) de la fuente: −VT + V1 + V2 + V3 = 0 V.',
            'Sustituimos: −24 + 8 + 9 + V3 = 0  ⇒  −7 + V3 = 0.',
            'Despejamos: V3 = 7 V.',
          ],
          correctAnswerDisplay: '7 V',
        },
      ],
    },
    {
      id: 6,
      unitId: 3,
      title: 'Introducción a nodos y mallas',
      subtitle: 'Análisis de nodos (LCK, (n−1) ecuaciones) y análisis de mallas (LVK)',
      estimatedMinutes: 8,
      theory: {
        intro:
          'El análisis de nodos y el análisis de mallas sistematizan LCK y LVK en ecuaciones lineales para resolver redes con múltiples fuentes y ramas compartidas.',
        concepts: [
          {
            title: '¿Cómo identificar un nodo?',
            description:
              'Un nodo es cualquier punto de unión entre 2 o más elementos (fuentes o resistencias). Todo cable continuo sin componentes intermedios pertenece al mismo nodo; el cable inferior conectado a tierra (GND) es el nodo de referencia en la mayoría de los casos.',
            diagram: { id: 'circuit-u3-n6-t1' },
          },
          {
            title: '¿Cómo identificar una malla?',
            description:
              'Una malla es una trayectoria cerrada que no contiene ninguna otra trayectoria cerrada en su interior (como cada "ventana" independiente del esquema). A cada malla se le asigna una corriente propia (I1, I2, ...) en sentido horario.',
            diagram: { id: 'circuit-u3-n6-t2' },
          },
          {
            title: 'Análisis de Nodos (LCK — Voltajes)',
            fullWidth: true,
            description:
              'Fija un nodo de referencia (GND = 0 V) y plantea (n − 1) ecuaciones con LCK (∑ I_in = ∑ I_out). Para expresar cada corriente con la Ley de Ohm siempre restamos los voltajes de los dos extremos de la resistencia:',
            bullets: [
              {
                label: '¿Por qué se restan los voltajes?',
                text: 'La corriente por una resistencia no depende del voltaje de un solo punto, sino de la diferencia de voltaje entre sus dos extremos (del extremo donde sale la corriente al extremo donde llega): I = (V1 − VA) / R1.',
              },
              {
                label: 'Ejemplo práctico',
                text: 'Si V1 = 12 V y VA = 8 V están separados por R1 = 4 Ω, la caída real en R1 es 12 V − 8 V = 4 V, así que circula I = (12 − 8) / 4 = 1 A.',
              },
              {
                label: 'Rama hacia tierra (0 V)',
                text: 'Si el otro extremo es GND (0 V), la resta se simplifica: I = (VA − 0) / R2 = VA / R2.',
              },
            ],
            diagram: { id: 'circuit-u3-n6-t3' },
          },
          {
            title: 'Análisis de Mallas (LVK — Corrientes)',
            fullWidth: true,
            description:
              'Recorre cada malla en el mismo sentido (por ejemplo, horario) aplicando LVK (∑ V = 0 V). Cuando una resistencia queda entre dos mallas adyacentes, usamos la diferencia de sus corrientes:',
            bullets: [
              {
                label: '¿Por qué se restan las corrientes?',
                text: 'Como I1 e I2 giran en el mismo sentido (horario), al pasar por la resistencia compartida (por ejemplo R3) una corriente baja y la otra sube en dirección opuesta; por eso la corriente neta real que atraviesa R3 es la resta de ambas.',
              },
              {
                label: '¿Qué corriente va primero?',
                text: 'Siempre coloca positiva la corriente de la malla que estás analizando y resta la de la malla vecina: en Malla 1 escribes R3·(I1 − I2) y en Malla 2 escribes R3·(I2 − I1).',
              },
              {
                label: 'Ejemplo práctico',
                text: 'Si I1 = 5 A baja por R3 = 2 Ω e I2 = 2.5 A sube por ella, la corriente neta es 5 A − 2.5 A = 2.5 A y la caída de voltaje en R3 es V = 2·(5 − 2.5) = 5 V.',
              },
            ],
            diagram: { id: 'circuit-u3-n6-t4' },
          },
        ],
        formulas: [
          {
            expression: 'Método de Análisis de Nodos (LCK)',
            steps: [
              'Identifica los nodos del circuito y elige uno de referencia (GND = 0 V).',
              'Asigna un nombre (V1, V2, ...) al voltaje de cada uno de los demás nodos.',
              'En cada nodo, iguala las corrientes que entran y salen usando LCK (∑ I_in = ∑ I_out) y aplica la Ley de Ohm para calcularlas.',
              'Resuelve el sistema de ecuaciones para obtener los voltajes en cada nodo.',
            ],
            label: 'Análisis de Nodos (LCK)',
            note: 'No existe una única ecuación fija: depende de las ramas conectadas al nodo',
          },
          {
            expression: 'Método de Análisis de Mallas (LVK)',
            steps: [
              'Identifica cada trayectoria cerrada (malla) del circuito.',
              'Asigna una corriente (I1, I2, ...) en cada malla, todas girando en el mismo sentido (por ejemplo, horario).',
              'Aplica LVK (∑ V = 0 V) en cada malla; si dos mallas comparten una resistencia, resta sus corrientes.',
              'Resuelve el sistema de ecuaciones para hallar las corrientes de malla.',
            ],
            label: 'Análisis de Mallas (LVK)',
            note: 'No existe una única ecuación fija: depende de las fuentes y resistencias de cada malla',
          },
        ],
        workedExample: {
          statement:
            'En un circuito con un nodo esencial VA y referencia GND (0 V), entra una fuente de corriente IS = 6 A a VA, conectado a tierra por R1 = 6 Ω y R2 = 3 Ω. Calcula VA.',
          diagram: { id: 'circuit-u3-n6-example' },
          steps: [
            'Planteamos LCK en el nodo VA (∑ I_in = ∑ I_out): 6 A = VA/6 + VA/3.',
            'Multiplicamos toda la ecuación por 6 para eliminar fracciones: 36 = VA + 2·VA.',
            'Resolvemos: 3·VA = 36  ⇒  VA = 12 V.',
          ],
          result: 'VA = 12 V',
          resultTex: 'V_A = 12\\,\\text{V}',
        },
      },
      exercises: [
        {
          id: 'u3-l6-e1',
          levelId: 6,
          order: 1,
          kind: 'numeric',
          prompt:
            'En el siguiente circuito con V1 = 12 V, R1 = 4 Ω, R2 = 4 Ω e IS = 1 A, aplica análisis de nodos para calcular el voltaje VA.',
          diagram: { id: 'circuit-u3-n6-e1' },
          exactValue: 8,
          unit: 'V',
          placeholder: 'Ej. 8',
          hint: 'Plantea LCK en VA: (VA − 12)/4 + VA/4 = 1. Multiplica ambos lados por 4 para despejar fácilmente.',
          solutionSteps: [
            'Aplicamos LCK en el nodo VA: (VA − 12)/4 + VA/4 = 1.',
            'Multiplicamos por 4: (VA − 12) + VA = 4.',
            'Agrupamos y despejamos: 2·VA = 16  ⇒  VA = 8 V.',
          ],
          correctAnswerDisplay: '8 V',
        },
        {
          id: 'u3-l6-e2',
          levelId: 6,
          order: 2,
          kind: 'numeric',
          prompt:
            'En el circuito de dos mallas con fuente V1 = 15 V, R1 = 2 Ω, resistencia compartida R3 = 2 Ω y R2 = 2 Ω, aplica análisis de mallas (LVK) para calcular la corriente de malla I1.',
          diagram: { id: 'circuit-u3-n6-e2' },
          exactValue: 5,
          unit: 'A',
          placeholder: 'Ej. 5',
          hint: 'Malla 1: −15 + 2·I1 + 2·(I1 − I2) = 0. Malla 2: 2·(I2 − I1) + 2·I2 = 0 (de aquí I2 = 0.5·I1).',
          solutionSteps: [
            'Malla 2 (LVK): 2·(I2 − I1) + 2·I2 = 0  ⇒  4·I2 = 2·I1  ⇒  I2 = 0.5·I1.',
            'Malla 1 (LVK): −15 + 2·I1 + 2·(I1 − I2) = 0  ⇒  4·I1 − 2·I2 = 15.',
            'Sustituimos I2 = 0.5·I1: 4·I1 − I1 = 15  ⇒  3·I1 = 15  ⇒  I1 = 5 A.',
          ],
          correctAnswerDisplay: '5 A',
        },
        {
          id: 'u3-l6-e3',
          levelId: 6,
          order: 3,
          kind: 'multiple-choice',
          prompt:
            'En el circuito de tres mallas mostrado (corrientes horarias I1, I2 e I3), aplica análisis de mallas (LVK) en la Malla 2 (superior derecha). ¿Cuál es su ecuación simplificada?',
          diagram: { id: 'circuit-u3-n6-e3' },
          options: [
            {
              id: 'A',
              text: '−I1 + 6·I2 − 3·I3 = 0',
            },
            {
              id: 'B',
              text: 'I1 + 6·I2 + 3·I3 = 0',
            },
            {
              id: 'C',
              text: '−I1 + 6·I2 − 3·I3 = 6',
            },
            {
              id: 'D',
              text: '−2·I1 + 5·I2 − 3·I3 = 0',
            },
          ],
          correctOptionId: 'A',
          hint: 'La Malla 2 no tiene fuentes de voltaje y recorre las resistencias de 1 Ω (compartida con I1), 2 Ω (solo de I2) y 3 Ω (compartida con I3): 1·(I2 − I1) + 2·I2 + 3·(I2 − I3) = 0.',
          solutionSteps: [
            'Recorremos la Malla 2 en sentido horario aplicando LVK (∑ V = 0 V): 1·(I2 − I1) + 2·I2 + 3·(I2 − I3) = 0.',
            'Expandimos cada término: I2 − I1 + 2·I2 + 3·I2 − 3·I3 = 0.',
            'Agrupamos términos semejantes: −I1 + 6·I2 − 3·I3 = 0.',
          ],
          correctAnswerDisplay: 'Opción A: −I1 + 6·I2 − 3·I3 = 0',
        },
        {
          id: 'u3-l6-e4',
          levelId: 6,
          order: 4,
          kind: 'numeric',
          prompt:
            'En el circuito nodal con dos fuentes, el nodo VA se conecta a V1 = 10 V mediante R1 = 14 Ω, a V2 = 3 V mediante R2 = 10 Ω, y a tierra (0 V) mediante R3 = 8 Ω. Calcula VA.',
          diagram: { id: 'circuit-u3-n6-e4' },
          exactValue: 3.42,
          unit: 'V',
          placeholder: 'Ej. 3.42',
          hint: 'Aplica LCK (∑ I_in = ∑ I_out): (10 − VA)/14 + (3 − VA)/10 = VA/8. Multiplica toda la ecuación por (14)(10)(8) para quitar denominadores.',
          solutionSteps: [
            'Ecuación LCK en VA: (10 − VA)/14 + (3 − VA)/10 = VA/8.',
            'Multiplicamos por (14)(10)(8): 80·(10 − VA) + 112·(3 − VA) = 140·VA.',
            'Expandimos: 800 − 80·VA + 336 − 112·VA = 140·VA  ⇒  1,136 = 332·VA  ⇒  VA = 3.42 V.',
          ],
          correctAnswerDisplay: '3.42 V',
        },
      ],
    },
  ],
};
