import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Lightbulb, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { Level, LevelSessionProgress, Unit } from '../types/circuit';
import { CircuitDiagram } from './CircuitDiagram';
import { Formula, FormulaList, isWideFormulaItem, LabeledFormulaList, SafeMathLine } from './Formula';
import { Mascota } from './Mascota';
import { MathText } from './MathText';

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
      {/* Navigation Breadcrumb */}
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
          Unidad {unit.id} · Nivel {level.id} · Teoría previa
        </span>
      </div>

      {/* Header Card */}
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

        {/* Core Concept Blocks */}
        {theory.concepts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {theory.concepts.map((concept, index) => (
              <div
                key={concept.title}
                className={`rounded-2xl bg-[#F7F9F5] border-2 border-[#E5E7EB] p-5 space-y-2.5 ${
                  concept.fullWidth || (theory.concepts.length === 3 && index === 2)
                    ? 'md:col-span-2'
                    : ''
                }`}
              >
                <h2 className="font-display text-base font-extrabold text-[#171E12]">
                  <MathText text={concept.title} />
                </h2>
                {concept.description && (
                  <p className="text-sm text-[#3F4A36] leading-relaxed">
                    <MathText text={concept.description} />
                  </p>
                )}
                {concept.bullets && concept.bullets.length > 0 && (
                  <ul className="space-y-1.5 text-sm text-[#3F4A36] leading-relaxed">
                    {concept.bullets.map((bullet) => (
                      <li key={bullet.label} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#58CC02] shrink-0"
                        />
                        <span>
                          <strong className="font-semibold text-[#171E12]">
                            <MathText text={bullet.label} />
                            {bullet.label.endsWith('?') ? '' : ':'}
                          </strong>{' '}
                          <MathText text={bullet.text} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                {concept.table && (
                  <div className="overflow-x-auto rounded-xl border border-[#E5E7EB] bg-white">
                    <table className="w-full text-left text-xs sm:text-sm border-collapse">
                      <thead>
                        <tr className="bg-[#EEF4E8]/80 border-b border-[#E5E7EB]">
                          {concept.table.headers.map((header) => (
                            <th
                              key={header}
                              className="px-3.5 py-2 font-display font-extrabold text-[#171E12] whitespace-nowrap"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E7EB]">
                        {concept.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="text-[#3F4A36]">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-3.5 py-2.5 whitespace-nowrap ${
                                  cIdx === 0 ? 'font-semibold text-[#171E12]' : ''
                                }`}
                              >
                                <MathText text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {concept.diagram && (
                  <div className="pt-1">
                    <CircuitDiagram spec={concept.diagram} />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Highlighted Key Formulas */}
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
            <div
              key={formula.expression}
              className="w-full rounded-2xl bg-white border-2 border-[#1CB0F6]/40 p-5 space-y-3 min-w-0"
            >
              {formula.steps && formula.steps.length > 0 ? (
                <div className="space-y-2.5">
                  <div className="font-display text-base font-extrabold text-[#006599]">
                    {formula.label}
                  </div>
                  <ol className="space-y-2 text-sm text-[#171E12] leading-relaxed">
                    {formula.steps.map((step, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2.5">
                        <span className="w-6 h-6 rounded-full bg-[#D2ECFF]/70 border border-[#1CB0F6]/50 text-[#006599] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {sIdx + 1}
                        </span>
                        <span className="min-w-0">
                          <MathText text={step} />
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : formula.labeledFormulas && formula.labeledFormulas.length > 0 ? (
                <div className="space-y-3">
                  <div className="font-display text-base font-extrabold text-[#171E12]">
                    <MathText text={formula.label} />
                  </div>
                  <LabeledFormulaList
                    items={formula.labeledFormulas}
                    colorClassName="text-[#006599]"
                  />
                  {formula.keyRule && (
                    <div className="rounded-xl bg-[#D2ECFF]/45 border border-[#1CB0F6]/40 px-3.5 py-2.5 flex items-center gap-2 text-xs sm:text-sm font-medium text-[#004B73]">
                      <Zap className="w-4 h-4 text-[#006599] shrink-0" />
                      <span>
                        <MathText text={formula.keyRule} />
                      </span>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  {formula.texList && formula.texList.length > 0 ? (
                    <FormulaList formulas={formula.texList} colorClassName="text-[#006599]" />
                  ) : (
                    <Formula
                      tex={formula.expression}
                      size="md"
                      displayMode
                      className="text-[#006599]"
                    />
                  )}
                  <div className="font-display text-sm font-extrabold text-[#171E12]">
                    <MathText text={formula.label} />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Step-by-step Worked Example(s) */}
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

      {/* Primary CTA */}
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
