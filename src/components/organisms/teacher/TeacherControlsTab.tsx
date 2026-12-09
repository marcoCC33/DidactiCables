import React from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw, Unlock } from 'lucide-react';
import { Button } from '../../atoms';

interface TeacherControlsTabProps {
  studentName: string | null;
  teacherUnlockAll: boolean;
  confirmingReset: boolean;
  resetDoneNotice: boolean;
  onToggleTeacherUnlockAll: (enabled: boolean) => void;
  onStartResetConfirm: () => void;
  onCancelResetConfirm: () => void;
  onConfirmReset: (keepName: boolean) => void;
}

export const TeacherControlsTab: React.FC<TeacherControlsTabProps> = ({
  studentName,
  teacherUnlockAll,
  confirmingReset,
  resetDoneNotice,
  onToggleTeacherUnlockAll,
  onStartResetConfirm,
  onCancelResetConfirm,
  onConfirmReset,
}) => {
  return (
    <div className="flex-1 overflow-y-auto bg-[#F7F9F5] p-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] md:p-6">
      <div className="max-w-2xl mx-auto space-y-5">
        <section className="duo-card p-5 sm:p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3.5 min-w-0">
              <span
                className={`w-11 h-11 rounded-2xl border-2 flex items-center justify-center shrink-0 transition-colors ${
                  teacherUnlockAll
                    ? 'bg-[#D7FFB8]/80 border-[#58CC02]/60 text-[#2B6C00]'
                    : 'bg-[#F7F9F5] border-[#E5E7EB] text-[#6F7B64]'
                }`}
              >
                <Unlock className="w-5 h-5" />
              </span>

              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-base font-extrabold text-[#171E12]">
                    Modo Evaluación
                  </h3>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-display text-[11px] font-extrabold ${
                      teacherUnlockAll
                        ? 'bg-[#D7FFB8] text-[#1E5000]'
                        : 'bg-[#EEF4E8] text-[#3F4A36]'
                    }`}
                  >
                    {teacherUnlockAll ? 'Activo' : 'Inactivo'}
                  </span>
                </div>
                <p className="font-sans text-sm text-[#3F4A36] leading-relaxed">
                  {teacherUnlockAll
                    ? 'Activo: los 6 niveles están desbloqueados para que puedas abrir cualquier unidad directamente desde el mapa.'
                    : 'Inactivo: los estudiantes avanzan secuencialmente o mediante examen de salto de unidad.'}
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={teacherUnlockAll}
              aria-label="Activar o desactivar Modo Evaluación"
              onClick={() => onToggleTeacherUnlockAll(!teacherUnlockAll)}
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 cursor-pointer ${
                teacherUnlockAll ? 'bg-[#10B981]' : 'bg-[#D1D5DB]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform duration-200 ${
                  teacherUnlockAll ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </section>

        <section className="rounded-[20px] border-2 border-b-4 border-red-200 bg-white p-5 sm:p-6 space-y-4">
          <div className="flex items-start gap-3.5">
            <span className="w-11 h-11 rounded-2xl bg-[#FFDFE0]/70 border-2 border-[#FF4B4B]/40 text-[#BA1A1A] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </span>
            <div className="space-y-1">
              <h3 className="font-display text-base font-extrabold text-[#171E12]">
                Zona de reinicio
              </h3>
              <p className="font-sans text-sm text-[#3F4A36] leading-relaxed">
                Elimina los niveles completados, progreso en curso y rachas guardadas en este
                navegador.
              </p>
            </div>
          </div>

          {resetDoneNotice ? (
            <div className="rounded-2xl bg-[#D7FFB8]/80 border-2 border-[#58CC02] px-4 py-3 flex items-center gap-2 font-display text-xs sm:text-sm font-extrabold text-[#1E5000]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Progreso local del estudiante reiniciado correctamente.</span>
            </div>
          ) : confirmingReset ? (
            <div className="rounded-2xl bg-[#FFDFE0]/45 border-2 border-red-200 p-4 space-y-3">
              <p className="font-display text-sm font-extrabold text-[#93000A]">
                {studentName
                  ? `¿Deseas mantener el nombre «${studentName}» al reiniciar?`
                  : '¿Confirmas que deseas borrar todo el progreso local guardado?'}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {studentName ? (
                  <>
                    <Button
                      variant="red"
                      onClick={() => onConfirmReset(true)}
                      className="px-4 py-2 text-xs"
                    >
                      Sí, mantener nombre
                    </Button>
                    <button
                      type="button"
                      onClick={() => onConfirmReset(false)}
                      className="px-4 py-2 rounded-[14px] bg-[#93000A] hover:bg-[#7A0008] text-white font-display text-xs font-extrabold transition-colors cursor-pointer"
                    >
                      No, borrar todo
                    </button>
                  </>
                ) : (
                  <Button
                    variant="red"
                    onClick={() => onConfirmReset(false)}
                    className="px-4 py-2 text-xs"
                  >
                    Sí, reiniciar progreso
                  </Button>
                )}
                <Button
                  variant="surface"
                  onClick={onCancelResetConfirm}
                  className="px-4 py-2 text-xs text-[#3F4A36]"
                >
                  Cancelar
                </Button>
              </div>
            </div>
          ) : (
            <div>
              <button
                type="button"
                onClick={onStartResetConfirm}
                className="duo-btn-surface inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm !border-red-200 !text-[#BA1A1A] hover:!bg-[#FFDFE0]/40 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reiniciar progreso local</span>
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
