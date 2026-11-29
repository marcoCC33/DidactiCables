import React from 'react';
import { BookOpen, Home, Trophy, User } from 'lucide-react';

export type ShellTab = 'home' | 'formulas' | 'achievements' | 'profile';

interface NavProps {
  activeTab: ShellTab;
  onChangeTab: (tab: ShellTab) => void;
}

const NAV_ITEMS: { id: ShellTab; label: string; shortLabel: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'home', label: 'Inicio', shortLabel: 'Inicio', icon: Home },
  { id: 'formulas', label: 'Formulario', shortLabel: 'Fórm.', icon: BookOpen },
  { id: 'achievements', label: 'Logros', shortLabel: 'Logros', icon: Trophy },
  { id: 'profile', label: 'Perfil', shortLabel: 'Perfil', icon: User },
];

export const SideNav: React.FC<NavProps> = ({ activeTab, onChangeTab }) => {
  return (
    <aside className="hidden lg:block sticky top-[76px] self-start">
      <nav aria-label="Navegación principal" className="space-y-1.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-display text-sm font-extrabold transition-colors cursor-pointer min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                isActive
                  ? 'bg-emerald-50 text-emerald-700 border-2 border-emerald-200'
                  : 'text-slate-600 hover:bg-stone-100 hover:text-slate-900 border-2 border-transparent'
              }`}
            >
              <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export const BottomNav: React.FC<NavProps> = ({ activeTab, onChangeTab }) => {
  return (
    <nav
      aria-label="Navegación inferior"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-stone-200 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-4 h-16 max-w-lg mx-auto px-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 rounded-xl my-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                isActive ? 'text-emerald-700 bg-emerald-50/80' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
              <span className="font-display text-[11px] font-extrabold leading-none">
                {item.shortLabel}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
