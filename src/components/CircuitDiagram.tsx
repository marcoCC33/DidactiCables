import React, { useEffect, useId, useState } from 'react';
import { ImageOff, X, ZoomIn } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { CircuitDiagramSpec } from '../types/circuit';
import {
  ArrowHead,
  CIRCUIT_COLORS,
  CurrentSourceV,
  GroundSymbol,
  Label,
  ResistorH,
  ResistorV,
  VoltageSourceV,
} from './circuit/CircuitSymbols';

interface CircuitDiagramProps {
  spec: CircuitDiagramSpec;
  className?: string;
}

const { wire: WIRE, blue: BLUE, emerald: EMERALD, amber: AMBER, subtle: SUBTLE, ink: INK } =
  CIRCUIT_COLORS;

interface StackedSourceLabelProps {
  x: number;
  y: number;
  anchor: 'start' | 'end' | 'middle';
  text: string;
  defaultName?: string;
  color?: string;
}

const StackedSourceLabel: React.FC<StackedSourceLabelProps> = ({
  x,
  y,
  anchor,
  text,
  defaultName,
  color = INK,
}) => {
  const eqIndex = text.indexOf('=');
  if (eqIndex !== -1) {
    const name = text.slice(0, eqIndex).trim();
    const value = text.slice(eqIndex + 1).trim();
    return (
      <g>
        <Label x={x} y={y - 7} anchor={anchor} text={name} color={SUBTLE} size={11.5} />
        <Label x={x} y={y + 9} anchor={anchor} text={value} color={color} size={13} />
      </g>
    );
  }
  if (defaultName) {
    return (
      <g>
        <Label x={x} y={y - 7} anchor={anchor} text={defaultName} color={SUBTLE} size={11.5} />
        <Label x={x} y={y + 9} anchor={anchor} text={text} color={color} size={13} />
      </g>
    );
  }
  return <Label x={x} y={y} anchor={anchor} text={text} color={color} />;
};

export const CircuitDiagram: React.FC<CircuitDiagramProps> = ({ spec, className = '' }) => {
  const patternId = useId();
  const zoomPatternId = useId();
  const [imageError, setImageError] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  useBodyScrollLock(zoomOpen);

  const customSrc = spec.type === 'custom-image' ? spec.src : null;

  useEffect(() => {
    setImageError(false);
  }, [customSrc]);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen]);

  if (spec.type === 'custom-image') {
    return (
      <>
        <figure
          className={`relative w-full rounded-[20px] bg-[#F7F9F5] border-2 border-[#E5E7EB] p-3 sm:p-4 ${className}`}
        >
          {imageError ? (
            <div className="w-full max-w-md mx-auto min-h-[180px] rounded-2xl bg-[#EEF4E8]/70 border-2 border-dashed border-[#DAE7CC] flex flex-col items-center justify-center gap-2 px-4 py-6 text-center">
              <ImageOff className="w-7 h-7 text-[#6F7B64]" />
              <p className="text-sm font-bold text-[#171E12]">
                No se encontró el diagrama personalizado
              </p>
              <p className="text-xs text-[#3F4A36] font-mono break-all">{spec.src}</p>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Ampliar diagrama"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-xl bg-white/95 hover:bg-[#EEF4E8] text-[#3F4A36] border-2 border-[#E5E7EB] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <img
                src={spec.src}
                alt={spec.alt}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                onClick={() => setZoomOpen(true)}
                className="w-full h-auto max-w-md mx-auto block rounded-2xl bg-white cursor-zoom-in"
              />
            </>
          )}
          {spec.caption && (
            <figcaption className="mt-2.5 text-center text-xs text-[#3F4A36] font-medium">
              {spec.caption}
            </figcaption>
          )}
        </figure>

        <AnimatePresence>
          {zoomOpen && !imageError && (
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
                <img
                  src={spec.src}
                  alt={spec.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[75vh] object-contain mx-auto rounded-2xl bg-[#F7F9F5]"
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </>
    );
  }

  const renderSvg = (pid: string, enlarged = false) => (
    <svg
      viewBox="0 0 440 240"
      className={
        enlarged
          ? 'w-full h-auto max-h-[75vh] mx-auto block select-none'
          : 'w-full h-auto max-w-md mx-auto block select-none cursor-zoom-in'
      }
      role="img"
      aria-label="Diagrama esquemático de circuito eléctrico en corriente directa"
      onClick={!enlarged ? () => setZoomOpen(true) : undefined}
    >
      <defs>
        <pattern id={pid} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.85" fill="#C7D3BA" opacity="0.7" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="440" height="240" rx="14" fill={`url(#${pid})`} />

        {spec.type === 'simple-loop' && (
          <g>
            <path
              d="M 110 100 L 110 56 L 330 56 L 330 92 M 330 148 L 330 192 L 110 192 L 110 142"
              fill="none"
              stroke={WIRE}
              strokeWidth={2.4}
              strokeLinejoin="round"
            />
            <VoltageSourceV
              cx={110}
              cy={121}
              stroke={spec.highlightPart === 'source' ? BLUE : WIRE}
              fill={spec.highlightPart === 'source' ? '#EFF6FF' : '#FFFFFF'}
            />
            <ResistorV
              cx={330}
              cy={120}
              stroke={spec.highlightPart === 'resistor' ? BLUE : WIRE}
            />
            <Label
              x={76}
              y={125}
              anchor="end"
              text={spec.voltageLabel}
              color={spec.highlightPart === 'source' ? BLUE : INK}
            />
            <Label
              x={354}
              y={125}
              anchor="start"
              text={spec.resistorLabel}
              color={spec.highlightPart === 'resistor' ? BLUE : INK}
            />
            {spec.currentLabel && (
              <g>
                <line
                  x1={182}
                  y1={56}
                  x2={252}
                  y2={56}
                  stroke={spec.highlightPart === 'current' ? BLUE : EMERALD}
                  strokeWidth={3}
                />
                <ArrowHead
                  x={252}
                  y={56}
                  dir="right"
                  color={spec.highlightPart === 'current' ? BLUE : EMERALD}
                />
                <Label
                  x={220}
                  y={42}
                  text={spec.currentLabel}
                  color={spec.highlightPart === 'current' ? BLUE : EMERALD}
                />
              </g>
            )}
            {spec.topNote && (
              <Label x={220} y={218} text={spec.topNote} color={SUBTLE} size={12.5} weight={500} />
            )}
          </g>
        )}

        {spec.type === 'series-3' && (
          <g>
            <path
              d="M 80 100 L 80 56 L 138 56 M 194 56 L 248 56 M 304 56 L 356 56 L 356 96 M 356 152 L 356 196 L 80 196 L 80 142"
              fill="none"
              stroke={WIRE}
              strokeWidth={2.4}
              strokeLinejoin="round"
            />
            <VoltageSourceV cx={80} cy={121} />
            <ResistorH cx={166} cy={56} />
            <ResistorH cx={276} cy={56} />
            <ResistorV cx={356} cy={124} />

            <StackedSourceLabel x={50} y={125} anchor="end" text={spec.voltageLabel} />
            <Label x={166} y={36} text={`R1 = ${spec.r1}`} color={BLUE} size={12.5} />
            <Label x={276} y={36} text={`R2 = ${spec.r2}`} color={BLUE} size={12.5} />
            <Label x={374} y={128} anchor="start" text={`R3 = ${spec.r3}`} color={BLUE} size={12.5} />

            {spec.currentLabel && (
              <g>
                <ArrowHead x={115} y={56} dir="right" color={EMERALD} />
                <Label x={112} y={42} text={spec.currentLabel} color={EMERALD} size={12.5} />
              </g>
            )}
          </g>
        )}

        {spec.type === 'parallel-2' && (
          <g>
            <path
              d="M 88 100 L 88 54 L 340 54 L 340 94 M 340 150 L 340 194 L 88 194 L 88 142"
              fill="none"
              stroke={WIRE}
              strokeWidth={2.4}
              strokeLinejoin="round"
            />
            <line x1={220} y1={54} x2={220} y2={94} stroke={WIRE} strokeWidth={2.4} />
            <line x1={220} y1={150} x2={220} y2={194} stroke={WIRE} strokeWidth={2.4} />
            <circle cx={220} cy={54} r={4} fill={WIRE} />
            <circle cx={220} cy={194} r={4} fill={WIRE} />

            <VoltageSourceV cx={88} cy={121} />
            <ResistorV cx={220} cy={122} stroke={BLUE} />
            <ResistorV cx={340} cy={122} stroke={BLUE} />

            <StackedSourceLabel x={58} y={125} anchor="end" text={spec.voltageLabel} />
            <Label x={242} y={120} anchor="start" text="R1" color={SUBTLE} size={12} />
            <Label x={242} y={136} anchor="start" text={spec.r1} color={BLUE} size={13} />
            <Label x={362} y={120} anchor="start" text="R2" color={SUBTLE} size={12} />
            <Label x={362} y={136} anchor="start" text={spec.r2} color={BLUE} size={13} />

            {spec.currentLabel && (
              <g>
                <ArrowHead x={156} y={54} dir="right" color={EMERALD} />
                <Label x={154} y={38} text={spec.currentLabel} color={EMERALD} />
              </g>
            )}
          </g>
        )}

        {spec.type === 'series-parallel' && (
          <g>
            <path
              d="M 76 100 L 76 54 L 122 54 M 178 54 L 352 54 L 352 96 M 352 152 L 352 194 L 76 194 L 76 142"
              fill="none"
              stroke={WIRE}
              strokeWidth={2.4}
              strokeLinejoin="round"
            />
            <line x1={246} y1={54} x2={246} y2={96} stroke={WIRE} strokeWidth={2.4} />
            <line x1={246} y1={152} x2={246} y2={194} stroke={WIRE} strokeWidth={2.4} />
            <circle cx={246} cy={54} r={4} fill={WIRE} />
            <circle cx={246} cy={194} r={4} fill={WIRE} />

            <VoltageSourceV cx={76} cy={121} />
            <ResistorH cx={150} cy={54} />
            <ResistorV cx={246} cy={124} stroke={BLUE} />
            <ResistorV cx={352} cy={124} stroke={BLUE} />

            <StackedSourceLabel x={48} y={125} anchor="end" text={spec.voltageLabel} />
            <Label x={150} y={34} text={`R1=${spec.r1}`} size={12.5} />
            <Label x={264} y={120} anchor="start" text="R2" color={SUBTLE} size={11.5} />
            <Label x={264} y={136} anchor="start" text={spec.r2} color={BLUE} size={12.5} />
            <Label x={370} y={120} anchor="start" text="R3" color={SUBTLE} size={11.5} />
            <Label x={370} y={136} anchor="start" text={spec.r3} color={BLUE} size={12.5} />

            {spec.currentLabel && (
              <g>
                <ArrowHead x={104} y={54} dir="right" color={EMERALD} />
                <Label x={100} y={40} text={spec.currentLabel} color={EMERALD} size={12.5} />
              </g>
            )}
          </g>
        )}

        {spec.type === 'voltage-divider' && (
          <g>
            <path
              d="M 106 100 L 106 40 L 258 40 L 258 58 M 258 114 L 258 134 M 258 190 L 258 206 L 106 206 L 106 142"
              fill="none"
              stroke={WIRE}
              strokeWidth={2.4}
              strokeLinejoin="round"
            />
            <VoltageSourceV cx={106} cy={121} />
            <ResistorV cx={258} cy={86} stroke={spec.highlightResistor === 'r1' ? BLUE : WIRE} />
            <ResistorV cx={258} cy={162} stroke={spec.highlightResistor === 'r2' ? BLUE : WIRE} />

            {spec.highlightResistor === 'r2' && (
              <g>
                <line x1={258} y1={124} x2={316} y2={124} stroke={BLUE} strokeWidth={1.8} strokeDasharray="4 3" />
                <line x1={258} y1={206} x2={316} y2={206} stroke={BLUE} strokeWidth={1.8} strokeDasharray="4 3" />
                <circle cx={258} cy={124} r={3.5} fill={BLUE} />
                <circle cx={258} cy={206} r={3.5} fill={BLUE} />
                <circle cx={318} cy={124} r={3.5} fill="#FFFFFF" stroke={BLUE} strokeWidth={2} />
                <circle cx={318} cy={206} r={3.5} fill="#FFFFFF" stroke={BLUE} strokeWidth={2} />
                <Label x={330} y={142} anchor="start" text="+" color={BLUE} size={13} />
                <Label x={330} y={170} anchor="start" text={spec.v2Label || 'V2 = ?'} color={BLUE} size={14} />
                <Label x={330} y={198} anchor="start" text="−" color={BLUE} size={13} />
              </g>
            )}

            {spec.highlightResistor === 'r1' && (
              <g>
                <line x1={258} y1={40} x2={316} y2={40} stroke={BLUE} strokeWidth={1.8} strokeDasharray="4 3" />
                <line x1={258} y1={124} x2={316} y2={124} stroke={BLUE} strokeWidth={1.8} strokeDasharray="4 3" />
                <circle cx={258} cy={40} r={3.5} fill={BLUE} />
                <circle cx={258} cy={124} r={3.5} fill={BLUE} />
                <circle cx={318} cy={40} r={3.5} fill="#FFFFFF" stroke={BLUE} strokeWidth={2} />
                <circle cx={318} cy={124} r={3.5} fill="#FFFFFF" stroke={BLUE} strokeWidth={2} />
                <Label x={330} y={60} anchor="start" text="+" color={BLUE} size={13} />
                <Label x={330} y={88} anchor="start" text={spec.v1Label || 'V1 = ?'} color={BLUE} size={14} />
                <Label x={330} y={116} anchor="start" text="−" color={BLUE} size={13} />
              </g>
            )}

            <StackedSourceLabel
              x={76}
              y={125}
              anchor="end"
              text={spec.vs}
              defaultName="VT"
            />
            <Label
              x={236}
              y={90}
              anchor="end"
              text={`R1 = ${spec.r1}`}
              color={spec.highlightResistor === 'r1' ? BLUE : INK}
              size={12.5}
            />
            <Label
              x={236}
              y={166}
              anchor="end"
              text={`R2 = ${spec.r2}`}
              color={spec.highlightResistor === 'r2' ? BLUE : INK}
              size={12.5}
            />
          </g>
        )}

        {spec.type === 'current-divider' && (
          <g>
            <path
              d="M 92 100 L 92 52 L 344 52 L 344 96 M 344 152 L 344 196 L 92 196 L 92 142"
              fill="none"
              stroke={WIRE}
              strokeWidth={2.4}
              strokeLinejoin="round"
            />
            <line x1={226} y1={52} x2={226} y2={96} stroke={WIRE} strokeWidth={2.4} />
            <line x1={226} y1={152} x2={226} y2={196} stroke={WIRE} strokeWidth={2.4} />
            <circle cx={226} cy={52} r={4} fill={WIRE} />
            <circle cx={226} cy={196} r={4} fill={WIRE} />

            <CurrentSourceV cx={92} cy={121} direction="up" stroke={BLUE} />
            <ResistorV cx={226} cy={124} stroke={spec.highlightBranch === 'r1' ? BLUE : WIRE} />
            <ResistorV cx={344} cy={124} stroke={spec.highlightBranch === 'r2' ? BLUE : WIRE} />

            <ArrowHead x={156} y={52} dir="right" color={BLUE} />
            <Label x={156} y={36} text={`IT = ${spec.it}`} color={BLUE} size={13} />

            <ArrowHead
              x={226}
              y={76}
              dir="down"
              color={spec.highlightBranch === 'r1' ? EMERALD : SUBTLE}
            />
            <Label
              x={242}
              y={78}
              anchor="start"
              text={spec.i1Label || 'I1'}
              color={spec.highlightBranch === 'r1' ? EMERALD : SUBTLE}
              size={12.5}
            />
            <ArrowHead
              x={344}
              y={76}
              dir="down"
              color={spec.highlightBranch === 'r2' ? EMERALD : SUBTLE}
            />
            <Label
              x={360}
              y={78}
              anchor="start"
              text={spec.i2Label || 'I2'}
              color={spec.highlightBranch === 'r2' ? EMERALD : SUBTLE}
              size={12.5}
            />

            <Label x={64} y={125} anchor="end" text={spec.it} color={BLUE} />
            <Label x={246} y={128} anchor="start" text={`R1=${spec.r1}`} size={12.5} />
            <Label x={364} y={128} anchor="start" text={`R2=${spec.r2}`} size={12.5} />
          </g>
        )}

        {spec.type === 'kcl-node' && (
          <g>
            <line x1={76} y1={62} x2={220} y2={120} stroke={BLUE} strokeWidth={2.8} />
            <polygon points="164,97 148,96 153,86" fill={BLUE} />
            <Label x={112} y={52} text={spec.in1} color={BLUE} />

            <line x1={76} y1={178} x2={220} y2={120} stroke={BLUE} strokeWidth={2.8} />
            <polygon points="164,143 153,154 148,144" fill={BLUE} />
            <Label x={112} y={196} text={spec.in2} color={BLUE} />

            <line x1={220} y1={120} x2={364} y2={62} stroke={EMERALD} strokeWidth={2.8} />
            <polygon points="310,84 294,85 299,95" fill={EMERALD} />
            <Label x={328} y={52} text={spec.out1} color={EMERALD} />

            <line x1={220} y1={120} x2={364} y2={178} stroke={AMBER} strokeWidth={2.8} />
            <polygon points="310,156 299,145 294,155" fill={AMBER} />
            <Label x={328} y={196} text={spec.out2} color={AMBER} />

            <circle cx={220} cy={120} r={10} fill={INK} stroke="#FFFFFF" strokeWidth={3} />
            <Label x={220} y={154} text={spec.nodeLabel} color={INK} size={13} />
            <Label x={122} y={124} text="Entran" color={BLUE} size={11.5} weight={500} />
            <Label x={318} y={124} text="Salen" color={EMERALD} size={11.5} weight={500} />
          </g>
        )}

        {spec.type === 'kvl-loop' && (
          <g>
            <path
              d="M 88 100 L 88 52 L 188 52 M 244 52 L 348 52 L 348 94 M 348 150 L 348 192 L 244 192 M 188 192 L 88 192 L 88 142"
              fill="none"
              stroke={WIRE}
              strokeWidth={2.4}
              strokeLinejoin="round"
            />
            <VoltageSourceV cx={88} cy={121} />
            <ResistorH cx={216} cy={52} />
            <ResistorV cx={348} cy={122} />
            <ResistorH cx={216} cy={192} stroke={spec.highlightV3 ? BLUE : WIRE} />

            <Label x={178} y={38} text="+" color={SUBTLE} size={12} />
            <Label x={254} y={38} text="−" color={SUBTLE} size={12} />
            <Label x={216} y={34} text={`V1 = ${spec.v1}`} size={12.5} />
            <Label x={216} y={73} text="R1" color={SUBTLE} size={11} />

            <Label x={368} y={96} anchor="start" text="+" color={SUBTLE} size={12} />
            <Label x={368} y={154} anchor="start" text="−" color={SUBTLE} size={12} />
            <Label x={370} y={126} anchor="start" text={`V2=${spec.v2}`} size={12.5} />
            <Label x={326} y={126} anchor="end" text="R2" color={SUBTLE} size={11} />

            <Label x={254} y={214} text="+" color={spec.highlightV3 ? BLUE : SUBTLE} size={12} />
            <Label x={178} y={214} text="−" color={spec.highlightV3 ? BLUE : SUBTLE} size={12} />
            <Label
              x={216}
              y={220}
              text={spec.v3.includes('=') ? spec.v3 : `V3 = ${spec.v3}`}
              color={spec.highlightV3 ? BLUE : INK}
              size={13}
            />
            <Label x={216} y={175} text="R3" color={SUBTLE} size={11} />

            <StackedSourceLabel x={58} y={125} anchor="end" text={spec.vs} defaultName="VT" />

            <path
              d="M 192 114 A 24 24 0 1 1 214 144"
              fill="none"
              stroke={EMERALD}
              strokeWidth={1.8}
              strokeDasharray="4 3"
            />
            <ArrowHead x={216} y={144} dir="left" color={EMERALD} />
            <Label x={216} y={124} text="LVK" color={EMERALD} size={11.5} />
          </g>
        )}

        {spec.type === 'kvl-two-sources' && (
          <g>
            <path
              d="M 90 100 L 90 54 L 188 54 M 244 54 L 350 54 L 350 100 M 350 142 L 350 192 L 244 192 M 188 192 L 90 192 L 90 142"
              fill="none"
              stroke={WIRE}
              strokeWidth={2.4}
              strokeLinejoin="round"
            />
            <VoltageSourceV cx={90} cy={121} topPositive stroke={BLUE} fill="#EFF6FF" />
            <VoltageSourceV cx={350} cy={121} topPositive stroke={AMBER} fill="#FFFBEB" />
            <ResistorH cx={216} cy={54} />
            <ResistorH cx={216} cy={192} />

            <Label x={60} y={118} anchor="end" text="Vs1" color={SUBTLE} size={11.5} />
            <Label x={60} y={134} anchor="end" text={spec.vs1} color={BLUE} size={13} />

            <Label x={380} y={118} anchor="start" text="Vs2" color={SUBTLE} size={11.5} />
            <Label x={380} y={134} anchor="start" text={spec.vs2} color={AMBER} size={13} />

            <Label x={216} y={35} text={`R1 = ${spec.r1}`} size={13} />
            <Label x={216} y={218} text={`R2 = ${spec.r2}`} size={13} />

            <path
              d="M 190 116 A 26 26 0 1 1 214 148"
              fill="none"
              stroke={EMERALD}
              strokeWidth={2.2}
            />
            <ArrowHead x={216} y={148} dir="left" color={EMERALD} />
            <Label x={216} y={125} text={spec.currentLabel} color={EMERALD} size={13} />
          </g>
        )}

        {spec.type === 'nodal-single' && (
          <g>
            <line
              x1={spec.vs ? 74 : 120}
              y1={186}
              x2={spec.isLabel ? 346 : 220}
              y2={186}
              stroke={WIRE}
              strokeWidth={2.4}
            />
            <GroundSymbol cx={220} cy={186} stroke={spec.showGndHighlight ? EMERALD : WIRE} />
            <Label
              x={244}
              y={214}
              anchor="start"
              text="GND (0 V)"
              color={spec.showGndHighlight ? EMERALD : SUBTLE}
              size={11.5}
            />

            {spec.vs ? (
              <g>
                <line x1={74} y1={186} x2={74} y2={142} stroke={WIRE} strokeWidth={2.4} />
                <line x1={74} y1={100} x2={74} y2={62} stroke={WIRE} strokeWidth={2.4} />
                <line x1={74} y1={62} x2={120} y2={62} stroke={WIRE} strokeWidth={2.4} />
                <line x1={176} y1={62} x2={220} y2={62} stroke={WIRE} strokeWidth={2.4} />
                <VoltageSourceV cx={74} cy={121} />
                <ResistorH cx={148} cy={62} />
                <StackedSourceLabel x={46} y={125} anchor="end" text={spec.vs} defaultName="V1" />
                <Label x={148} y={42} text={`R1=${spec.r1}`} size={12.5} />
              </g>
            ) : (
              <g>
                <line x1={120} y1={62} x2={220} y2={62} stroke={WIRE} strokeWidth={2.4} />
                <line x1={120} y1={62} x2={120} y2={94} stroke={WIRE} strokeWidth={2.4} />
                <line x1={120} y1={150} x2={120} y2={186} stroke={WIRE} strokeWidth={2.4} />
                <ResistorV cx={120} cy={122} />
                <Label x={96} y={126} anchor="end" text={`R1=${spec.r1}`} size={12.5} />
              </g>
            )}

            <line x1={220} y1={62} x2={220} y2={94} stroke={WIRE} strokeWidth={2.4} />
            <line x1={220} y1={150} x2={220} y2={186} stroke={WIRE} strokeWidth={2.4} />
            <ResistorV cx={220} cy={122} />
            <Label x={240} y={126} anchor="start" text={`R2=${spec.r2}`} size={12.5} />

            {spec.isLabel && (
              <g>
                <line x1={220} y1={62} x2={346} y2={62} stroke={WIRE} strokeWidth={2.4} />
                <line x1={346} y1={62} x2={346} y2={100} stroke={WIRE} strokeWidth={2.4} />
                <line x1={346} y1={142} x2={346} y2={186} stroke={WIRE} strokeWidth={2.4} />
                <CurrentSourceV cx={346} cy={121} direction="up" stroke={BLUE} />
                <ArrowHead x={286} y={62} dir="left" color={BLUE} />
                <Label x={374} y={125} anchor="start" text={spec.isLabel} color={BLUE} />
              </g>
            )}

            <circle cx={220} cy={62} r={6} fill={BLUE} stroke="#FFFFFF" strokeWidth={2.5} />
            <Label x={220} y={40} text={spec.nodeLabel} color={BLUE} size={14} />
          </g>
        )}

        {spec.type === 'mesh-two' && (
          <g>
            <path
              d="M 76 100 L 76 52 L 122 52 M 178 52 L 266 52 M 322 52 L 364 52 L 364 192 L 76 192 L 76 142"
              fill="none"
              stroke={WIRE}
              strokeWidth={2.4}
              strokeLinejoin="round"
            />
            <line x1={220} y1={52} x2={220} y2={94} stroke={WIRE} strokeWidth={2.4} />
            <line x1={220} y1={150} x2={220} y2={192} stroke={WIRE} strokeWidth={2.4} />
            <circle cx={220} cy={52} r={4} fill={WIRE} />
            <circle cx={220} cy={192} r={4} fill={WIRE} />

            <VoltageSourceV cx={76} cy={121} />
            <ResistorH cx={150} cy={52} />
            <ResistorV cx={220} cy={122} stroke={AMBER} />
            <ResistorH cx={294} cy={52} />

            <StackedSourceLabel x={46} y={125} anchor="end" text={spec.v1} defaultName="V1" />
            <Label x={150} y={32} text={`R1=${spec.r1}`} size={12.5} />
            <Label x={240} y={118} anchor="start" text="R3" color={AMBER} size={11.5} />
            <Label x={240} y={134} anchor="start" text={spec.r3} color={AMBER} size={12.5} />
            <Label x={294} y={32} text={`R2=${spec.r2}`} size={12.5} />

            <path
              d="M 128 118 A 22 22 0 1 1 148 144"
              fill="none"
              stroke={BLUE}
              strokeWidth={2}
            />
            <ArrowHead x={150} y={144} dir="left" color={BLUE} />
            <Label x={150} y={125} text={spec.i1Label} color={BLUE} size={12.5} />

            <path
              d="M 284 118 A 22 22 0 1 1 304 144"
              fill="none"
              stroke={EMERALD}
              strokeWidth={2}
            />
            <ArrowHead x={306} y={144} dir="left" color={EMERALD} />
            <Label x={306} y={125} text={spec.i2Label} color={EMERALD} size={12.5} />
          </g>
        )}

        {spec.type === 'nodal-two-sources' && (
          <g>
            <line x1={74} y1={186} x2={366} y2={186} stroke={WIRE} strokeWidth={2.4} />
            <GroundSymbol cx={220} cy={186} />
            <Label x={244} y={214} anchor="start" text="GND (0 V)" color={SUBTLE} size={11.5} />

            <path
              d="M 74 186 L 74 142 M 74 100 L 74 62 L 118 62 M 174 62 L 220 62"
              fill="none"
              stroke={WIRE}
              strokeWidth={2.4}
            />
            <VoltageSourceV cx={74} cy={121} stroke={BLUE} fill="#EFF6FF" />
            <ResistorH cx={146} cy={62} />
            <StackedSourceLabel
              x={46}
              y={125}
              anchor="end"
              text={spec.v1}
              defaultName="V1"
              color={BLUE}
            />
            <Label x={146} y={42} text={`R1=${spec.r1}`} size={12.5} />

            <line x1={220} y1={62} x2={220} y2={94} stroke={WIRE} strokeWidth={2.4} />
            <line x1={220} y1={150} x2={220} y2={186} stroke={WIRE} strokeWidth={2.4} />
            <ResistorV cx={220} cy={122} />
            <Label x={240} y={126} anchor="start" text={`R3=${spec.r3}`} size={12.5} />

            <path
              d="M 220 62 L 266 62 M 322 62 L 366 62 L 366 100 M 366 142 L 366 186"
              fill="none"
              stroke={WIRE}
              strokeWidth={2.4}
            />
            <VoltageSourceV cx={366} cy={121} stroke={AMBER} fill="#FFFBEB" />
            <ResistorH cx={294} cy={62} />
            <StackedSourceLabel
              x={394}
              y={125}
              anchor="start"
              text={spec.v2}
              defaultName="V2"
              color={AMBER}
            />
            <Label x={294} y={42} text={`R2=${spec.r2}`} size={12.5} />

            <circle cx={220} cy={62} r={6} fill={BLUE} stroke="#FFFFFF" strokeWidth={2.5} />
            <Label x={220} y={36} text={spec.nodeLabel} color={BLUE} size={14} />
          </g>
        )}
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
