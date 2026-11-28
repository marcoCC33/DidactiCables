import { Unit } from '../../types/circuit';

export const UNIT_1: Unit = {
  id: 1,
  title: 'Fundamentos',
  description:
    'Comprende las magnitudes esenciales de la electricidad en corriente directa y cómo se relacionan mediante la Ley de Ohm y la potencia.',
  accentColor: 'green',
  levels: [
    {
      id: 1,
      unitId: 1,
      title: 'Voltaje, corriente y resistencia',
      subtitle: 'Las tres magnitudes base de todo circuito en corriente directa',
      estimatedMinutes: 5,
      theory: {
        intro:
          'Un circuito en corriente directa (CD) mantiene una polaridad fija: la energía eléctrica impulsa cargas en un único sentido constante alrededor de un camino cerrado.',
        concepts: [
          {
            title: 'Voltaje (V) — Voltios',
            description:
              'Es la diferencia de potencial o energía por unidad de carga que impulsa a los electrones entre dos puntos. En CD la fuente marca un polo positivo (+) y uno negativo (−).',
          },
          {
            title: 'Corriente (I) — Amperios',
            description:
              'Mide cuánta carga eléctrica (en culombios, C) atraviesa un conductor por cada segundo. Por convención, se dibuja saliendo del polo (+) hacia el polo (−) por el circuito externo.',
          },
          {
            title: 'Resistencia (R) — Ohmios (Ω)',
            description:
              'Representa la oposición natural de un material o componente al flujo de corriente. En simbología ANSI/IEEE se dibuja como una línea en zigzag.',
          },
        ],
        formulas: [
          {
            expression: 'I = Q / t',
            label: 'Intensidad de corriente',
            note: 'Carga Q (C) dividida entre tiempo t (s)',
          },
          {
            expression: 'V = W / Q',
            label: 'Diferencia de potencial',
            note: 'Trabajo o energía W (J) por cada carga Q (C)',
          },
        ],
        workedExample: {
          statement:
            'Una batería impulsa Q = 18 C de carga eléctrica a través de un conductor durante t = 6 s. ¿Cuál es la corriente I que circula por el circuito?',
          diagram: {
            type: 'simple-loop',
            voltageLabel: 'V = 9 V',
            resistorLabel: 'R',
            currentLabel: 'I = ?',
            topNote: 'Q = 18 C en t = 6 s',
            highlightPart: 'current',
          },
          steps: [
            'Identificamos los datos: carga Q = 18 C y tiempo t = 6 s.',
            'Aplicamos la definición de corriente eléctrica: I = Q / t.',
            'Sustituimos valores: I = 18 C / 6 s = 3 A.',
          ],
          result: 'I = 3 A',
        },
      },
      exercises: [
        {
          id: 'u1-l1-e1',
          levelId: 1,
          order: 1,
          kind: 'multiple-choice',
          prompt:
            '¿Qué magnitud eléctrica describe la oposición que presenta un componente al paso de la corriente y cuál es su unidad en el Sistema Internacional?',
          diagram: {
            type: 'simple-loop',
            voltageLabel: '9 V',
            resistorLabel: 'R = ?',
            currentLabel: 'I',
            highlightPart: 'resistor',
          },
          options: [
            { id: 'A', text: 'Resistencia eléctrica, medida en ohmios (Ω)' },
            { id: 'B', text: 'Corriente eléctrica, medida en amperios (A)' },
            { id: 'C', text: 'Voltaje o tensión, medido en voltios (V)' },
            { id: 'D', text: 'Potencia eléctrica, medida en vatios (W)' },
          ],
          correctOptionId: 'A',
          hint: 'Piensa en el componente dibujado en zigzag: limita cuánta corriente puede circular y su símbolo de unidad es la letra griega omega (Ω).',
          solutionSteps: [
            'El voltaje (V) es el impulso energético y la corriente (I) es el flujo de cargas.',
            'La magnitud que se opone al paso de la corriente es la resistencia eléctrica (R).',
            'Su unidad oficial en el SI es el ohmio (Ω).',
          ],
          correctAnswerDisplay: 'Opción A: Resistencia eléctrica, medida en ohmios (Ω)',
        },
        {
          id: 'u1-l1-e2',
          levelId: 1,
          order: 2,
          kind: 'numeric',
          prompt:
            'Por el conductor conectado a la batería pasan Q = 24 C de carga eléctrica en un intervalo de t = 8 s. Calcula la corriente eléctrica I.',
          diagram: {
            type: 'simple-loop',
            voltageLabel: '12 V',
            resistorLabel: 'R',
            currentLabel: 'I = ?',
            topNote: 'Q = 24 C en t = 8 s',
            highlightPart: 'current',
          },
          exactValue: 3,
          unit: 'A',
          placeholder: 'Ej. 3',
          hint: 'Recuerda que 1 amperio equivale a 1 culombio por segundo: usa la relación I = Q / t.',
          solutionSteps: [
            'Datos del problema: Q = 24 C y t = 8 s.',
            'Aplicamos la fórmula de intensidad de corriente: I = Q / t.',
            'Calculamos: I = 24 / 8 = 3 A.',
          ],
          correctAnswerDisplay: '3 A',
        },
        {
          id: 'u1-l1-e3',
          levelId: 1,
          order: 3,
          kind: 'multiple-choice',
          prompt:
            'Observando el circuito de corriente directa (CD) del diagrama, ¿cómo se describe el sentido convencional de la corriente?',
          diagram: {
            type: 'simple-loop',
            voltageLabel: '12 V',
            resistorLabel: 'R = 6 Ω',
            currentLabel: 'I',
            highlightPart: 'source',
          },
          options: [
            {
              id: 'A',
              text: 'Fluye en un solo sentido constante, del terminal positivo (+) al negativo (−) por el circuito externo',
            },
            {
              id: 'B',
              text: 'Cambia de dirección 60 veces por segundo entre ambos polos',
            },
            {
              id: 'C',
              text: 'Solo puede existir cuando el circuito está abierto con resistencia infinita',
            },
            {
              id: 'D',
              text: 'Mantiene siempre un voltaje de 0 V entre los bornes de la batería',
            },
          ],
          correctOptionId: 'A',
          hint: 'A diferencia de la corriente alterna (CA), en corriente directa (CD) la polaridad de la fuente no se invierte y la flecha convencional parte del signo (+).',
          solutionSteps: [
            'En corriente directa (CD), el voltaje de la fuente conserva polaridad constante (+ y −).',
            'Por convención histórica de circuitos, la corriente I sale del terminal positivo (+) y regresa al terminal negativo (−) recorriendo la carga.',
          ],
          correctAnswerDisplay:
            'Opción A: Fluye en un solo sentido constante, del terminal (+) al (−) por el circuito externo',
        },
        {
          id: 'u1-l1-e4',
          levelId: 1,
          order: 4,
          kind: 'numeric',
          prompt:
            'La fuente de corriente directa realiza un trabajo eléctrico de W = 45 J para impulsar una carga de Q = 5 C entre sus terminales. ¿Cuál es el voltaje V de la fuente?',
          diagram: {
            type: 'simple-loop',
            voltageLabel: 'V = ?',
            resistorLabel: 'R',
            currentLabel: 'I',
            topNote: 'W = 45 J · Q = 5 C',
            highlightPart: 'source',
          },
          exactValue: 9,
          unit: 'V',
          placeholder: 'Ej. 9',
          hint: 'El voltaje es la energía (en julios) entregada por cada culombio de carga: V = W / Q.',
          solutionSteps: [
            'Datos: energía W = 45 J y carga Q = 5 C.',
            'Aplicamos la definición de voltaje: V = W / Q.',
            'Dividimos: V = 45 J / 5 C = 9 V.',
          ],
          correctAnswerDisplay: '9 V',
        },
      ],
    },
    {
      id: 2,
      unitId: 1,
      title: 'Ley de Ohm y potencia',
      subtitle: 'Relación lineal V = I·R y cálculo de potencia eléctrica disipada',
      estimatedMinutes: 6,
      theory: {
        intro:
          'La Ley de Ohm es la ecuación central de los circuitos resistivos: establece que la corriente que atraviesa una resistencia es directamente proporcional al voltaje aplicado e inversamente proporcional a su resistencia.',
        concepts: [
          {
            title: 'Triángulo de la Ley de Ohm',
            description:
              'Conociendo dos de las tres variables (V, I, R) siempre puedes despejar la tercera: V = I · R, I = V / R y R = V / I.',
          },
          {
            title: 'Potencia eléctrica (P) — Vatios (W)',
            description:
              'Indica la rapidez con que un elemento absorbe o entrega energía (1 W = 1 J/s). En resistencias, esta potencia se disipa en forma de calor.',
          },
          {
            title: 'Tres formas equivalentes de potencia',
            description:
              'Al combinar P = V · I con la Ley de Ohm se obtienen P = I² · R y P = V² / R, muy útiles cuando falta uno de los datos.',
          },
        ],
        formulas: [
          {
            expression: 'V = I · R',
            label: 'Ley de Ohm',
            note: 'Despejes: I = V / R  |  R = V / I',
          },
          {
            expression: 'P = V · I',
            label: 'Potencia eléctrica',
            note: 'Equivalentes: P = I² · R  |  P = V² / R',
          },
        ],
        workedExample: {
          statement:
            'Un circuito simple conecta una fuente de V = 12 V a una resistencia de R = 4 Ω. Determina la corriente I y la potencia P disipada por la resistencia.',
          diagram: {
            type: 'simple-loop',
            voltageLabel: '12 V',
            resistorLabel: '4 Ω',
            currentLabel: 'I = ?',
            highlightPart: 'resistor',
          },
          steps: [
            'Calculamos la corriente con la Ley de Ohm: I = V / R = 12 V / 4 Ω = 3 A.',
            'Calculamos la potencia disipada: P = V · I = 12 V · 3 A = 36 W.',
            'Verificación alterna: P = V² / R = 144 / 4 = 36 W.',
          ],
          result: 'I = 3 A  ·  P = 36 W',
        },
      },
      exercises: [
        {
          id: 'u1-l2-e1',
          levelId: 2,
          order: 1,
          kind: 'numeric',
          prompt:
            'En el circuito de una sola malla, una fuente de V = 24 V alimenta una resistencia de R = 8 Ω. ¿Qué corriente I circula por el circuito?',
          diagram: {
            type: 'simple-loop',
            voltageLabel: '24 V',
            resistorLabel: '8 Ω',
            currentLabel: 'I = ?',
            highlightPart: 'current',
          },
          exactValue: 3,
          unit: 'A',
          placeholder: 'Ej. 3',
          hint: 'Aplica la Ley de Ohm despejando la corriente: divide el voltaje de la fuente entre la resistencia.',
          solutionSteps: [
            'Datos: V = 24 V y R = 8 Ω.',
            'Usamos la Ley de Ohm: I = V / R.',
            'Sustituimos: I = 24 V / 8 Ω = 3 A.',
          ],
          correctAnswerDisplay: '3 A',
        },
        {
          id: 'u1-l2-e2',
          levelId: 2,
          order: 2,
          kind: 'numeric',
          prompt:
            'Por una resistencia de R = 15 Ω circula una corriente constante de I = 0.6 A. ¿Cuál es la caída de voltaje V en sus terminales?',
          diagram: {
            type: 'simple-loop',
            voltageLabel: 'V = ?',
            resistorLabel: '15 Ω',
            currentLabel: 'I = 0.6 A',
            highlightPart: 'source',
          },
          exactValue: 9,
          unit: 'V',
          placeholder: 'Ej. 9',
          hint: 'Para hallar el voltaje a partir de la corriente y la resistencia, multiplica ambos valores: V = I · R.',
          solutionSteps: [
            'Datos: I = 0.6 A y R = 15 Ω.',
            'Aplicamos la Ley de Ohm: V = I · R.',
            'Multiplicamos: V = 0.6 A · 15 Ω = 9 V.',
          ],
          correctAnswerDisplay: '9 V',
        },
        {
          id: 'u1-l2-e3',
          levelId: 2,
          order: 3,
          kind: 'numeric',
          prompt:
            'Una resistencia calefactora de R = 20 Ω se conecta a una fuente de V = 10 V. ¿Cuánta potencia eléctrica P disipa?',
          diagram: {
            type: 'simple-loop',
            voltageLabel: '10 V',
            resistorLabel: '20 Ω',
            currentLabel: 'I',
            topNote: 'Calcular P en R',
            highlightPart: 'resistor',
          },
          exactValue: 5,
          unit: 'W',
          placeholder: 'Ej. 5',
          hint: 'Puedes calcular directamente P = V² / R, o primero hallar la corriente I = V / R y luego P = V · I.',
          solutionSteps: [
            'Datos: V = 10 V y R = 20 Ω.',
            'Usamos la fórmula de potencia en función de V y R: P = V² / R.',
            'Sustituimos: P = (10 V)² / 20 Ω = 100 / 20 = 5 W.',
          ],
          correctAnswerDisplay: '5 W',
        },
        {
          id: 'u1-l2-e4',
          levelId: 2,
          order: 4,
          kind: 'multiple-choice',
          prompt:
            'Si mantienes constante el voltaje V de la fuente y duplicas el valor de la resistencia (de R a 2R), ¿qué ocurre con la corriente I y la potencia P?',
          diagram: {
            type: 'simple-loop',
            voltageLabel: 'V = cte',
            resistorLabel: 'R → 2R',
            currentLabel: 'I = ?',
            highlightPart: 'resistor',
          },
          options: [
            { id: 'A', text: 'Tanto la corriente como la potencia se reducen a la mitad' },
            { id: 'B', text: 'La corriente se duplica y la potencia se cuadruplica' },
            { id: 'C', text: 'La corriente se reduce a la mitad, pero la potencia permanece igual' },
            { id: 'D', text: 'Ambas magnitudes se duplican al aumentar la resistencia' },
          ],
          correctOptionId: 'A',
          hint: 'Observa dónde aparece R en I = V / R y en P = V² / R: en ambas fórmulas está dividiendo en el denominador.',
          solutionSteps: [
            'Con V constante, la nueva corriente es I₂ = V / (2R) = (1/2) · (V / R) = I / 2.',
            'La nueva potencia es P₂ = V² / (2R) = (1/2) · (V² / R) = P / 2.',
            'Por tanto, tanto la corriente como la potencia caen exactamente a la mitad.',
          ],
          correctAnswerDisplay:
            'Opción A: Tanto la corriente como la potencia se reducen a la mitad',
        },
      ],
    },
  ],
};
