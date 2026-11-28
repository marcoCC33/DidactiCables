import { Unit } from '../../types/circuit';

export const UNIT_3: Unit = {
  id: 3,
  title: 'Análisis de Circuitos',
  description:
    'Domina las Leyes de Kirchhoff y da el salto a los métodos sistemáticos de análisis nodal y de mallas para circuitos con múltiples fuentes.',
  accentColor: 'purple',
  levels: [
    {
      id: 5,
      unitId: 3,
      title: 'Leyes de Kirchhoff',
      subtitle: 'Conservación de carga en nodos (LCK) y energía en mallas (LVK)',
      estimatedMinutes: 7,
      theory: {
        intro:
          'Cuando un circuito tiene varias fuentes o topologías que no pueden reducirse solo con serie y paralelo, las dos Leyes de Kirchhoff nos dan las ecuaciones exactas para resolverlo.',
        concepts: [
          {
            title: 'Ley de Corrientes de Kirchhoff (LCK)',
            description:
              'En cualquier nodo (punto de unión de conductores), la suma de las corrientes que entran es igual a la suma de las corrientes que salen. Refleja la conservación de la carga eléctrica.',
          },
          {
            title: 'Ley de Voltajes de Kirchhoff (LVK)',
            description:
              'Al recorrer cualquier trayectoria cerrada (malla), la suma algebraica de todas las elevaciones y caídas de voltaje es exactamente cero. Refleja la conservación de la energía.',
          },
          {
            title: 'Signos al recorrer una malla',
            description:
              'Si avanzas de (−) a (+) en una fuente, el voltaje se suma (+Vs). Si avanzas en el sentido de la corriente sobre una resistencia, se produce una caída (−I·R).',
          },
        ],
        formulas: [
          {
            expression: '∑ I_entran = ∑ I_salen',
            label: 'Ley de Corrientes (LCK)',
            note: 'Equivalente: ∑ I_nodo = 0',
          },
          {
            expression: '∑ V_malla = 0',
            label: 'Ley de Voltajes (LVK)',
            note: 'Suma de fuentes = Suma de caídas',
          },
        ],
        workedExample: {
          statement:
            'A un nodo entran I1 = 5 A e I2 = 3 A, y salen I3 = 2 A e I4. Determina la corriente I4 usando LCK.',
          diagram: {
            type: 'kcl-node',
            nodeLabel: 'Nodo A',
            in1: 'I1 = 5 A',
            in2: 'I2 = 3 A',
            out1: 'I3 = 2 A',
            out2: 'I4 = ?',
          },
          steps: [
            'Sumamos las corrientes que entran al nodo: I_entran = 5 A + 3 A = 8 A.',
            'Igualamos con las corrientes que salen: 8 A = 2 A + I4.',
            'Despejamos: I4 = 8 A − 2 A = 6 A.',
          ],
          result: 'I4 = 6 A',
        },
      },
      exercises: [
        {
          id: 'u3-l5-e1',
          levelId: 5,
          order: 1,
          kind: 'numeric',
          prompt:
            'Al nodo A entran I1 = 7 A e I2 = 4 A. Del mismo nodo salen I3 = 6 A y una corriente desconocida I4. Calcula el valor de I4 aplicando LCK.',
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
          hint: 'Suma todas las corrientes cuyas flechas apuntan hacia el nodo e iguálalas a la suma de las flechas que salen de él.',
          solutionSteps: [
            'Por LCK en el Nodo A: I1 + I2 = I3 + I4.',
            'Sustituimos: 7 A + 4 A = 6 A + I4  ⇒  11 A = 6 A + I4.',
            'Despejamos I4 = 11 − 6 = 5 A.',
          ],
          correctAnswerDisplay: '5 A',
        },
        {
          id: 'u3-l5-e2',
          levelId: 5,
          order: 2,
          kind: 'numeric',
          prompt:
            'En una malla cerrada con una fuente de Vs = 24 V y tres resistencias en serie, las dos primeras caídas de tensión son V1 = 8 V y V2 = 9 V. ¿Cuál es la caída V3?',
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
          hint: 'La suma de las tres caídas de voltaje en las resistencias debe igualar exactamente el voltaje total de la fuente (24 V).',
          solutionSteps: [
            'Aplicamos LVK recorriendo la malla en sentido horario: +Vs − V1 − V2 − V3 = 0.',
            'Sustituimos: 24 − 8 − 9 − V3 = 0  ⇒  7 − V3 = 0.',
            'Obtenemos: V3 = 7 V.',
          ],
          correctAnswerDisplay: '7 V',
        },
        {
          id: 'u3-l5-e3',
          levelId: 5,
          order: 3,
          kind: 'multiple-choice',
          prompt:
            '¿En qué leyes físicas de conservación se fundamentan la Ley de Corrientes (LCK) y la Ley de Voltajes (LVK) de Kirchhoff, respectivamente?',
          diagram: {
            type: 'kvl-loop',
            vs: 'Vs',
            v1: 'V1',
            v2: 'V2',
            v3: 'V3',
          },
          options: [
            {
              id: 'A',
              text: 'LCK en la conservación de la carga eléctrica y LVK en la conservación de la energía',
            },
            {
              id: 'B',
              text: 'LCK en la conservación de la energía y LVK en la conservación de la carga',
            },
            {
              id: 'C',
              text: 'Ambas dependen únicamente del calor disipado por efecto Joule',
            },
            {
              id: 'D',
              text: 'LCK en la conservación de la masa y LVK en la fuerza magnética',
            },
          ],
          correctOptionId: 'A',
          hint: 'Relaciona cada magnitud con su definición física: la corriente es flujo de carga (C/s) y el voltaje es energía por carga (J/C).',
          solutionSteps: [
            'En un nodo no se acumula ni desaparece carga eléctrica, por eso la LCK expresa conservación de la carga.',
            'Al dar una vuelta completa en una malla, el cambio neto de energía por carga debe ser cero, por eso la LVK expresa conservación de la energía.',
          ],
          correctAnswerDisplay:
            'Opción A: LCK en la conservación de la carga eléctrica y LVK en la conservación de la energía',
        },
        {
          id: 'u3-l5-e4',
          levelId: 5,
          order: 4,
          kind: 'numeric',
          prompt:
            'Una malla única tiene dos fuentes opuestas: Vs1 = 20 V (empuja en sentido horario) y Vs2 = 8 V (se opone), junto con R1 = 2 Ω y R2 = 4 Ω. Calcula la corriente horaria I.',
          diagram: {
            type: 'kvl-two-sources',
            vs1: '20 V',
            vs2: '8 V',
            r1: '2 Ω',
            r2: '4 Ω',
            currentLabel: 'I = ?',
          },
          exactValue: 2,
          unit: 'A',
          placeholder: 'Ej. 2',
          hint: 'Recorre la malla en sentido horario: Vs1 suma (+20 V), Vs2 entra por el polo (+) así que resta (−8 V), y las resistencias producen caídas −2I y −4I.',
          solutionSteps: [
            'Planteamos LVK en sentido horario: +20 − 2·I − 4·I − 8 = 0.',
            'Agrupamos voltajes y términos con I: (20 − 8) = (2 + 4)·I  ⇒  12 = 6·I.',
            'Despejamos la corriente: I = 12 / 6 = 2 A.',
          ],
          correctAnswerDisplay: '2 A',
        },
      ],
    },
    {
      id: 6,
      unitId: 3,
      title: 'Introducción a nodos y mallas',
      subtitle: 'Métodos sistemáticos con ecuaciones lineales para redes complejas',
      estimatedMinutes: 8,
      theory: {
        intro:
          'El análisis nodal y el análisis de mallas organizan las Leyes de Kirchhoff en un procedimiento sistemático para resolver cualquier circuito planar con múltiples ramas y fuentes.',
        concepts: [
          {
            title: 'Análisis Nodal (basado en LCK)',
            description:
              'Se elige un nodo de referencia llamado tierra (GND = 0 V). En cada nodo restante con voltaje desconocido (VA) se aplica LCK expresando cada corriente de rama mediante la Ley de Ohm: I = (VA − Vext) / R.',
          },
          {
            title: 'Análisis de Mallas (basado en LVK)',
            description:
              'Se asigna una corriente ficticia horaria (I1, I2) a cada lazo elemental. En las resistencias compartidas entre dos mallas, la corriente neta es la diferencia (I1 − I2).',
          },
        ],
        formulas: [
          {
            expression: '(VA − Vs)/R1 + VA/R2 = Is',
            label: 'Ecuación nodal típica',
            note: 'Suma de corrientes que salen = fuentes que entran',
          },
          {
            expression: 'V1 − R1·I1 − R3·(I1 − I2) = 0',
            label: 'Ecuación de malla con rama compartida R3',
            note: 'Aplica LVK en cada malla independiente',
          },
        ],
        workedExample: {
          statement:
            'En un circuito con un nodo esencial VA y referencia GND (0 V), entra una fuente de corriente Is = 6 A al nodo VA, que se conecta a tierra mediante R1 = 6 Ω y R2 = 3 Ω. Halla el voltaje nodal VA.',
          diagram: {
            type: 'nodal-single',
            nodeLabel: 'VA = ?',
            r1: '6 Ω',
            r2: '3 Ω',
            isLabel: '6 A',
          },
          steps: [
            'Aplicamos LCK en el nodo VA (corrientes que salen = corrientes que entran): VA/6 + VA/3 = 6.',
            'Multiplicamos toda la ecuación por 6 para quitar denominadores: VA + 2·VA = 36.',
            'Sumamos y despejamos: 3·VA = 36  ⇒  VA = 12 V.',
          ],
          result: 'VA = 12 V',
        },
      },
      exercises: [
        {
          id: 'u3-l6-e1',
          levelId: 6,
          order: 1,
          kind: 'numeric',
          prompt:
            'Aplica análisis nodal en VA (con tierra abajo). Una fuente de 12 V se conecta a VA mediante R1 = 4 Ω, R2 = 4 Ω conecta VA a tierra, y una fuente de corriente de 1 A entra directamente a VA. Calcula VA.',
          diagram: {
            type: 'nodal-single',
            nodeLabel: 'VA = ?',
            vs: '12 V',
            r1: '4 Ω',
            r2: '4 Ω',
            isLabel: '1 A',
          },
          exactValue: 8,
          unit: 'V',
          placeholder: 'Ej. 8',
          hint: 'Plantea corrientes que salen igual a corrientes que entran: (VA − 12)/4 + VA/4 = 1. Multiplica ambos lados por 4 para simplificar.',
          solutionSteps: [
            'Planteamos LCK en el nodo VA: (VA − 12) / 4 + VA / 4 = 1.',
            'Multiplicamos toda la ecuación por 4: (VA − 12) + VA = 4.',
            'Agrupamos términos: 2·VA − 12 = 4  ⇒  2·VA = 16  ⇒  VA = 8 V.',
          ],
          correctAnswerDisplay: '8 V',
        },
        {
          id: 'u3-l6-e2',
          levelId: 6,
          order: 2,
          kind: 'numeric',
          prompt:
            'En el circuito de dos mallas, V1 = 15 V alimenta la Malla 1 con R1 = 2 Ω y la resistencia compartida R3 = 2 Ω. La Malla 2 cierra con R2 = 2 Ω sin fuentes adicionales. Calcula la corriente de malla I1.',
          diagram: {
            type: 'mesh-two',
            v1: '15 V',
            r1: '2 Ω',
            r3: '2 Ω',
            r2: '2 Ω',
            i1Label: 'I1 = ?',
            i2Label: 'I2',
          },
          exactValue: 5,
          unit: 'A',
          placeholder: 'Ej. 5',
          hint: 'Escribe LVK en Malla 1: 15 − 2·I1 − 2·(I1 − I2) = 0, y en Malla 2: −2·(I2 − I1) − 2·I2 = 0 (de aquí obtienes I2 = I1 / 2).',
          solutionSteps: [
            'Ecuación de Malla 2: −2·(I2 − I1) − 2·I2 = 0  ⇒  2·I1 = 4·I2  ⇒  I2 = 0.5·I1.',
            'Ecuación de Malla 1: 15 − 2·I1 − 2·(I1 − I2) = 0  ⇒  4·I1 − 2·I2 = 15.',
            'Sustituimos I2 = 0.5·I1 en Malla 1: 4·I1 − 2·(0.5·I1) = 15  ⇒  3·I1 = 15  ⇒  I1 = 5 A.',
          ],
          correctAnswerDisplay: '5 A',
        },
        {
          id: 'u3-l6-e3',
          levelId: 6,
          order: 3,
          kind: 'multiple-choice',
          prompt:
            'En el método de análisis nodal, ¿qué función cumple el nodo de referencia (tierra, GND) y qué ley se escribe en cada nodo restante?',
          diagram: {
            type: 'nodal-single',
            nodeLabel: 'VA',
            vs: '12 V',
            r1: '4 Ω',
            r2: '4 Ω',
            showGndHighlight: true,
          },
          options: [
            {
              id: 'A',
              text: 'Fija un potencial de 0 V de referencia y se aplica LCK (suma de corrientes) en cada nodo restante',
            },
            {
              id: 'B',
              text: 'Elimina las fuentes de voltaje y se aplica LVK únicamente sobre ese nodo',
            },
            {
              id: 'C',
              text: 'Representa el punto de mayor voltaje del circuito y anula las resistencias',
            },
            {
              id: 'D',
              text: 'Solo puede utilizarse en circuitos en serie de una sola malla',
            },
          ],
          correctOptionId: 'A',
          hint: 'Todo voltaje es una diferencia de potencial respecto a un cero común; a partir de ahí se balancean las corrientes en los demás nodos.',
          solutionSteps: [
            'El nodo de referencia (GND) define el potencial 0 V respecto al cual se miden todos los demás voltajes nodales.',
            'En cada nodo esencial no referido se escribe una ecuación de Ley de Corrientes de Kirchhoff (LCK).',
          ],
          correctAnswerDisplay:
            'Opción A: Fija un potencial de 0 V de referencia y se aplica LCK en cada nodo restante',
        },
        {
          id: 'u3-l6-e4',
          levelId: 6,
          order: 4,
          kind: 'numeric',
          prompt:
            'Un nodo esencial VA se conecta a V1 = 12 V mediante R1 = 3 Ω, a V2 = 18 V mediante R2 = 6 Ω, y a tierra (GND) mediante R3 = 6 Ω. Calcula el voltaje nodal VA.',
          diagram: {
            type: 'nodal-two-sources',
            nodeLabel: 'VA = ?',
            v1: '12 V',
            r1: '3 Ω',
            v2: '18 V',
            r2: '6 Ω',
            r3: '6 Ω',
          },
          exactValue: 10.5,
          unit: 'V',
          placeholder: 'Ej. 10.5',
          hint: 'Plantea la suma de las tres corrientes saliendo de VA igual a cero: (VA − 12)/3 + (VA − 18)/6 + VA/6 = 0, y multiplica todo por 6.',
          solutionSteps: [
            'Ecuación LCK en el nodo VA: (VA − 12)/3 + (VA − 18)/6 + VA/6 = 0.',
            'Multiplicamos por 6 para eliminar fracciones: 2·(VA − 12) + (VA − 18) + VA = 0.',
            'Expandimos y despejamos: 2·VA − 24 + VA − 18 + VA = 0  ⇒  4·VA = 42  ⇒  VA = 10.5 V.',
          ],
          correctAnswerDisplay: '10.5 V',
        },
      ],
    },
  ],
};
