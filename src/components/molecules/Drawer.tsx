import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { IconButton } from '../atoms/IconButton';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  eyebrow?: string;
  titleId: string;
  closeLabel: string;
  leading?: React.ReactNode;
  maxWidth?: 'md' | 'lg';
  footer?: React.ReactNode;
  bodyClassName?: string;
  scrollContainerRef?: React.RefObject<HTMLDivElement | null>;
  children: React.ReactNode;
}

const MAX_WIDTH_CLASSES: Record<'md' | 'lg', string> = {
  md: 'max-w-md',
  lg: 'max-w-lg',
};

export const Drawer: React.FC<DrawerProps> = ({
  open,
  onClose,
  title,
  subtitle,
  eyebrow,
  titleId,
  closeLabel,
  leading,
  maxWidth = 'md',
  footer,
  bodyClassName = 'p-6 space-y-6',
  scrollContainerRef,
  children,
}) => {
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#171E12]/35"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
            className={`relative z-10 w-full ${MAX_WIDTH_CLASSES[maxWidth]} bg-white h-full shadow-2xl flex flex-col border-l-2 border-[#E5E7EB]`}
          >
            <div className="px-6 py-5 border-b-2 border-[#E5E7EB] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 min-w-0">
                {leading}
                <div className="min-w-0">
                  {eyebrow && (
                    <p className="font-display text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                      {eyebrow}
                    </p>
                  )}
                  <h2
                    id={titleId}
                    className="font-display text-lg font-extrabold text-[#171E12] truncate"
                  >
                    {title}
                  </h2>
                  {subtitle && <p className="text-xs text-[#6F7B64]">{subtitle}</p>}
                </div>
              </div>

              <IconButton onClick={onClose} aria-label={closeLabel}>
                <X className="w-5 h-5" />
              </IconButton>
            </div>

            <div
              ref={scrollContainerRef}
              className={`relative flex-1 overflow-y-auto ${bodyClassName}`}
            >
              {children}
            </div>

            {footer && (
              <div className="p-4 border-t-2 border-[#E5E7EB] bg-[#F7F9F5]">{footer}</div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
