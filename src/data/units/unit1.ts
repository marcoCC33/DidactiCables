import { Unit } from '../../types/circuit';

export const UNIT_1: Unit = {
  id: 1,
  title: 'Fundamentos',
  description:
    'Comprende el voltaje, la corriente y la resistencia, la conversión de unidades y todas las formas de la Ley de Ohm y la potencia.',
  accentColor: 'green',
  levels: [
    {
      id: 1,
      unitId: 1,
      title: 'Voltaje, corriente y resistencia',
      subtitle: 'Magnitudes fundamentales, conversión de unidades y Ley de Ohm básica',
      estimatedMinutes: 5,
      theory: {
        intro:
          'En todo circuito de corriente directa interactúan tres magnitudes fundamentales: el voltaje (V), la corriente (I) y la resistencia (R). Entender cómo se relacionan te permitirá analizar cualquier circuito.',
        concepts: [
          {
            title: 'Voltaje (V), Corriente (I) y Resistencia (R)',
            bullets: [
              {
                label: 'Voltaje [V]',
                text: 'Impulsa el flujo eléctrico.',
              },
              {
                label: 'Corriente [A]',
                text: 'Mide ese flujo por el conductor.',
              },
              {
                label: 'Resistencia [Ω]',
                text: 'Representa la oposición que presenta el elemento al paso de la corriente.',
              },
            ],
          },
          {
            title: '¿Cómo se relacionan V, I y R?',
            bullets: [
              {
                label: 'Más voltaje (V)',
                text: 'Mayor empuje → circula más corriente (I).',
              },
              {
                label: 'Más resistencia (R)',
                text: 'Mayor oposición → circula menos corriente (I).',
              },
              {
                label: 'Circuito cerrado',
                text: 'Para que exista corriente, la fuente y los componentes deben formar un camino cerrado continuo.',
              },
            ],
          },
          {
            title: 'Conversión rápida a unidades base (V, A, Ω, W)',
            description: 'Antes de usar cualquier fórmula, convierte tus datos así:',
            table: {
              headers: ['Prefijo', 'Para pasar a unidad base', 'Ejemplo'],
              rows: [
                ['k (kilo)', 'Multiplica por 1,000', '2 kΩ = 2,000 Ω'],
                ['m (mili)', 'Divide entre 1,000', '500 mA = 0.5 A'],
                ['µ (micro)', 'Divide entre 1,000,000', '500 µA = 0.0005 A'],
              ],
            },
          },
        ],
        formulas: [
          {
            expression: 'V = I · R   [V]',
            texList: ['V = I \\cdot R'],
            label: 'Ley de Ohm (Voltaje)',
            note: 'Voltaje en voltios = Corriente en amperios × Resistencia en ohmios',
          },
          {
            expression: 'I = V / R   [A]  |  R = V / I   [Ω]',
            texList: ['I = \\dfrac{V}{R}', 'R = \\dfrac{V}{I}'],
            label: 'Despejes básicos de Ley de Ohm',
            note: 'Convierte primero mA a A y kΩ a Ω antes de operar',
          },
        ],
        workedExample: {
          statement:
            'Una fuente de VT = 12 V se conecta a una resistencia R = 4 Ω. Calcula la corriente eléctrica I que circula por el circuito.',
          diagram: { id: 'circuit-u1-n1-example' },
          steps: [
            'Identificamos los datos en unidades base: VT = 12 V y R = 4 Ω.',
            'Aplicamos la Ley de Ohm despejada para corriente: I = VT / R.',
            'Sustituimos valores: I = 12 V / 4 Ω = 3 A.',
          ],
          result: 'I = 3 A',
          resultTex: 'I = 3\\,\\text{A}',
        },
      },
      exercises: [
        {
          id: 'u1-l1-e1',
          levelId: 1,
          order: 1,
          kind: 'multiple-choice',
          prompt:
            'En un circuito simple de corriente directa con una batería de 12 V y un resistor, si duplicamos el valor de la resistencia manteniendo el mismo voltaje, ¿qué ocurre con la corriente (I)?',
          diagram: { id: 'circuit-u1-n1-e1' },
          options: [
            { id: 'A', text: 'Se reduce a la mitad' },
            { id: 'B', text: 'Se duplica' },
            { id: 'C', text: 'Permanece igual' },
            { id: 'D', text: 'Baja a cero' },
          ],
          correctOptionId: 'A',
          hint: 'Recuerda que la resistencia se opone al paso de la corriente: a mayor oposición, menor flujo.',
          solutionSteps: [
            'Aplicamos la Ley de Ohm despejada para corriente: I = V / R.',
            'Si el voltaje V se mantiene en 12 V y la resistencia R aumenta al doble, el denominador se multiplica por 2.',
            'Por lo tanto, la corriente I se divide entre 2 (se reduce a la mitad).',
          ],
          correctAnswerDisplay: 'Opción A: Se reduce a la mitad',
        },
        {
          id: 'u1-l1-e2',
          levelId: 1,
          order: 2,
          kind: 'numeric',
          prompt:
            'Una fuente de corriente directa VT = 18 V alimenta una resistencia R = 6 Ω. Aplica la Ley de Ohm para calcular la corriente I que circula por el circuito.',
          diagram: { id: 'circuit-u1-n1-e2' },
          exactValue: 3,
          unit: 'A',
          placeholder: 'Ej. 3',
          hint: 'Aplica la Ley de Ohm despejada para corriente: I = VT / R.',
          solutionSteps: [
            'Datos en unidades base: VT = 18 V y R = 6 Ω.',
            'Aplicamos Ley de Ohm: I = VT / R.',
            'Dividimos: I = 18 V / 6 Ω = 3 A.',
          ],
          correctAnswerDisplay: '3 A',
        },
        {
          id: 'u1-l1-e3',
          levelId: 1,
          order: 3,
          kind: 'numeric',
          prompt:
            'Por una resistencia R = 8 Ω circula una corriente constante de I = 2.5 A. Calcula el voltaje VT que entrega la fuente.',
          diagram: { id: 'circuit-u1-n1-e3' },
          exactValue: 20,
          unit: 'V',
          placeholder: 'Ej. 20',
          hint: 'Aplica directamente la Ley de Ohm: VT = I · R.',
          solutionSteps: [
            'Datos: I = 2.5 A y R = 8 Ω.',
            'Aplicamos Ley de Ohm: VT = I · R.',
            'Multiplicamos: VT = (2.5 A)(8 Ω) = 20 V.',
          ],
          correctAnswerDisplay: '20 V',
        },
        {
          id: 'u1-l1-e4',
          levelId: 1,
          order: 4,
          kind: 'numeric',
          prompt:
            'Una fuente VT = 9 V hace circular una corriente I = 300 mA por una resistencia R. Convierte la corriente a amperios y calcula el valor de R.',
          diagram: { id: 'circuit-u1-n1-e4' },
          exactValue: 30,
          unit: 'Ω',
          placeholder: 'Ej. 30',
          hint: 'Primero convierte 300 mA a amperios dividiendo entre 1,000 (0.3 A) y luego aplica R = VT / I.',
          solutionSteps: [
            'Convertimos la corriente a amperios: I = 300 mA ÷ 1,000 = 0.3 A.',
            'Aplicamos Ley de Ohm despejada para resistencia: R = VT / I.',
            'Dividimos: R = 9 V / 0.3 A = 30 Ω.',
          ],
          correctAnswerDisplay: '30 Ω',
        },
      ],
    },
    {
      id: 2,
      unitId: 1,
      title: 'Ley de Ohm y potencia',
      subtitle: 'Despejes completos de V, I, R y P con unidades [V], [A], [Ω] y [W]',
      estimatedMinutes: 6,
      theory: {
        intro:
          'Combinando la Ley de Ohm (V = I · R) con la ecuación de potencia (P = V · I) se obtienen 12 fórmulas directas para calcular cualquier magnitud a partir de las otras dos.',
        concepts: [],
        formulas: [
          {
            expression: 'V = I · R  |  V = P / I  |  V = √(P · R)',
            texList: ['V = I \\cdot R', 'V = \\dfrac{P}{I}', 'V = \\sqrt{P \\cdot R}'],
            label: 'Voltaje [V]',
            note: 'Despejes equivalentes de Ley de Ohm y potencia',
          },
          {
            expression: 'I = V / R  |  I = P / V  |  I = √(P / R)',
            texList: ['I = \\dfrac{V}{R}', 'I = \\dfrac{P}{V}', 'I = \\sqrt{\\dfrac{P}{R}}'],
            label: 'Corriente [A]',
            note: 'Convierte mA a A dividiendo entre 1,000',
          },
          {
            expression: 'R = V / I  |  R = V² / P  |  R = P / I²',
            texList: ['R = \\dfrac{V}{I}', 'R = \\dfrac{V^2}{P}', 'R = \\dfrac{P}{I^2}'],
            label: 'Resistencia [Ω]',
            note: 'Convierte kΩ a Ω multiplicando por 1,000',
          },
          {
            expression: 'P = V · I  |  P = I² · R  |  P = V² / R',
            texList: ['P = V \\cdot I', 'P = I^2 \\cdot R', 'P = \\dfrac{V^2}{R}'],
            label: 'Potencia [W]',
            note: 'Energía transformada por segundo en el elemento',
          },
        ],
        workedExample: {
          statement:
            'Una fuente de VT = 20 V hace circular una corriente de I = 35 mA por una resistencia R. Calcula el valor de R y la potencia P disipada.',
          diagram: { id: 'circuit-u1-n2-example' },
          steps: [
            'Convertimos la corriente a amperios: I = 35 mA = 35 × 10⁻³ A = 0.035 A.',
            'Calculamos la resistencia con Ley de Ohm: R = V / I = 20 V / 0.035 A = 571.43 Ω.',
            'Calculamos la potencia: P = V · I = (20 V)(0.035 A) = 0.7 W.',
          ],
          result: 'R = 571.43 Ω  ·  P = 0.7 W',
          resultTex: 'R = 571.43\\,\\Omega \\;\\cdot\\; P = 0.7\\,\\text{W}',
        },
      },
      exercises: [
        {
          id: 'u1-l2-e1',
          levelId: 2,
          order: 1,
          kind: 'numeric',
          prompt:
            'Una secadora de cabello con potencia P = 1,200 W se conecta a un voltaje VT = 127 V. Calcula la corriente I que circula por ella.',
          diagram: { id: 'circuit-u1-n2-e1' },
          exactValue: 9.45,
          unit: 'A',
          placeholder: 'Ej. 9.45',
          hint: 'De P = V · I despeja la corriente: I = P / V.',
          solutionSteps: [
            'Datos: P = 1,200 W y VT = 127 V.',
            'Usamos el despeje de corriente: I = P / V.',
            'Calculamos: I = 1,200 W / 127 V = 9.45 A.',
          ],
          correctAnswerDisplay: '9.45 A',
        },
        {
          id: 'u1-l2-e2',
          levelId: 2,
          order: 2,
          kind: 'numeric',
          prompt:
            'En la misma secadora de cabello (VT = 127 V y P = 1,200 W, con I = 9.45 A), calcula la resistencia interna R.',
          diagram: { id: 'circuit-u1-n2-e2' },
          exactValue: 13.44,
          unit: 'Ω',
          placeholder: 'Ej. 13.44',
          hint: 'Aplica R = V / I o directamente R = V² / P.',
          solutionSteps: [
            'Datos: VT = 127 V e I = 9.45 A (o P = 1,200 W).',
            'Aplicamos R = V / I = 127 V / 9.45 A = 13.44 Ω.',
            'Verificación: R = V² / P = 127² / 1,200 = 13.44 Ω.',
          ],
          correctAnswerDisplay: '13.44 Ω',
        },
        {
          id: 'u1-l2-e3',
          levelId: 2,
          order: 3,
          kind: 'numeric',
          prompt:
            'Por una resistencia conectada a VT = 20 V circula una corriente de I = 35 mA (0.035 A). ¿Qué potencia eléctrica P absorbe la resistencia?',
          diagram: { id: 'circuit-u1-n2-e3' },
          exactValue: 0.7,
          unit: 'W',
          placeholder: 'Ej. 0.7',
          hint: 'Primero pasa I = 35 mA a amperios (0.035 A) y luego aplica P = V · I.',
          solutionSteps: [
            'Convertimos la corriente: I = 35 mA ÷ 1,000 = 0.035 A.',
            'Aplicamos la fórmula de potencia: P = V · I.',
            'Multiplicamos: P = (20 V)(0.035 A) = 0.7 W.',
          ],
          correctAnswerDisplay: '0.7 W',
        },
        {
          id: 'u1-l2-e4',
          levelId: 2,
          order: 4,
          kind: 'multiple-choice',
          prompt:
            'Si en un circuito conoces únicamente la potencia P [W] y la resistencia R [Ω], ¿qué fórmula del formulario permite calcular directamente el voltaje V?',
          diagram: { id: 'circuit-u1-n2-e4' },
          options: [
            { id: 'A', text: 'V = √(P · R)' },
            { id: 'B', text: 'V = √(P / R)' },
            { id: 'C', text: 'V = P · R' },
            { id: 'D', text: 'V = P / R²' },
          ],
          correctOptionId: 'A',
          hint: 'Parte de P = V² / R y despeja V pasando R multiplicando y sacando raíz cuadrada.',
          solutionSteps: [
            'Partimos de la fórmula de potencia P = V² / R.',
            'Despejamos V² = P · R.',
            'Sacamos raíz cuadrada en ambos lados: V = √(P · R).',
          ],
          correctAnswerDisplay: 'Opción A: V = √(P · R)',
        },
      ],
    },
  ],
};
