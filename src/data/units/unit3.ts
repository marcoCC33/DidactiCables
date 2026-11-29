import { Unit } from '../../types/circuit';

export const UNIT_3: Unit = {
  id: 3,
  title: 'Análisis de Circuitos',
  description:
    'Aplica las Leyes de Kirchhoff (LCK y LVK) en nodos y lazos con múltiples fuentes, y resuelve redes con análisis nodal y de mallas.',
  accentColor: 'purple',
  levels: [
    {
      id: 5,
      unitId: 3,
      title: 'Leyes de Kirchhoff',
      subtitle: 'LCK (∑ I_in = ∑ I_out), LVK (∑ V = 0 V) y circuitos de un solo lazo',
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
              'La suma algebraica de todos los voltajes en cualquier trayectoria cerrada (lazo o malla) debe ser igual a 0 V: ∑ V = 0 V.',
          },
          {
            title: 'Circuito de un solo lazo con dos fuentes',
            description:
              'Cuando dos fuentes de voltaje se oponen en un mismo lazo (Vs1 y Vs2), la fuente de mayor voltaje decide la dirección de la corriente I; la fuente menor absorbe potencia en lugar de generarla.',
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
          diagram: {
            type: 'kcl-node',
            nodeLabel: 'Nodo A',
            in1: 'I1 = 1 A',
            in2: 'I3 = 2 A',
            out1: 'I2 = 2.5 A',
            out2: 'IL = ?',
          },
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
            'Al nodo A entran I1 = 7 A e I2 = 4 A, y salen I3 = 6 A e I4. Aplica LCK (∑ I_in = ∑ I_out) para calcular I4.',
          diagram: {
            type: 'kcl-node',
            nodeLabel: 'Nodo A',
            in1: 'I1 = 7 A',
            in2: 'I2 = 4 A',
            out1: 'I3 = 6 A',
            out2: 'I4 = ?',
          },
          exactValue: 5,
          unit: 'A',
          placeholder: 'Ej. 5',
          hint: 'Iguala la suma de las corrientes que entran al nodo (7 A + 4 A) con la suma de las que salen (6 A + I4).',
          solutionSteps: [
            'Aplicamos LCK en el Nodo A: ∑ I_in = ∑ I_out  ⇒  I1 + I2 = I3 + I4.',
            'Sustituimos: 7 A + 4 A = 6 A + I4  ⇒  11 A = 6 A + I4.',
            'Despejamos: I4 = 11 A − 6 A = 5 A.',
          ],
          correctAnswerDisplay: '5 A',
        },
        {
          id: 'u3-l5-e2',
          levelId: 5,
          order: 2,
          kind: 'numeric',
          prompt:
            'En el circuito de un solo lazo con dos fuentes opuestas Vs1 = 120 V y Vs2 = 30 V, y resistencias R1 = 30 Ω y R2 = 15 Ω, aplica LVK (∑ V = 0 V) para calcular la corriente I en sentido horario.',
          diagram: {
            type: 'kvl-two-sources',
            vs1: '120 V',
            vs2: '30 V',
            r1: '30 Ω',
            r2: '15 Ω',
            currentLabel: 'I = ?',
          },
          exactValue: 2,
          unit: 'A',
          placeholder: 'Ej. 2',
          hint: 'Recorre la malla en sentido horario: −Vs1 + R1·I + Vs2 + R2·I = 0, de donde (R1 + R2)·I = Vs1 − Vs2.',
          solutionSteps: [
            'Planteamos LVK en sentido horario: −120 V + (30 Ω)·I + 30 V + (15 Ω)·I = 0.',
            'Agrupamos términos: (30 + 15)·I = 120 − 30  ⇒  45·I = 90.',
            'Despejamos la corriente: I = 90 V / 45 Ω = 2 A.',
          ],
          correctAnswerDisplay: '2 A',
        },
        {
          id: 'u3-l5-e3',
          levelId: 5,
          order: 3,
          kind: 'multiple-choice',
          prompt:
            'En el mismo circuito de un solo lazo (Vs1 = 120 V, Vs2 = 30 V opuesta, R1 = 30 Ω, R2 = 15 Ω, con I = 2 A horaria), ¿qué elemento genera energía y cuánta potencia entrega?',
          diagram: {
            type: 'kvl-two-sources',
            vs1: '120 V',
            vs2: '30 V',
            r1: '30 Ω',
            r2: '15 Ω',
            currentLabel: 'I = 2 A',
          },
          options: [
            {
              id: 'A',
              text: 'Vs1 genera 240 W, que son absorbidos exactamente por R1 (120 W), R2 (60 W) y Vs2 (60 W)',
            },
            {
              id: 'B',
              text: 'Ambas fuentes Vs1 y Vs2 generan 300 W en conjunto',
            },
            {
              id: 'C',
              text: 'Vs2 genera 60 W porque la corriente entra por su terminal positivo (+)',
            },
            {
              id: 'D',
              text: 'La potencia neta del circuito no se conserva cuando hay dos fuentes',
            },
          ],
          correctOptionId: 'A',
          hint: 'Calcula PS1 = Vs1 · I = (120 V)(2 A) y compáralo con PR1 = I²·R1, PR2 = I²·R2 y PS2 = Vs2 · I.',
          solutionSteps: [
            'En Vs1 la corriente sale por (+), así que genera: PS1 = (120 V)(2 A) = 240 W.',
            'Potencias absorbidas: PR1 = (2 A)²(30 Ω) = 120 W, PR2 = (2 A)²(15 Ω) = 60 W y PS2 = (30 V)(2 A) = 60 W.',
            'Verificación de conservación: 120 + 60 + 60 = 240 W.',
          ],
          correctAnswerDisplay:
            'Opción A: Vs1 genera 240 W, absorbidos por R1 (120 W), R2 (60 W) y Vs2 (60 W)',
        },
        {
          id: 'u3-l5-e4',
          levelId: 5,
          order: 4,
          kind: 'numeric',
          prompt:
            'En la malla cerrada con fuente VT = 24 V y tres resistencias R1, R2 y R3 en serie, las caídas son V1 = 8 V y V2 = 9 V. Aplicando LVK (∑ V = 0 V), calcula V3.',
          diagram: {
            type: 'kvl-loop',
            vs: '24 V',
            v1: '8 V',
            v2: '9 V',
            v3: 'V3 = ?',
            highlightV3: true,
          },
          exactValue: 7,
          unit: 'V',
          placeholder: 'Ej. 7',
          hint: 'La suma de las tres caídas V1 + V2 + V3 debe igualar al voltaje de la fuente VT = 24 V.',
          solutionSteps: [
            'Aplicamos LVK en la trayectoria cerrada: +VT − V1 − V2 − V3 = 0 V.',
            'Sustituimos: 24 − 8 − 9 − V3 = 0  ⇒  7 − V3 = 0.',
            'Obtenemos: V3 = 7 V.',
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
              'Un nodo es cualquier punto de unión entre 2 o más elementos (fuentes o resistencias). Todo cable continuo sin componentes intermedios pertenece al mismo nodo, aunque tenga curvas o esquinas; por lo general, el cable inferior conectado a tierra (GND = 0 V) es un solo nodo de referencia.',
          },
          {
            title: '¿Cómo identificar una malla?',
            description:
              'Una malla es una trayectoria cerrada que no contiene ningún otro lazo en su interior (como cada "ventana" independiente del esquema). A cada malla se le asigna una corriente propia (I1, I2, ...) en sentido horario.',
          },
          {
            title: 'Análisis de Nodos (LCK — Voltajes)',
            description:
              'Fija un nodo de referencia (GND = 0 V) y plantea (n − 1) ecuaciones con LCK: ∑ I_in = ∑ I_out. Si una fuente de voltaje queda entre dos nodos sin tocar tierra, forma un supernodo.',
          },
          {
            title: 'Análisis de Mallas (LVK — Corrientes)',
            description:
              'Recorre cada malla aplicando ∑ V = 0 V. En una resistencia compartida entre Malla 1 y Malla 2 (por ejemplo R3), la corriente neta que pasa por ella es (I1 − I2).',
          },
        ],
        formulas: [
          {
            expression: 'Método de Análisis de Nodos (LCK)',
            steps: [
              'Identifica los nodos del circuito y elige uno de referencia (GND = 0 V).',
              'Asigna un voltaje desconocido a cada uno de los (n − 1) nodos restantes.',
              'Plantea ∑ I_in = ∑ I_out en cada nodo usando Ley de Ohm para cada rama.',
              'Resuelve el sistema de ecuaciones para obtener los voltajes nodales.',
            ],
            label: 'Análisis de Nodos (LCK)',
            note: 'No existe una única ecuación fija: depende de las ramas conectadas al nodo',
          },
          {
            expression: 'Método de Análisis de Mallas (LVK)',
            steps: [
              'Identifica las mallas independientes (ventanas cerradas) del circuito.',
              'Asigna una corriente horaria (I1, I2, ...) a cada malla.',
              'Recorre cada malla aplicando ∑ V = 0 V; en resistencias compartidas usa la diferencia de corrientes.',
              'Resuelve el sistema de ecuaciones para hallar las corrientes de malla.',
            ],
            label: 'Análisis de Mallas (LVK)',
            note: 'No existe una única ecuación fija: depende de las fuentes y resistencias de cada malla',
          },
        ],
        workedExample: {
          statement:
            'En un circuito con un nodo esencial VA y referencia GND (0 V), entra una fuente de corriente IS = 6 A a VA, conectado a tierra por R1 = 6 Ω y R2 = 3 Ω. Calcula VA.',
          diagram: {
            type: 'nodal-single',
            nodeLabel: 'VA = ?',
            r1: '6 Ω',
            r2: '3 Ω',
            isLabel: 'IS = 6 A',
          },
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
            'Aplica análisis nodal en VA (con tierra 0 V abajo). La fuente V1 = 12 V se conecta a VA por R1 = 4 Ω, R2 = 4 Ω conecta VA a tierra, y entra una fuente de corriente IS = 1 A. Calcula VA.',
          diagram: {
            type: 'nodal-single',
            nodeLabel: 'VA = ?',
            vs: 'V1 = 12 V',
            r1: '4 Ω',
            r2: '4 Ω',
            isLabel: 'IS = 1 A',
          },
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
          diagram: {
            type: 'mesh-two',
            v1: 'V1 = 15 V',
            r1: '2 Ω',
            r3: '2 Ω',
            r2: '2 Ω',
            i1Label: 'I1 = ?',
            i2Label: 'I2',
          },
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
            'En el análisis de nodos con n nodos totales, ¿cuántas ecuaciones independientes se plantean y cómo se llama el caso donde una fuente de voltaje no toca el nodo de referencia (0 V)?',
          diagram: {
            type: 'nodal-single',
            nodeLabel: 'VA',
            vs: 'V1 = 12 V',
            r1: '4 Ω',
            r2: '4 Ω',
            showGndHighlight: true,
          },
          options: [
            {
              id: 'A',
              text: 'Se plantean (n − 1) ecuaciones con LCK, y esa fuente entre dos nodos no referidos forma un supernodo',
            },
            {
              id: 'B',
              text: 'Se plantean (n + 1) ecuaciones con LVK, y esa fuente se elimina del circuito',
            },
            {
              id: 'C',
              text: 'Siempre se plantea una sola ecuación sin necesidad de referencia GND',
            },
            {
              id: 'D',
              text: 'Se ignoran las resistencias conectadas al nodo de referencia',
            },
          ],
          correctOptionId: 'A',
          hint: 'Al fijar un nodo como referencia (0 V), quedan (n − 1) nodos desconocidos. Recuerda el nombre especial cuando una fuente de voltaje flota entre dos nodos.',
          solutionSteps: [
            'De los n nodos del circuito, uno es el nodo de referencia (0 V), dejando (n − 1) ecuaciones nodales con LCK.',
            'Cuando una fuente de voltaje conecta dos nodos que no son tierra, se analiza como un supernodo añadiendo su ecuación de condición.',
          ],
          correctAnswerDisplay:
            'Opción A: Se plantean (n − 1) ecuaciones con LCK y la fuente forma un supernodo',
        },
        {
          id: 'u3-l6-e4',
          levelId: 6,
          order: 4,
          kind: 'numeric',
          prompt:
            'En el circuito nodal con dos fuentes, el nodo VA se conecta a V1 = 10 V mediante R1 = 14 Ω, a V2 = 3 V mediante R2 = 10 Ω, y a tierra (0 V) mediante R3 = 8 Ω. Calcula VA (redondeado a 2 decimales).',
          diagram: {
            type: 'nodal-two-sources',
            nodeLabel: 'VA = ?',
            v1: '10 V',
            r1: '14 Ω',
            v2: '3 V',
            r2: '10 Ω',
            r3: '8 Ω',
          },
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
