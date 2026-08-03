import React, { useState } from 'react';
import { GuidanceTipCategory, GuidanceTipItem } from '../types';
import { GUIDANCE_TIPS } from '../data/guidanceTips';
import {
  HelpCircle,
  Lightbulb,
  CheckCircle2,
  BookOpen,
  Users,
  Compass,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export const GuidanceTipsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<
    GuidanceTipCategory | 'all'
  >('all');
  const [expandedId, setExpandedId] = useState<string | null>(
    GUIDANCE_TIPS[0]?.id || null
  );

  const categories: {
    id: GuidanceTipCategory | 'all';
    label: string;
    icon: React.ReactNode;
  }[] = [
    { id: 'all', label: 'All Guidance Articles', icon: <Compass className="w-3.5 h-3.5" /> },
    {
      id: 'cssps-selection',
      label: 'Choosing a Programme & CSSPS',
      icon: <CheckCircle2 className="w-3.5 h-3.5" />,
    },
    {
      id: 'bece-to-shs',
      label: 'Preparing for SHS',
      icon: <BookOpen className="w-3.5 h-3.5" />,
    },
    {
      id: 'shs-study-hacks',
      label: 'Building Study Habits',
      icon: <Lightbulb className="w-3.5 h-3.5" />,
    },
    {
      id: 'parents-corner',
      label: 'Parents Corner',
      icon: <Users className="w-3.5 h-3.5" />,
    },
    {
      id: 'faq',
      label: 'FAQs',
      icon: <HelpCircle className="w-3.5 h-3.5" />,
    },
  ];

  const filteredTips = GUIDANCE_TIPS.filter((tip) => {
    return selectedCategory === 'all' || tip.category === selectedCategory;
  });

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Intro Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-md">
              Ghana Education Service (GES)
            </span>
            <span className="text-xs font-semibold text-slate-500">
              BECE • CSSPS • WASSCE
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-1">
            BECE to SHS Guidance & CSSPS Advice
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Essential tips for students and parents on selecting Category A, B, and C schools and excelling in Form 1.
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                isSelected
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Articles List */}
      <div className="space-y-4">
        {filteredTips.map((tip) => {
          const isExpanded = expandedId === tip.id;
          return (
            <div
              key={tip.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all"
            >
              <button
                onClick={() => toggleExpand(tip.id)}
                className="w-full text-left p-6 flex items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      {tip.category.replace('-', ' ')}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    {tip.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    {tip.summary}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-slate-600" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-600" />
                  )}
                </div>
              </button>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="px-6 pb-6 pt-2 border-t border-slate-100 space-y-4 bg-slate-50/40">
                  <ul className="space-y-2.5">
                    {tip.content.map((point, idx) => (
                      <li
                        key={idx}
                        className="text-xs sm:text-sm text-slate-800 flex items-start gap-2.5 leading-relaxed"
                      >
                        <span className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                          •
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {tip.proTip && (
                    <div className="p-4 rounded-xl bg-amber-50 border border-amber-200/80 flex items-start gap-3 text-amber-950 text-xs sm:text-sm">
                      <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold uppercase tracking-wider text-[11px] text-amber-800 block mb-0.5">
                          Ghana Education Pro Tip:
                        </span>
                        <span className="leading-relaxed">{tip.proTip}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
