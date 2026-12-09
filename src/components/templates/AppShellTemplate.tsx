import React from 'react';
import { UserProgress } from '../../types/circuit';
import { BottomNav, ShellTab, SideNav } from '../NavigationShell';
import { RightRail } from '../RightRail';

interface AppShellTemplateProps {
  activeTab: ShellTab;
  progress: UserProgress;
  onChangeTab: (tab: ShellTab) => void;
  onScrollToUnit: (unitId: number) => void;
  children: React.ReactNode;
}

export const AppShellTemplate: React.FC<AppShellTemplateProps> = ({
  activeTab,
  progress,
  onChangeTab,
  onScrollToUnit,
  children,
}) => {
  return (
    <>
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 pt-5 sm:pt-7 pb-10 lg:pb-16 grid grid-cols-1 lg:grid-cols-[200px_minmax(0,560px)_300px] justify-center gap-8 items-start">
        <SideNav activeTab={activeTab} onChangeTab={onChangeTab} />

        <main className="w-full max-w-[560px] mx-auto">{children}</main>

        <RightRail progress={progress} onScrollToUnit={onScrollToUnit} />
      </div>

      <BottomNav activeTab={activeTab} onChangeTab={onChangeTab} />
    </>
  );
};
