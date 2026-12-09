import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Lightbulb } from 'lucide-react';
import { motion } from 'motion/react';
import { Level, LevelSessionProgress, Unit } from '../types/circuit';
import { CircuitDiagram } from './CircuitDiagram';
import { Formula, isWideFormulaItem, SafeMathLine } from './Formula';
import { Mascota } from './Mascota';
import { MathText } from './MathText';
import { ConceptCard, FormulaCard } from './molecules';

interface TheoryScreenProps {
  unit: Unit;
  level: Level;
  savedProgress?: LevelSessionProgress;
  onBackToMap: () => void;
  onStartExercises: () => void;
}

export const TheoryScreen: React.FC<TheoryScreenProps> = ({
  unit,
  level,
  savedProgress,
  onBackToMap,
  onStartExercises,
}) => {
  const { theory } = level;

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6"
    >
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToMap}
          className="duo-btn-surface inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm text-[#3F4A36] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Mapa de aprendizaje</span>
        </button>

        <span className="font-display text-xs sm:text-sm text-[#6F7B64] font-bold">
          Teoría previa
        </span>
      </div>

      <section className="duo-card p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-display text-xs font-extrabold text-[#2B6C00]">
              <BookOpen className="w-4 h-4" />
              <span>
                Unidad {unit.id}: {unit.title}
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-[32px] font-black text-[#171E12] leading-tight">
              Nivel {level.id}: {level.title}
            </h1>
          </div>

          <Mascota pose="teoria" size="sm" />
        </div>

        <p className="text-[15px] sm:text-[17px] text-[#3F4A36] leading-relaxed">
          <MathText text={theory.intro} />
        </p>

        {theory.concepts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {theory.concepts.map((concept, index) => (
              <ConceptCard
                key={concept.title}
                concept={concept}
                className={
                  concept.fullWidth || (theory.concepts.length === 3 && index === 2)
                    ? 'md:col-span-2'
                    : ''
                }
              />
            ))}
          </div>
        )}
      </section>

      <section className="rounded-[20px] bg-[#D2ECFF]/50 border-2 border-[#1CB0F6]/60 border-b-4 p-6 sm:p-8 space-y-4">
        <h2 className="font-display text-lg font-extrabold text-[#171E12]">
          Fórmulas Clave
        </h2>

        <div
          className={`grid grid-cols-1 gap-4 ${
            theory.formulas.some(
              (f) =>
                isWideFormulaItem(f.texList) ||
                Boolean(f.steps?.length) ||
                Boolean(f.labeledFormulas?.length)
            )
              ? ''
              : 'md:grid-cols-2'
          }`}
        >
          {theory.formulas.map((formula) => (
            <FormulaCard key={formula.expression} formula={formula} variant="highlighted" />
          ))}
        </div>
      </section>

      {[theory.workedExample, ...(theory.extraWorkedExamples ?? [])].map((example, exIdx) => (
        <section key={exIdx} className="duo-card p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-[#FFF5D6] border-2 border-[#FF9600]/40 text-[#8A4F00] flex items-center justify-center shrink-0">
              <Lightbulb className="w-5 h-5 text-[#FF9600]" />
            </span>
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#171E12]">
                {example.title ?? 'Ejemplo resuelto'}
              </h2>
              <p className="text-xs text-[#6F7B64]">
                Observa cómo se aplican las ecuaciones antes de pasar a la práctica
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#171E12] leading-relaxed font-medium">
            <MathText text={example.statement} />
          </p>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-6">
              <CircuitDiagram spec={example.diagram} />
            </div>

            <div className="md:col-span-6 space-y-3 min-w-0">
              <ol className="space-y-3">
                {example.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#3F4A36]">
                    <span className="w-6 h-6 rounded-full bg-[#EEF4E8] border-2 border-[#DAE7CC] text-[#2B6C00] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed min-w-0">
                      <SafeMathLine text={step} formulaClassName="text-[#006599]" />
                    </span>
                  </li>
                ))}
              </ol>

              <div className="pt-2">
                <div className="w-full rounded-2xl bg-[#D7FFB8]/80 border-2 border-[#58CC02] px-4 py-3 flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#2B6C00] shrink-0" />
                  <div className="min-w-0 flex-1">
                    <span className="font-display text-xs text-[#1E5000] font-bold block">
                      Resultado verificado
                    </span>
                    <div className="text-sm sm:text-base text-[#1E5000] mt-0.5 py-0.5 leading-snug">
                      {example.resultTex ? (
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          {example.resultTex.split('\\;\\cdot\\;').map((part, pIdx, arr) => (
                            <React.Fragment key={pIdx}>
                              <Formula tex={part.trim()} size="sm" />
                              {pIdx < arr.length - 1 && (
                                <span aria-hidden="true" className="text-[#2B6C00]/70 font-bold">
                                  ·
                                </span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      ) : (
                        <span className="font-mono font-bold">
                          <MathText text={example.result} />
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 pb-6">
        <p className="text-sm text-[#3F4A36]">
          {savedProgress ? (
            <>
              Tienes progreso guardado: retomarás en el{' '}
              <strong className="text-[#171E12]">
                ejercicio {savedProgress.exerciseIndex + 1} de {level.exercises.length}
              </strong>
              .
            </>
          ) : (
            <>
              A continuación resolverás{' '}
              <strong className="text-[#171E12]">{level.exercises.length} ejercicios</strong> con
              pistas en caso de error.
            </>
          )}
        </p>
        <button
          type="button"
          onClick={onStartExercises}
          className="duo-btn-green w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58CC02] focus-visible:ring-offset-2"
        >
          <span>
            {savedProgress ? 'Continuar ejercicios' : 'Comenzar Ejercicios'}
          </span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </motion.main>
  );
};
