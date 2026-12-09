import React from 'react';
import { ArrowLeft, Lock, SearchX } from 'lucide-react';
import { motion } from 'motion/react';
import { Button, Card } from './atoms';
import { Mascota } from './Mascota';

interface ErrorScreenProps {
  code: 403 | 404;
  title: string;
  message: string;
  onGoHome: () => void;
}

export const ErrorScreen: React.FC<ErrorScreenProps> = ({
  code,
  title,
  message,
  onGoHome,
}) => {
  const isForbidden = code === 403;

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="max-w-xl mx-auto px-4 sm:px-6 py-10 sm:py-16"
    >
      <Card as="section" padding="lg" className="text-center space-y-6">
        <div className="flex flex-col items-center space-y-3">
          <Mascota pose="triste" size="md" />

          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono text-xs font-extrabold ${
              isForbidden
                ? 'bg-amber-50 border-amber-200 text-amber-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            {isForbidden ? (
              <Lock className="w-3.5 h-3.5" />
            ) : (
              <SearchX className="w-3.5 h-3.5" />
            )}
            <span>Error {code}</span>
          </span>

          <h1 className="font-display text-2xl sm:text-3xl font-black text-slate-900">
            {title}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            {message}
          </p>
        </div>

        <div className="pt-1">
          <Button variant="green" onClick={onGoHome} className="w-full sm:w-auto">
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al mapa</span>
          </Button>
        </div>
      </Card>
    </motion.main>
  );
};
