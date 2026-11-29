import React from 'react';
import { motion } from 'motion/react';

export type MascotaPose =
  | 'bienvenida'
  | 'teoria'
  | 'acierto'
  | 'error'
  | 'animo'
  | 'pista'
  | 'celebracion';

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
};

const SIZE_CLASSES: Record<MascotaSize, string> = {
  sm: 'w-16', // 64px
  md: 'w-28', // 112px
  lg: 'w-40', // 160px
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
      className={`${SIZE_CLASSES[size]} h-auto object-contain select-none shrink-0 ${className}`}
    />
  );
};
