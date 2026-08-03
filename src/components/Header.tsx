import React from 'react';
import { NavTab, SHSProgrammeId } from '../types';
import {
  Compass,
  BookOpen,
  Briefcase,
  School,
  HelpCircle,
  GraduationCap,
  Sparkles,
  RotateCcw,
} from 'lucide-react';

interface HeaderProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  hasQuizResult: boolean;
  recommendedProgrammeId?: SHSProgrammeId;
  onResetQuiz: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  hasQuizResult,
  recommendedProgrammeId,
  onResetQuiz,
}) => {
  const navItems: {
    id: NavTab;
    label: string;
    icon: React.ReactNode;
    badge?: string;
  }[] = [
    {
      id: 'quiz',
      label: 'Find My Course',
      icon: <Compass className="w-4 h-4" />,
      badge: hasQuizResult ? 'Result Ready' : 'Quiz',
    },
    {
      id: 'explore',
      label: 'Explore Courses',
      icon: <BookOpen className="w-4 h-4" />,
      badge: '7 Programmes',
    },
    {
      id: 'careers',
      label: 'Career Guide',
      icon: <Briefcase className="w-4 h-4" />,
      badge: 'Uni Cut-offs',
    },
    {
      id: 'schools',
      label: 'Schools Directory',
      icon: <School className="w-4 h-4" />,
      badge: 'Cat A, B, C',
    },
    {
      id: 'tips',
      label: 'Guidance Tips',
      icon: <HelpCircle className="w-4 h-4" />,
      badge: 'CSSPS & BECE',
    },
  ];

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 shadow-xs sticky top-0 z-40">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Logo & Title */}
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-slate-800 flex items-center justify-center border border-slate-700 shadow-xs">
              <GraduationCap className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  Ghana • BECE to SHS
                </span>
                <span className="text-xs font-medium text-emerald-400 flex items-center gap-1">
                  ★ CSSPS & WAEC Aligned
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-0.5 flex items-center gap-2">
                SHS COURSE ADVISOR GHANA
              </h1>
            </div>
          </div>

          {/* Quick status & reset button */}
          <div className="flex items-center gap-2 self-end sm:self-center">
            {hasQuizResult && (
              <button
                onClick={() => {
                  onSelectTab('quiz');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors"
                title="View your recommended programme"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>Recommended: {recommendedProgrammeId?.replace('-', ' ').toUpperCase()}</span>
              </button>
            )}
            <button
              onClick={onResetQuiz}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
              title="Restart questionnaire"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Quiz</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs - Exactly matching the 5 requested buttons */}
        <nav className="flex items-center gap-1.5 overflow-x-auto pb-3 pt-1 scrollbar-none border-t border-slate-800">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-xs font-semibold border border-white'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/80 border border-transparent'
                }`}
              >
                {item.icon}
                <span>[ {item.label} ]</span>
                {item.badge && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                      isActive
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
