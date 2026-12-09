export type ElectricalUnit = 'Ω' | 'V' | 'A' | 'W';

export type CircuitDiagramId =
  | 'circuit-u1-n1-example'
  | 'circuit-u1-n1-e1'
  | 'circuit-u1-n1-e2'
  | 'circuit-u1-n1-e3'
  | 'circuit-u1-n1-e4'
  | 'circuit-u1-n2-example'
  | 'circuit-u1-n2-e1'
  | 'circuit-u1-n2-e2'
  | 'circuit-u1-n2-e3'
  | 'circuit-u1-n2-e4'
  | 'circuit-u2-n3-t1'
  | 'circuit-u2-n3-example-1'
  | 'circuit-u2-n3-example-2'
  | 'circuit-u2-n3-e1'
  | 'circuit-u2-n3-e2'
  | 'circuit-u2-n3-e3'
  | 'circuit-u2-n3-e4'
  | 'circuit-u2-n4-example'
  | 'circuit-u2-n4-e1'
  | 'circuit-u2-n4-e2'
  | 'circuit-u2-n4-e3'
  | 'circuit-u2-n4-e4'
  | 'circuit-u3-n5-example'
  | 'circuit-u3-n5-e1'
  | 'circuit-u3-n5-e2'
  | 'circuit-u3-n5-e3'
  | 'circuit-u3-n5-e4'
  | 'circuit-u3-n6-t1'
  | 'circuit-u3-n6-t2'
  | 'circuit-u3-n6-t3'
  | 'circuit-u3-n6-t4'
  | 'circuit-u3-n6-example'
  | 'circuit-u3-n6-e1'
  | 'circuit-u3-n6-e2'
  | 'circuit-u3-n6-e3'
  | 'circuit-u3-n6-e4';

export interface CircuitDiagramSpec {
  id: CircuitDiagramId;
}

export interface LabeledFormula {
  tag: string;
  tex: string;
}

export interface FormulaItem {
  expression: string;
  texList?: string[];
  labeledFormulas?: LabeledFormula[];
  keyRule?: string;
  steps?: string[];
  label: string;
  note: string;
}

export interface WorkedExample {
  title?: string;
  statement: string;
  diagram: CircuitDiagramSpec;
  steps: string[];
  result: string;
  resultTex?: string;
}

export interface ConceptBullet {
  label: string;
  text: string;
}

export interface ConceptTable {
  headers: string[];
  rows: string[][];
}

export interface LevelTheory {
  intro: string;
  concepts: {
    title: string;
    description?: string;
    bullets?: ConceptBullet[];
    table?: ConceptTable;
    diagram?: CircuitDiagramSpec;
    fullWidth?: boolean;
  }[];
  formulas: FormulaItem[];
  workedExample: WorkedExample;
  extraWorkedExamples?: WorkedExample[];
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
  bestScore: number;
  bestCorrect: number;
  lastCorrect: number;
  lastErrors: number;
  attempts: number;
  completedAt: string;
}

export interface LevelSessionProgress {
  levelId: number;
  exerciseIndex: number;
  attempt: 1 | 2;
  correctCount: number;
  errorCount: number;
  firstTryCount: number;
  updatedAt: string;
}

export interface UserProgress {
  version: number;
  studentName: string | null;
  currentStreak: number;
  bestStreak: number;
  completedLevels: Record<number, LevelCompletion>;
  inProgressLevels: Record<number, LevelSessionProgress>;
  unlockedByExamUnits: number[];
  teacherUnlockAll: boolean;
}

export interface SessionResult {
  levelId: number;
  correctCount: number;
  errorCount: number;
  totalQuestions: number;
  scorePercent: number;
  passed: boolean;
  firstTryCount: number;
  newlyUnlockedLevelId: number | null;
}
