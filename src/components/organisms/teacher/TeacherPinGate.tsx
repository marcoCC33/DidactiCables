import React from 'react';
import { AlertCircle, KeyRound } from 'lucide-react';
import { Button } from '../../atoms';

interface TeacherPinGateProps {
  pin: string;
  pinError: boolean;
  pinInputRef: React.RefObject<HTMLInputElement | null>;
  onPinChange: (digits: string) => void;
  onCancel: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const TeacherPinGate: React.FC<TeacherPinGateProps> = ({
  pin,
  pinError,
  pinInputRef,
  onPinChange,
  onCancel,
  onSubmit,
}) => {
  return (
    <form onSubmit={onSubmit} className="p-6 sm:p-8 space-y-5">
      <div className="space-y-1.5">
        <label
          htmlFor="teacher-pin-input"
          className="block font-display text-sm font-extrabold text-[#171E12]"
        >
          Ingresa el PIN de acceso
        </label>
        <p className="text-xs text-[#6F7B64]">
          Introduce el código numérico de 4 dígitos para consultar el solucionario completo.
        </p>
      </div>

      <div className="relative">
        <KeyRound className="w-4 h-4 text-[#6F7B64] absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          ref={pinInputRef}
          id="teacher-pin-input"
          type="password"
          inputMode="numeric"
          maxLength={4}
          value={pin}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
            onPinChange(digits);
          }}
          placeholder="••••"
          className={`w-full pl-11 pr-4 py-3.5 rounded-[16px] border-2 font-mono text-xl font-bold tracking-[0.4em] text-[#171E12] placeholder:tracking-normal focus:outline-none focus:ring-2 transition-all ${
            pinError
              ? 'border-[#FF4B4B] bg-[#FFDFE0]/40 focus:ring-[#FF4B4B]/20'
              : 'border-[#E5E7EB] focus:border-[#1CB0F6] focus:ring-[#1CB0F6]/20'
          }`}
        />
      </div>

      {pinError && (
        <p className="text-xs font-semibold text-[#BA1A1A] flex items-center gap-1.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          PIN incorrecto. Verifica el código de 4 dígitos e inténtalo nuevamente.
        </p>
      )}

      <div className="flex items-center justify-end gap-2.5 pt-2">
        <Button variant="surface" onClick={onCancel} className="px-5 py-2.5 text-sm text-[#3F4A36]">
          Cancelar
        </Button>
        <Button type="submit" disabled={pin.length < 4} className="px-6 py-2.5 text-sm">
          Desbloquear
        </Button>
      </div>
    </form>
  );
};
