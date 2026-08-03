import React, { useState } from 'react';
import {
  RecentlyViewedItem,
  RecentlyViewedType,
  SHSProgrammeId,
} from '../types';
import {
  History,
  BookOpen,
  School,
  Clock,
  ArrowRight,
  Trash2,
  X,
  Sparkles,
  ChevronUp,
} from 'lucide-react';

interface RecentlyViewedBarProps {
  items: RecentlyViewedItem[];
  onSelectProgramme: (id: SHSProgrammeId) => void;
  onSelectSchool: (schoolId: string) => void;
  onClearAll: () => void;
  onRemoveItem: (id: string, type: RecentlyViewedType) => void;
}

export const RecentlyViewedBar: React.FC<RecentlyViewedBarProps> = ({
  items,
  onSelectProgramme,
  onSelectSchool,
  onClearAll,
  onRemoveItem,
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [filterType, setFilterType] = useState<'all' | RecentlyViewedType>(
    'all'
  );

  if (items.length === 0) {
    return null;
  }

  const formatTimeAgo = (timestamp: number): string => {
    const diffSec = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
    if (diffSec < 60) return 'Just now';
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHours = Math.floor(diffMin / 60);
    return `${diffHours}h ago`;
  };

  const filteredItems =
    filterType === 'all'
      ? items
      : items.filter((item) => item.type === filterType);

  const handleRevisit = (item: RecentlyViewedItem) => {
    setIsDrawerOpen(false);
    if (item.type === 'programme') {
      onSelectProgramme(item.id as SHSProgrammeId);
    } else {
      onSelectSchool(item.id);
    }
  };

  return (
    <>
      {/* 1. Persistent Session Footer Section right above dark page footer */}
      <section
        id="recently-viewed-footer-section"
        className="bg-slate-900 text-white border-t border-slate-800 py-8 px-4 sm:px-6 lg:px-8 no-print"
      >
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center font-bold">
                <History className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                  <span>Recently Viewed This Session</span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-800 text-emerald-400 text-xs font-semibold">
                    {items.length} {items.length === 1 ? 'item' : 'items'}
                  </span>
                </h3>
                <p className="text-xs text-slate-400">
                  Quickly revisit SHS programmes or secondary schools you inspected earlier.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsDrawerOpen(true)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors flex items-center gap-1.5"
              >
                <span>View Full List</span>
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onClearAll}
                className="text-xs font-semibold text-slate-400 hover:text-red-400 transition-colors flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear History</span>
              </button>
            </div>
          </div>

          {/* Horizontal scrollable / grid cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            {items.slice(0, 4).map((item) => (
              <div
                key={`${item.type}-${item.id}`}
                onClick={() => handleRevisit(item)}
                className="group relative bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-emerald-500/50 rounded-xl p-3.5 cursor-pointer transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${
                        item.type === 'programme'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {item.type === 'programme' ? 'Programme' : 'School'}
                    </span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{formatTimeAgo(item.timestamp)}</span>
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-700/60 flex items-center justify-between text-xs font-semibold text-emerald-400 group-hover:text-emerald-300">
                  <span>Revisit {item.type === 'programme' ? 'Course' : 'School'}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Floating Pill Quick-Access Button (Bottom Right) */}
      <div className="fixed bottom-6 left-6 z-40 no-print">
        <button
          onClick={() => setIsDrawerOpen(true)}
          className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-full shadow-lg border border-slate-700/80 flex items-center gap-2 transition-all hover:scale-105"
        >
          <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-[11px]">
            {items.length}
          </div>
          <span className="text-xs sm:text-sm font-bold">
            Recently Viewed
          </span>
          <ChevronUp className="w-4 h-4 text-slate-400" />
        </button>
      </div>

      {/* 3. Slide-Out Right Drawer Modal for Full History */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-xs no-print animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-250">
            {/* Header */}
            <div className="p-5 border-b border-slate-200 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center">
                  <History className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    Recently Viewed Session History
                  </h3>
                  <p className="text-xs text-slate-400">
                    Your SHS programmes &amp; schools activity
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Filter Pills */}
            <div className="p-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setFilterType('all')}
                  className={`text-xs font-bold px-3 py-1 rounded-lg transition-colors ${
                    filterType === 'all'
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  All ({items.length})
                </button>
                <button
                  onClick={() => setFilterType('programme')}
                  className={`text-xs font-bold px-3 py-1 rounded-lg transition-colors ${
                    filterType === 'programme'
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Programmes (
                  {items.filter((i) => i.type === 'programme').length})
                </button>
                <button
                  onClick={() => setFilterType('school')}
                  className={`text-xs font-bold px-3 py-1 rounded-lg transition-colors ${
                    filterType === 'school'
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Schools ({items.filter((i) => i.type === 'school').length})
                </button>
              </div>

              <button
                onClick={onClearAll}
                className="text-xs font-semibold text-red-600 hover:text-red-700 flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
              {filteredItems.length === 0 ? (
                <div className="py-12 text-center text-slate-500">
                  <History className="w-10 h-10 mx-auto text-slate-300 mb-2" />
                  <p className="text-sm font-bold text-slate-800">
                    No recently viewed items in this filter
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Explore courses or inspect schools to populate your history.
                  </p>
                </div>
              ) : (
                filteredItems.map((item) => (
                  <div
                    key={`${item.type}-${item.id}`}
                    className="group bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl p-3.5 shadow-xs transition-all flex items-center justify-between gap-3"
                  >
                    <div
                      onClick={() => handleRevisit(item)}
                      className="flex-1 cursor-pointer"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${
                            item.type === 'programme'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {item.type === 'programme' ? 'Programme' : 'School'}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {formatTimeAgo(item.timestamp)}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-500">{item.subtitle}</p>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleRevisit(item)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
                      >
                        Revisit
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemoveItem(item.id, item.type);
                        }}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors"
                        title="Remove from history"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer note */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 text-center">
              <p className="text-xs text-slate-500">
                Session tracker helps you compare options before CSSPS school selection.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
