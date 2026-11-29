export type ElectricalUnit = 'Ω' | 'V' | 'A' | 'W';

export type CircuitDiagramSpec =
  | {
      /**
       * Modo híbrido: permite usar diagramas propios del equipo (.svg o .png)
       * ubicados en `src/assets/circuits/` (por ejemplo: "/src/assets/circuits/u1_n2_e1.svg").
       */
      type: 'custom-image';
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      type: 'simple-loop';
      voltageLabel: string;
      resistorLabel: string;
      currentLabel?: string;
      topNote?: string;
      highlightPart?: 'source' | 'resistor' | 'current';
    }
  | {
      type: 'series-3';
      voltageLabel: string;
      r1: string;
      r2: string;
      r3: string;
      currentLabel?: string;
    }
  | {
      type: 'parallel-2';
      voltageLabel: string;
      r1: string;
      r2: string;
      currentLabel?: string;
    }
  | {
      type: 'series-parallel';
      voltageLabel: string;
      r1: string;
      r2: string;
      r3: string;
      currentLabel?: string;
    }
  | {
      type: 'voltage-divider';
      vs: string;
      r1: string;
      r2: string;
      v1Label?: string;
      v2Label?: string;
      highlightResistor?: 'r1' | 'r2';
    }
  | {
      type: 'current-divider';
      it: string;
      r1: string;
      r2: string;
      i1Label?: string;
      i2Label?: string;
      highlightBranch?: 'r1' | 'r2';
    }
  | {
      type: 'kcl-node';
      nodeLabel: string;
      in1: string;
      in2: string;
      out1: string;
      out2: string;
    }
  | {
      type: 'kvl-loop';
      vs: string;
      v1: string;
      v2: string;
      v3: string;
      highlightV3?: boolean;
    }
  | {
      type: 'kvl-two-sources';
      vs1: string;
      vs2: string;
      r1: string;
      r2: string;
      currentLabel: string;
    }
  | {
      type: 'nodal-single';
      nodeLabel: string;
      vs?: string;
      r1: string;
      r2: string;
      isLabel?: string;
      showGndHighlight?: boolean;
    }
  | {
      type: 'mesh-two';
      v1: string;
      r1: string;
      r3: string;
      r2: string;
      i1Label: string;
      i2Label: string;
    }
  | {
      type: 'nodal-two-sources';
      nodeLabel: string;
      v1: string;
      r1: string;
      v2: string;
      r2: string;
      r3: string;
    };

export interface FormulaItem {
  expression: string;
  /** Lista de fórmulas equivalentes en LaTeX para renderizado con KaTeX (sin separador "|"). */
  texList?: string[];
  /** Pasos resumidos para métodos sin ecuación única estándar (ej. Análisis de Nodos y Mallas). */
  steps?: string[];
  label: string;
  note: string;
}

export interface WorkedExample {
  statement: string;
  diagram: CircuitDiagramSpec;
  steps: string[];
  result: string;
  /** Expresión LaTeX opcional del resultado final para renderizado con KaTeX. */
  resultTex?: string;
}

export interface LevelTheory {
  intro: string;
  concepts: {
    title: string;
    description: string;
  }[];
  formulas: FormulaItem[];
  workedExample: WorkedExample;
}

export interface MultipleChoiceOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
}

interface BaseExercise {
  id: string;
  levelId: number;
  order: number;
  prompt: string;
  diagram: CircuitDiagramSpec;
  hint: string;
  solutionSteps: string[];
  correctAnswerDisplay: string;
}

export interface MultipleChoiceExercise extends BaseExercise {
  kind: 'multiple-choice';
  options: MultipleChoiceOption[];
  correctOptionId: 'A' | 'B' | 'C' | 'D';
}

export interface NumericExercise extends BaseExercise {
  kind: 'numeric';
  exactValue: number;
  unit: ElectricalUnit;
  placeholder?: string;
}

export type Exercise = MultipleChoiceExercise | NumericExercise;

export interface Level {
  id: number;
  unitId: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  theory: LevelTheory;
  exercises: Exercise[];
}

export interface Unit {
  id: number;
  title: string;
  description: string;
  accentColor: 'green' | 'blue' | 'purple';
  levels: Level[];
}

export interface LevelCompletion {
  completed: boolean;
  bestScore: number; // 0 to 100
  bestCorrect: number; // 0 to 4
  lastCorrect: number;
  lastErrors: number;
  attempts: number;
  completedAt: string;
}

export interface UserProgress {
  version: number;
  /** Nombre elegido por el estudiante al iniciar por primera vez (null si aún no lo configura). */
  studentName: string | null;
  xp: number;
  currentStreak: number;
  bestStreak: number;
  completedLevels: Record<number, LevelCompletion>;
  /** Unidades desbloqueadas mediante examen de ubicación de unidades previas (ej. [2] o [3]). */
  unlockedByExamUnits: number[];
  /** Interruptor del Modo Docente para desbloquear temporalmente todos los niveles. */
  teacherUnlockAll: boolean;
}

export interface SessionResult {
  levelId: number;
  correctCount: number;
  errorCount: number;
  totalQuestions: number;
  scorePercent: number;
  xpEarned: number;
  firstTryCount: number;
  newlyUnlockedLevelId: number | null;
}
