import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Lightbulb } from 'lucide-react';
import { motion } from 'motion/react';
import { Level, Unit } from '../types/circuit';
import { CircuitDiagram } from './CircuitDiagram';
import { Formula, FormulaList, isWideFormulaItem, SafeMathLine } from './Formula';
import { Mascota } from './Mascota';
import { MathText } from './MathText';

interface TheoryScreenProps {
  unit: Unit;
  level: Level;
  onBackToMap: () => void;
  onStartExercises: () => void;
}

export const TheoryScreen: React.FC<TheoryScreenProps> = ({
  unit,
  level,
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

          <Mascota pose="teoria" size="sm" className="w-14 sm:w-16" />
        </div>

        <p className="text-[15px] sm:text-[17px] text-[#3F4A36] leading-relaxed">
          <MathText text={theory.intro} />
        </p>

        {/* Core Concept Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {theory.concepts.map((concept, index) => (
            <div
              key={concept.title}
              className={`rounded-2xl bg-[#F7F9F5] border-2 border-[#E5E7EB] p-5 space-y-1.5 ${
                theory.concepts.length === 3 && index === 2 ? 'md:col-span-2' : ''
              }`}
            >
              <h2 className="font-display text-base font-extrabold text-[#171E12]">
                <MathText text={concept.title} />
              </h2>
              <p className="text-sm text-[#3F4A36] leading-relaxed">
                <MathText text={concept.description} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Highlighted Key Formulas */}
      <section className="rounded-[20px] bg-[#D2ECFF]/50 border-2 border-[#1CB0F6]/60 border-b-4 p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-extrabold text-[#171E12]">
            Fórmulas clave del nivel
          </h2>
          <span className="font-display text-xs text-[#006599] font-bold">
            Disponibles también en el Formulario rápido
          </span>
        </div>

        <div
          className={`grid grid-cols-1 gap-4 ${
            theory.formulas.some((f) => isWideFormulaItem(f.texList) || Boolean(f.steps?.length))
              ? ''
              : 'md:grid-cols-2'
          }`}
        >
          {theory.formulas.map((formula) => (
            <div
              key={formula.expression}
              className="w-full rounded-2xl bg-white border-2 border-[#1CB0F6]/40 p-5 space-y-2 min-w-0"
            >
              {formula.steps && formula.steps.length > 0 ? (
                <div className="space-y-2.5">
                  <div className="font-display text-base font-extrabold text-[#006599]">
                    {formula.label}
                  </div>
                  <ol className="list-decimal list-inside space-y-1.5 text-sm text-[#171E12] leading-relaxed">
                    {formula.steps.map((step, sIdx) => (
                      <li key={sIdx}>
                        <MathText text={step} />
                      </li>
                    ))}
                  </ol>
                  <div className="text-xs text-[#3F4A36] leading-relaxed pt-1.5 border-t border-slate-200/70">
                    {formula.note}
                  </div>
                </div>
              ) : (
                <>
                  {formula.texList && formula.texList.length > 0 ? (
                    <FormulaList formulas={formula.texList} colorClassName="text-[#006599]" />
                  ) : (
                    <Formula tex={formula.expression} variant="primary" className="text-[#006599]" />
                  )}
                  <div className="font-display text-sm font-extrabold text-[#171E12]">
                    <MathText text={formula.label} />
                  </div>
                  <div className="text-xs text-[#3F4A36] leading-relaxed">
                    <MathText text={formula.note} />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Step-by-step Worked Example */}
      <section className="duo-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-[#FFF5D6] border-2 border-[#FF9600]/40 text-[#8A4F00] flex items-center justify-center shrink-0">
            <Lightbulb className="w-5 h-5 text-[#FF9600]" />
          </span>
          <div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#171E12]">
              Ejemplo resuelto paso a paso
            </h2>
            <p className="text-xs text-[#6F7B64]">
              Observa cómo se aplican las ecuaciones antes de pasar a la práctica
            </p>
          </div>
        </div>

        <p className="text-sm sm:text-base text-[#171E12] leading-relaxed font-medium">
          <MathText text={theory.workedExample.statement} />
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-6">
            <CircuitDiagram spec={theory.workedExample.diagram} />
          </div>

          <div className="md:col-span-6 space-y-3">
            <ol className="space-y-3">
              {theory.workedExample.steps.map((step, idx) => (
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
              <div className="rounded-2xl bg-[#D7FFB8]/80 border-2 border-[#58CC02] px-4 py-3 flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#2B6C00] shrink-0" />
                <div className="min-w-0">
                  <span className="font-display text-xs text-[#1E5000] font-bold block">
                    Resultado verificado
                  </span>
                  <div className="text-base text-[#1E5000] mt-0.5">
                    {theory.workedExample.resultTex ? (
                      <Formula tex={theory.workedExample.resultTex} variant="inline" />
                    ) : (
                      <span className="font-mono font-bold">
                        <MathText text={theory.workedExample.result} />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Primary CTA */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 pb-6">
        <p className="text-sm text-[#3F4A36]">
          A continuación resolverás <strong className="text-[#171E12]">4 ejercicios</strong> con
          pistas en caso de error.
        </p>
        <button
          type="button"
          onClick={onStartExercises}
          className="duo-btn-green w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58CC02] focus-visible:ring-offset-2"
        >
          <span>Comenzar Ejercicios</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </motion.main>
  );
};
