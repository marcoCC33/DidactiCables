import { Unit } from '../../types/circuit';

export const UNIT_2: Unit = {
  id: 2,
  title: 'Asociaciones y Divisores',
  description:
    'Simplifica circuitos serie, paralelo y mixtos obteniendo RT, y calcula voltajes o corrientes de rama con las fórmulas de divisor.',
  accentColor: 'blue',
  levels: [
    {
      id: 3,
      unitId: 2,
      title: 'Serie y paralelo',
      subtitle: 'Cálculo de resistencia total RT en circuitos serie, paralelo y mixtos',
      estimatedMinutes: 6,
      theory: {
        intro:
          'Reducir asociaciones de resistencias a una resistencia total RT (o Req) permite hallar la corriente total IT y posteriormente el voltaje, corriente y potencia en cada elemento.',
        concepts: [
          {
            title: 'Resistencias en Serie',
            description:
              'RT = Req = R1 + R2 + ... + Rn (ó RT = ∑ Rn). Si todas las resistencias valen lo mismo: RT = n · Rn. En serie, la corriente es la misma en todos los elementos.',
          },
          {
            title: 'Resistencias en Paralelo',
            description:
              'RT = 1 / (1/R1 + 1/R2 + ... + 1/Rn). Solo si hay 2 en paralelo: RT = (R1 · R2) / (R1 + R2). Si todas son iguales: RT = Rn / n. En paralelo todos los voltajes son iguales y RT siempre es menor que la menor resistencia.',
          },
          {
            title: 'Circuitos Mixtos',
            description:
              'Reduce primero los bloques en paralelo (por ejemplo RA = R2 || R3) y luego súmalos con las resistencias en serie para obtener RT.',
          },
        ],
        formulas: [
          {
            expression: 'RT = Req = R1 + R2 + ... + Rn',
            texList: ['R_T = R_{eq} = R_1 + R_2 + \\dots + R_n', 'R_T = n \\cdot R_n'],
            label: 'Resistencias en serie',
            note: 'Si todas valen igual: usa la segunda fórmula · Misma corriente I en todo el lazo',
          },
          {
            expression: 'RT = (R1 · R2) / (R1 + R2)',
            texList: [
              'R_T = \\dfrac{R_1 \\cdot R_2}{R_1 + R_2}',
              'R_T = \\dfrac{1}{\\frac{1}{R_1} + \\frac{1}{R_2} + \\dots + \\frac{1}{R_n}}',
              'R_T = \\dfrac{R_n}{n}',
            ],
            label: 'Resistencias en paralelo',
            note: 'Arriba: 2 resistencias · Centro: caso general · Abajo: n resistencias iguales',
          },
        ],
        workedExample: {
          statement:
            'En un circuito serie con fuente VT = 15 V se conectan R1 = 5 Ω, R2 = 15 Ω y R3 = 10 Ω. Calcula RT, la corriente total IT y la potencia total PT.',
          diagram: {
            type: 'series-3',
            voltageLabel: 'VT = 15 V',
            r1: '5 Ω',
            r2: '15 Ω',
            r3: '10 Ω',
            currentLabel: 'IT = ?',
          },
          steps: [
            'Sumamos las resistencias en serie: RT = R1 + R2 + R3 = 5 + 15 + 10 = 30 Ω.',
            'Calculamos la corriente total: IT = VT / RT = 15 V / 30 Ω = 0.5 A (igual en R1, R2 y R3).',
            'Calculamos la potencia total que entrega la fuente: PT = VT · IT = (15 V)(0.5 A) = 7.5 W.',
          ],
          result: 'RT = 30 Ω  ·  IT = 0.5 A  ·  PT = 7.5 W',
          resultTex: 'R_T = 30\\,\\Omega \\;\\cdot\\; I_T = 0.5\\,\\text{A} \\;\\cdot\\; P_T = 7.5\\,\\text{W}',
        },
      },
      exercises: [
        {
          id: 'u2-l3-e1',
          levelId: 3,
          order: 1,
          kind: 'numeric',
          prompt:
            'En el circuito serie alimentado por VT = 15 V con R1 = 5 Ω, R2 = 15 Ω y R3 = 10 Ω, calcula el voltaje V2 que cae en R2.',
          diagram: {
            type: 'series-3',
            voltageLabel: 'VT = 15 V',
            r1: '5 Ω',
            r2: '15 Ω',
            r3: '10 Ω',
            currentLabel: 'IT',
          },
          exactValue: 7.5,
          unit: 'V',
          placeholder: 'Ej. 7.5',
          hint: 'Primero suma RT = R1 + R2 + R3, halla IT = VT / RT (es la misma en todos los elementos) y aplica V2 = IT · R2.',
          solutionSteps: [
            'Resistencia total en serie: RT = 5 + 15 + 10 = 30 Ω.',
            'Corriente total en la malla: IT = 15 V / 30 Ω = 0.5 A.',
            'Voltaje en R2: V2 = IT · R2 = (0.5 A)(15 Ω) = 7.5 V.',
          ],
          correctAnswerDisplay: '7.5 V',
        },
        {
          id: 'u2-l3-e2',
          levelId: 3,
          order: 2,
          kind: 'numeric',
          prompt:
            'Dos resistencias R1 = 100 Ω y R2 = 330 Ω están conectadas en paralelo. Calcula la resistencia total RT (redondeada a 2 decimales).',
          diagram: {
            type: 'parallel-2',
            voltageLabel: 'VT',
            r1: '100 Ω',
            r2: '330 Ω',
            currentLabel: 'IT',
          },
          exactValue: 76.74,
          unit: 'Ω',
          placeholder: 'Ej. 76.74',
          hint: 'Al ser 2 resistencias en paralelo, usa RT = (R1 · R2) / (R1 + R2). Recuerda que RT debe ser menor que 100 Ω.',
          solutionSteps: [
            'Aplicamos la fórmula para 2 resistencias en paralelo: RT = (R1 · R2) / (R1 + R2).',
            'Sustituimos: RT = (100 · 330) / (100 + 330) = 33,000 / 430.',
            'Dividimos: RT = 76.74 Ω (< 100 Ω).',
          ],
          correctAnswerDisplay: '76.74 Ω',
        },
        {
          id: 'u2-l3-e3',
          levelId: 3,
          order: 3,
          kind: 'multiple-choice',
          prompt:
            'Si conectas 4 resistencias idénticas de 20 Ω (R1 = R2 = R3 = R4 = 20 Ω) en paralelo, ¿qué valor tiene RT aplicando el caso especial RT = Rn / n?',
          diagram: {
            type: 'parallel-2',
            voltageLabel: 'VT = 40 V',
            r1: '20 Ω',
            r2: '20 Ω',
            currentLabel: 'IT (4 ramas)',
          },
          options: [
            {
              id: 'A',
              text: 'RT = 5 Ω, confirmando que es menor que cualquiera de las resistencias individuales',
            },
            { id: 'B', text: 'RT = 80 Ω, porque se multiplican 4 × 20 Ω' },
            { id: 'C', text: 'RT = 20 Ω, porque todas tienen el mismo valor' },
            { id: 'D', text: 'RT = 10 Ω, porque solo se divide entre 2' },
          ],
          correctOptionId: 'A',
          hint: 'En paralelo con n resistencias iguales de valor Rn, divide el valor de una resistencia entre la cantidad total n: RT = Rn / n.',
          solutionSteps: [
            'Todas las resistencias tienen el mismo valor Rn = 20 Ω y hay n = 4 ramas en paralelo.',
            'Aplicamos RT = Rn / n = 20 Ω / 4 = 5 Ω.',
            'Verificamos la regla de paralelo: 5 Ω < 20 Ω.',
          ],
          correctAnswerDisplay:
            'Opción A: RT = 5 Ω, menor que cualquiera de las resistencias individuales',
        },
        {
          id: 'u2-l3-e4',
          levelId: 3,
          order: 4,
          kind: 'numeric',
          prompt:
            'En el circuito mixto con fuente VS = 22 V, R1 = 5 Ω está en serie con el paralelo de R2 = 15 Ω y R3 = 10 Ω. Calcula la corriente total IT.',
          diagram: {
            type: 'series-parallel',
            voltageLabel: 'VS = 22 V',
            r1: '5 Ω',
            r2: '15 Ω',
            r3: '10 Ω',
            currentLabel: 'IT = ?',
          },
          exactValue: 2,
          unit: 'A',
          placeholder: 'Ej. 2',
          hint: 'Calcula primero el paralelo RA = (R2 · R3) / (R2 + R3), súmalo a R1 para obtener RT y finalmente aplica IT = VS / RT.',
          solutionSteps: [
            'Reducimos el paralelo de R2 y R3: RA = (15 · 10) / (15 + 10) = 150 / 25 = 6 Ω.',
            'Sumamos R1 en serie con RA: RT = R1 + RA = 5 Ω + 6 Ω = 11 Ω.',
            'Calculamos la corriente total: IT = VS / RT = 22 V / 11 Ω = 2 A.',
          ],
          correctAnswerDisplay: '2 A',
        },
      ],
    },
    {
      id: 4,
      unitId: 2,
      title: 'Divisores de voltaje y corriente',
      subtitle: 'Fórmulas directas Vx = (VT·Rx)/RT e I1 = (IT·R2)/(R1+R2)',
      estimatedMinutes: 6,
      theory: {
        intro:
          'Los divisores permiten calcular directamente el voltaje en una resistencia en serie o la corriente en una de dos ramas en paralelo sin resolver paso a paso todo el circuito.',
        concepts: [
          {
            title: 'Divisor de voltaje (Resistencias en serie)',
            description:
              'Vx = (VT · Rx) / RT, donde RT es la suma de todas las resistencias en serie. Si las resistencias están en kΩ o MΩ y todas usan la misma unidad, los prefijos se cancelan en la razón Rx / RT.',
          },
          {
            title: 'Divisor de corriente (Dos resistencias en paralelo)',
            description:
              'I1 = (IT · R2) / (R1 + R2) e I2 = (IT · R1) / (R1 + R2). Siempre va en el numerador la resistencia contraria a la rama cuya corriente buscas.',
          },
        ],
        formulas: [
          {
            expression: 'Vx = (VT · Rx) / RT',
            texList: ['V_x = \\dfrac{V_T \\cdot R_x}{R_T}'],
            label: 'Divisor de voltaje (serie)',
            note: 'Usa la resistencia donde quieres medir el voltaje en el numerador',
          },
          {
            expression: 'I1 = (IT · R2) / (R1 + R2)  |  I2 = (IT · R1) / (R1 + R2)',
            texList: [
              'I_1 = \\dfrac{I_T \\cdot R_2}{R_1 + R_2}',
              'I_2 = \\dfrac{I_T \\cdot R_1}{R_1 + R_2}',
            ],
            label: 'Divisor de corriente (2 en paralelo)',
            note: 'Se usa la resistencia opuesta en el numerador',
          },
        ],
        workedExample: {
          statement:
            'Una corriente total IT = 15 A se divide entre dos resistencias en paralelo: R1 = 10 Ω y R2 = 5 Ω. Calcula I1 e I2 usando el divisor de corriente.',
          diagram: {
            type: 'current-divider',
            it: '15 A',
            r1: '10 Ω',
            r2: '5 Ω',
            i1Label: 'I1 = ?',
            i2Label: 'I2 = ?',
            highlightBranch: 'r1',
          },
          steps: [
            'Para I1 colocamos la resistencia opuesta R2 en el numerador: I1 = (IT · R2) / (R1 + R2).',
            'Sustituimos: I1 = (15 A)(5 Ω) / (10 Ω + 5 Ω) = 75 / 15 = 5 A.',
            'Para I2: I2 = (15 A)(10 Ω) / 15 Ω = 10 A (verificación: 5 A + 10 A = 15 A).',
          ],
          result: 'I1 = 5 A  ·  I2 = 10 A',
          resultTex: 'I_1 = 5\\,\\text{A} \\;\\cdot\\; I_2 = 10\\,\\text{A}',
        },
      },
      exercises: [
        {
          id: 'u2-l4-e1',
          levelId: 4,
          order: 1,
          kind: 'numeric',
          prompt:
            'En el circuito serie con VT = 5.5 V, R1 = 2.2 kΩ, R2 = 5.6 kΩ y R3 = 1.0 kΩ, aplica el divisor de voltaje para calcular V2 en R2.',
          diagram: {
            type: 'series-3',
            voltageLabel: 'VT = 5.5 V',
            r1: '2.2 kΩ',
            r2: '5.6 kΩ',
            r3: '1.0 kΩ',
            currentLabel: 'IT',
          },
          exactValue: 3.5,
          unit: 'V',
          placeholder: 'Ej. 3.5',
          hint: 'Suma RT = R1 + R2 + R3 en kΩ (los kΩ se cancelan) y aplica V2 = (VT · R2) / RT.',
          solutionSteps: [
            'Calculamos RT = 2.2 kΩ + 5.6 kΩ + 1.0 kΩ = 8.8 kΩ.',
            'Aplicamos el divisor de voltaje: V2 = (VT · R2) / RT = (5.5 V · 5.6 kΩ) / 8.8 kΩ.',
            'Resolvemos: V2 = 30.8 / 8.8 = 3.5 V.',
          ],
          correctAnswerDisplay: '3.5 V',
        },
        {
          id: 'u2-l4-e2',
          levelId: 4,
          order: 2,
          kind: 'numeric',
          prompt:
            'En el divisor de corriente mostrado con IT = 8 A, R1 = 2.2 kΩ y R2 = 4.7 kΩ en paralelo, calcula la corriente I1 que circula por R1 (redondeada a 2 decimales).',
          diagram: {
            type: 'current-divider',
            it: '8 A',
            r1: '2.2 kΩ',
            r2: '4.7 kΩ',
            i1Label: 'I1 = ?',
            i2Label: 'I2',
            highlightBranch: 'r1',
          },
          exactValue: 5.45,
          unit: 'A',
          placeholder: 'Ej. 5.45',
          hint: 'Usa I1 = (IT · R2) / (R1 + R2). Como R1 y R2 están ambas en kΩ, los kΩ se cancelan.',
          solutionSteps: [
            'Aplicamos la regla del divisor de corriente: I1 = (IT · R2) / (R1 + R2).',
            'Sustituimos: I1 = (8 A · 4.7 kΩ) / (2.2 kΩ + 4.7 kΩ) = 37.6 / 6.9.',
            'Obtenemos: I1 = 5.45 A (y el resto, I2 = 2.55 A, pasa por R2).',
          ],
          correctAnswerDisplay: '5.45 A',
        },
        {
          id: 'u2-l4-e3',
          levelId: 4,
          order: 3,
          kind: 'multiple-choice',
          prompt:
            'En un divisor de corriente con IT = 15 A y dos resistencias en paralelo R1 = 10 Ω y R2 = 5 Ω, ¿qué expresión calcula correctamente la corriente I2 en R2?',
          diagram: {
            type: 'current-divider',
            it: '15 A',
            r1: '10 Ω',
            r2: '5 Ω',
            i1Label: 'I1',
            i2Label: 'I2 = ?',
            highlightBranch: 'r2',
          },
          options: [
            {
              id: 'A',
              text: 'I2 = (IT · R1) / (R1 + R2) = 10 A (pasa más corriente por la menor resistencia)',
            },
            {
              id: 'B',
              text: 'I2 = (IT · R2) / (R1 + R2) = 5 A',
            },
            {
              id: 'C',
              text: 'I2 = IT / 2 = 7.5 A, porque siempre se divide en partes iguales',
            },
            {
              id: 'D',
              text: 'I2 = IT · (R1 + R2) / R1 = 22.5 A',
            },
          ],
          correctOptionId: 'A',
          hint: 'Para hallar I2 debes colocar la resistencia contraria (R1) en el numerador.',
          solutionSteps: [
            'La fórmula del divisor de corriente para la rama 2 es I2 = (IT · R1) / (R1 + R2).',
            'Sustituimos: I2 = (15 A · 10 Ω) / (10 Ω + 5 Ω) = 150 / 15 = 10 A.',
          ],
          correctAnswerDisplay: 'Opción A: I2 = (IT · R1) / (R1 + R2) = 10 A',
        },
        {
          id: 'u2-l4-e4',
          levelId: 4,
          order: 4,
          kind: 'numeric',
          prompt:
            'En el divisor de voltaje con VT = 45 V y tres resistencias en serie R1 = 15 Ω, R2 = 20 Ω y R3 = 15 Ω, calcula el voltaje V1 en R1.',
          diagram: {
            type: 'series-3',
            voltageLabel: 'VT = 45 V',
            r1: '15 Ω',
            r2: '20 Ω',
            r3: '15 Ω',
            currentLabel: 'IT',
          },
          exactValue: 13.5,
          unit: 'V',
          placeholder: 'Ej. 13.5',
          hint: 'Suma RT = R1 + R2 + R3 = 50 Ω y sustituye en V1 = (VT · R1) / RT.',
          solutionSteps: [
            'Calculamos la resistencia total: RT = 15 + 20 + 15 = 50 Ω.',
            'Aplicamos el divisor de voltaje para R1: V1 = (VT · R1) / RT = (45 V · 15 Ω) / 50 Ω.',
            'Resolvemos: V1 = 675 / 50 = 13.5 V.',
          ],
          correctAnswerDisplay: '13.5 V',
        },
      ],
    },
  ],
};
