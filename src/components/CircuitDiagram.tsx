import React, { useEffect, useId, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { CircuitDiagramSpec } from '../types/circuit';
import { DIAGRAM_REGISTRY } from './circuit/diagrams';

interface CircuitDiagramProps {
  spec: CircuitDiagramSpec;
  className?: string;
}

export const CircuitDiagram: React.FC<CircuitDiagramProps> = ({ spec, className = '' }) => {
  const patternId = useId();
  const zoomPatternId = useId();
  const [zoomOpen, setZoomOpen] = useState(false);

  useBodyScrollLock(zoomOpen);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen]);

  const DiagramContent = DIAGRAM_REGISTRY[spec.id];

  const renderSvg = (pid: string, enlarged = false) => (
    <svg
      viewBox="0 0 440 240"
      className={
        enlarged
          ? 'w-full h-auto max-h-[75vh] mx-auto block select-none'
          : 'w-full h-auto max-w-md mx-auto block select-none cursor-zoom-in'
      }
      role="img"
      aria-label={`Diagrama esquemático ${spec.id} de circuito eléctrico en corriente directa`}
      data-diagram-id={spec.id}
      onClick={!enlarged ? () => setZoomOpen(true) : undefined}
    >
      <defs>
        <pattern id={pid} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.85" fill="#C7D3BA" opacity="0.7" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="440" height="240" rx="14" fill={`url(#${pid})`} />
      <DiagramContent />
    </svg>
  );

  return (
    <>
      <div
        className={`relative w-full rounded-[20px] bg-[#F7F9F5] border-2 border-[#E5E7EB] p-3 sm:p-4 ${className}`}
      >
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label="Ampliar diagrama del circuito"
          title="Ampliar diagrama"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-xl bg-white/95 hover:bg-[#EEF4E8] text-[#3F4A36] border-2 border-[#E5E7EB] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        {renderSvg(patternId, false)}
      </div>

      <AnimatePresence>
        {zoomOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Diagrama ampliado"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setZoomOpen(false)}
              className="fixed inset-0 bg-[#171E12]/65 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.18 }}
              className="relative z-10 w-full max-w-3xl rounded-[24px] bg-white border-2 border-[#E5E7EB] p-4 sm:p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="font-display text-sm font-extrabold text-[#171E12]">
                  Vista ampliada del circuito
                </span>
                <button
                  type="button"
                  onClick={() => setZoomOpen(false)}
                  aria-label="Cerrar vista ampliada"
                  className="w-9 h-9 rounded-xl bg-[#F7F9F5] hover:bg-[#EEF4E8] text-[#171E12] border-2 border-[#E5E7EB] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="rounded-2xl bg-[#F7F9F5] border-2 border-[#E5E7EB] p-3">
                {renderSvg(zoomPatternId, true)}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
