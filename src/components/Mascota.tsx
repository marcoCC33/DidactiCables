import React from 'react';
import { motion } from 'motion/react';

export type MascotaPose =
  | 'bienvenida'
  | 'teoria'
  | 'acierto'
  | 'error'
  | 'animo'
  | 'pista'
  | 'celebracion'
  | 'maestro'
  | 'triste';

export type MascotaSize = 'sm' | 'md' | 'lg';

interface MascotaProps {
  pose: MascotaPose;
  size?: MascotaSize;
  /** Usa `true` en la pantalla de inicio para carga inmediata en lugar de `lazy`. */
  eager?: boolean;
  className?: string;
}

const POSE_MAP: Record<MascotaPose, { src: string; alt: string }> = {
  bienvenida: {
    src: '/mascota/Pet-1.png',
    alt: 'Mascota dando la bienvenida',
  },
  teoria: {
    src: '/mascota/Pet-2.png',
    alt: 'Mascota explicando la teoría',
  },
  acierto: {
    src: '/mascota/Pet-3.png',
    alt: 'Mascota celebrando tu acierto',
  },
  error: {
    src: '/mascota/Pet-4.png',
    alt: 'Mascota acompañándote al revisar la solución',
  },
  animo: {
    src: '/mascota/Pet-5.png',
    alt: 'Mascota dándote ánimos para seguir practicando',
  },
  pista: {
    src: '/mascota/Pet-6.png',
    alt: 'Mascota ofreciéndote una pista',
  },
  celebracion: {
    src: '/mascota/Pet-7.png',
    alt: 'Mascota celebrando tu gran logro',
  },
  maestro: {
    src: '/mascota/Pet-8.png',
    alt: 'Mascota en modo maestro explicando fórmulas y guía docente',
  },
  triste: {
    src: '/mascota/Pet-9.png',
    alt: 'Mascota triste animándote a intentarlo de nuevo',
  },
};

const SIZE_CLASSES: Record<MascotaSize, string> = {
  sm: 'w-20 h-20 sm:w-24 sm:h-24', // 80px móvil / 96px escritorio
  md: 'w-24 h-24 sm:w-32 sm:h-32', // 96px móvil / 128px escritorio
  lg: 'w-36 h-36 sm:w-44 sm:h-44', // 144px móvil / 176px escritorio
};

export const Mascota: React.FC<MascotaProps> = ({
  pose,
  size = 'md',
  eager = false,
  className = '',
}) => {
  const asset = POSE_MAP[pose];

  return (
    <motion.img
      key={pose}
      src={asset.src}
      alt={asset.alt}
      draggable={false}
      loading={eager ? 'eager' : 'lazy'}
      initial={{ opacity: 0, scale: 0.9, y: 6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
      className={`${SIZE_CLASSES[size]} object-contain select-none shrink-0 ${className}`}
    />
  );
};
