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
          'Simplificar circuitos con asociaciones de resistencias hasta obtener una resistencia equivalente RT (o Req) permite calcular la corriente total IT y, posteriormente, determinar el voltaje, la corriente y la potencia en cada elemento.',
        concepts: [
          {
            title: 'Resistencias en serie',
            bullets: [
              {
                label: 'Fórmula general',
                text: 'La resistencia equivalente es la suma de todas las resistencias: RT = R1 + R2 + ... + Rn.',
              },
              {
                label: 'Resistencias iguales',
                text: 'Si todas tienen el mismo valor R, entonces RT = n · R.',
              },
              {
                label: 'Corriente',
                text: 'Es la misma en todos los elementos conectados en serie.',
              },
            ],
          },
          {
            title: 'Resistencias en paralelo',
            bullets: [
              {
                label: 'Fórmula general',
                text: 'El inverso de la resistencia equivalente es la suma de los inversos de cada resistencia: RT = 1 / (1/R1 + 1/R2 + ... + 1/Rn).',
              },
              {
                label: 'Dos resistencias',
                text: 'RT = (R1 · R2) / (R1 + R2).',
              },
              {
                label: 'Resistencias iguales',
                text: 'Si todas tienen el mismo valor R, entonces RT = R / n.',
              },
              {
                label: 'Regla clave',
                text: 'El voltaje es el mismo en todas las resistencias y RT siempre es menor que la resistencia de menor valor.',
              },
            ],
          },
          {
            title: 'Circuitos mixtos',
            description:
              'Son circuitos que combinan resistencias en serie y en paralelo dentro de una misma red, por ejemplo:',
            diagram: { id: 'circuit-u2-n3-t1' },
          },
        ],
        formulas: [
          {
            expression: 'RT = Req = R1 + R2 + ... + Rn',
            texList: ['R_T = R_{eq} = R_1 + R_2 + \\cdots + R_n', 'R_T = n \\cdot R'],
            labeledFormulas: [
              {
                tag: 'Caso general',
                tex: 'R_T = R_{eq} = R_1 + R_2 + \\cdots + R_n',
              },
              {
                tag: 'n resistencias iguales',
                tex: 'R_T = n \\cdot R',
              },
            ],
            keyRule: 'En serie, la corriente (I) es igual en todos los elementos.',
            label: 'Resistencias en serie',
            note: '',
          },
          {
            expression: 'RT = (R1 · R2) / (R1 + R2)',
            texList: [
              'R_T = \\dfrac{R_1 \\cdot R_2}{R_1 + R_2}',
              'R_T = \\dfrac{1}{\\frac{1}{R_1} + \\frac{1}{R_2} + \\cdots + \\frac{1}{R_n}}',
              'R_T = \\dfrac{R}{n}',
            ],
            labeledFormulas: [
              {
                tag: '2 resistencias',
                tex: 'R_T = \\dfrac{R_1 \\cdot R_2}{R_1 + R_2}',
              },
              {
                tag: 'Caso general',
                tex: 'R_T = \\dfrac{1}{\\frac{1}{R_1} + \\frac{1}{R_2} + \\cdots + \\frac{1}{R_n}}',
              },
              {
                tag: 'n resistencias iguales',
                tex: 'R_T = \\dfrac{R}{n}',
              },
            ],
            keyRule: 'En paralelo, el voltaje (V) es igual en todas las ramas.',
            label: 'Resistencias en paralelo',
            note: '',
          },
        ],
        workedExample: {
          statement:
            'En un circuito serie con fuente VT = 15 V se conectan R1 = 5 Ω, R2 = 15 Ω y R3 = 10 Ω. Calcula RT, la corriente total IT y la potencia total PT.',
          diagram: { id: 'circuit-u2-n3-example-1' },
          steps: [
            'Sumamos las resistencias en serie: RT = R1 + R2 + R3 = 5 + 15 + 10 = 30 Ω.',
            'Calculamos la corriente total: IT = VT / RT = 15 V / 30 Ω = 0.5 A (igual en R1, R2 y R3).',
            'Calculamos la potencia total que entrega la fuente: PT = VT · IT = (15 V)(0.5 A) = 7.5 W.',
          ],
          result: 'RT = 30 Ω  ·  IT = 0.5 A  ·  PT = 7.5 W',
          resultTex: 'R_T = 30\\,\\Omega \\;\\cdot\\; I_T = 0.5\\,\\text{A} \\;\\cdot\\; P_T = 7.5\\,\\text{W}',
        },
        extraWorkedExamples: [
          {
            title: 'Ejemplo resuelto · Circuito mixto',
            statement:
              'En un circuito mixto con fuente VS = 12 V, R1 = 4 Ω está en serie con el paralelo de R2 = 4 Ω y R3 = 4 Ω. Calcula la resistencia total RT y la corriente total IT.',
            diagram: { id: 'circuit-u2-n3-example-2' },
            steps: [
              'Reducimos primero el bloque en paralelo (2 resistencias iguales de 4 Ω): RA = 4 Ω / 2 = 2 Ω.',
              'Sumamos R1 en serie con el equivalente RA: RT = R1 + RA = 4 Ω + 2 Ω = 6 Ω.',
              'Calculamos la corriente total con Ley de Ohm: IT = VS / RT = 12 V / 6 Ω = 2 A.',
            ],
            result: 'RT = 6 Ω  ·  IT = 2 A',
            resultTex: 'R_T = 6\\,\\Omega \\;\\cdot\\; I_T = 2\\,\\text{A}',
          },
        ],
      },
      exercises: [
        {
          id: 'u2-l3-e1',
          levelId: 3,
          order: 1,
          kind: 'numeric',
          prompt:
            'En el circuito serie alimentado por VT = 15 V con R1 = 5 Ω, R2 = 15 Ω y R3 = 10 Ω, calcula el voltaje V2 que cae en R2.',
          diagram: { id: 'circuit-u2-n3-e1' },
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
            'Dos resistencias R1 = 100 Ω y R2 = 330 Ω están conectadas en paralelo. Calcula la resistencia total RT.',
          diagram: { id: 'circuit-u2-n3-e2' },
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
            'Si conectas 4 resistencias idénticas de 20 Ω (R1 = R2 = R3 = R4 = 20 Ω) en paralelo, ¿qué valor tiene RT aplicando el caso especial RT = R / n?',
          diagram: { id: 'circuit-u2-n3-e3' },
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
          hint: 'En paralelo con n resistencias iguales de valor R, divide el valor de una resistencia entre la cantidad total n: RT = R / n.',
          solutionSteps: [
            'Todas las resistencias tienen el mismo valor R = 20 Ω y hay n = 4 ramas en paralelo.',
            'Aplicamos RT = R / n = 20 Ω / 4 = 5 Ω.',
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
          diagram: { id: 'circuit-u2-n3-e4' },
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
            bullets: [
              {
                label: 'Fórmula',
                text: 'Vx = (VT · Rx) / RT, donde RT es la suma de todas las resistencias en serie.',
              },
              {
                label: 'Mismas unidades',
                text: 'Si todas las resistencias usan el mismo prefijo (por ejemplo kΩ), se cancela en la razón Rx / RT.',
              },
            ],
          },
          {
            title: 'Divisor de corriente (Dos resistencias en paralelo)',
            bullets: [
              {
                label: 'Fórmulas',
                text: 'I1 = (IT · R2) / (R1 + R2) e I2 = (IT · R1) / (R1 + R2).',
              },
              {
                label: 'Regla clave',
                text: 'En el numerador siempre va la resistencia contraria a la rama cuya corriente buscas.',
              },
            ],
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
          diagram: { id: 'circuit-u2-n4-example' },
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
          diagram: { id: 'circuit-u2-n4-e1' },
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
            'En el siguiente circuito formado por IT = 8 A, R1 = 2.2 kΩ y R2 = 4.7 kΩ en paralelo, calcula la corriente I1 que circula por R1.',
          diagram: { id: 'circuit-u2-n4-e2' },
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
            'En el siguiente circuito formado por IT = 15 A y dos resistencias en paralelo R1 = 10 Ω y R2 = 5 Ω, ¿qué expresión calcula correctamente la corriente I2 en R2?',
          diagram: { id: 'circuit-u2-n4-e3' },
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
            'En el siguiente circuito formado por VT = 45 V y tres resistencias en serie R1 = 15 Ω, R2 = 20 Ω y R3 = 15 Ω, calcula el voltaje V1 en R1.',
          diagram: { id: 'circuit-u2-n4-e4' },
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
