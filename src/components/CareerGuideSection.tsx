import React, { useState, useEffect } from 'react';
import { SHSProgrammeId } from '../types';
import { CAREER_PATHS } from '../data/careerGuide';
import { SHS_PROGRAMMES, SHS_PROGRAMME_LIST } from '../data/shsProgrammes';
import {
  Briefcase,
  Search,
  Building2,
  TrendingUp,
  Award,
  School,
  Filter,
} from 'lucide-react';

interface CareerGuideSectionProps {
  initialFilterProgrammeId?: SHSProgrammeId;
  onFindSchoolsForProgramme: (id: SHSProgrammeId) => void;
  onViewProgramme?: (id: SHSProgrammeId) => void;
}

export const CareerGuideSection: React.FC<CareerGuideSectionProps> = ({
  initialFilterProgrammeId,
  onFindSchoolsForProgramme,
  onViewProgramme,
}) => {
  const [selectedProgrammeFilter, setSelectedProgrammeFilter] = useState<
    SHSProgrammeId | 'all'
  >(initialFilterProgrammeId || 'all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    if (selectedProgrammeFilter !== 'all') {
      onViewProgramme?.(selectedProgrammeFilter);
    }
  }, [selectedProgrammeFilter]);

  const filteredCareers = CAREER_PATHS.filter((career) => {
    const matchesProg =
      selectedProgrammeFilter === 'all' ||
      career.programmeIds.includes(selectedProgrammeFilter);

    const q = searchQuery.toLowerCase().trim();
    if (!q) return matchesProg;

    const matchesSearch =
      career.title.toLowerCase().includes(q) ||
      career.description.toLowerCase().includes(q) ||
      career.ghanaianUniversities.some(
        (u) =>
          u.name.toLowerCase().includes(q) ||
          u.programme.toLowerCase().includes(q) ||
          u.acronym.toLowerCase().includes(q)
      ) ||
      career.keySubjectsNeeded.some((s) => s.toLowerCase().includes(q));

    return matchesProg && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-md">
              Ghanaian University Pathways
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Legon • KNUST • UCC • UPSA • UMAT
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-1">
            SHS Programme to University Career Guide
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Discover WASSCE cut-off grades, key elective subjects, and salary prospects in Ghana.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search degree, Legon, KNUST..."
            className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-none transition-all"
          />
        </div>
      </div>

      {/* Filter Tabs by SHS Programme */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setSelectedProgrammeFilter('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
            selectedProgrammeFilter === 'all'
              ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
              : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
          }`}
        >
          All Programmes ({CAREER_PATHS.length})
        </button>

        {SHS_PROGRAMME_LIST.map((prog) => {
          const isSelected = selectedProgrammeFilter === prog.id;
          const count = CAREER_PATHS.filter((c) =>
            c.programmeIds.includes(prog.id)
          ).length;
          return (
            <button
              key={prog.id}
              onClick={() => setSelectedProgrammeFilter(prog.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                isSelected
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              {prog.shortName} ({count})
            </button>
          );
        })}
      </div>

      {/* Career Cards Grid */}
      {filteredCareers.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center">
          <Briefcase className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">
            No careers found matching &ldquo;{searchQuery}&rdquo;
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Try clearing your search query or selecting a different SHS programme tab.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedProgrammeFilter('all');
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCareers.map((career) => {
            const primaryProgId = career.programmeIds[0];
            const primaryProg =
              SHS_PROGRAMMES[primaryProgId] || SHS_PROGRAMMES['general-science'];

            return (
              <div
                key={career.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col justify-between"
              >
                <div>
                  {/* Top tags */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {career.programmeIds.map((pid) => {
                        const p = SHS_PROGRAMMES[pid];
                        if (!p) return null;
                        return (
                          <span
                            key={pid}
                            className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 text-emerald-800"
                          >
                            {p.shortName}
                          </span>
                        );
                      })}
                    </div>

                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                        career.demandTag === 'High Demand'
                          ? 'bg-emerald-100 text-emerald-800'
                          : career.demandTag === 'Steady Growth'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {career.demandTag}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-extrabold text-slate-900">
                    {career.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {career.description}
                  </p>

                  {/* Key subjects needed */}
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Essential WASSCE Subjects:
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {career.keySubjectsNeeded.map((sub, idx) => (
                        <span
                          key={idx}
                          className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Ghanaian Universities & Cut-offs */}
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Ghanaian Universities & Cut-offs:
                    </h4>
                    {career.ghanaianUniversities.map((uni, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3 text-xs"
                      >
                        <div>
                          <div className="font-bold text-slate-800">
                            {uni.name}
                          </div>
                          <div className="text-slate-500 mt-0.5">
                            {uni.programme}
                          </div>
                        </div>
                        {uni.minCutOffGrade && (
                          <div className="shrink-0 text-right">
                            <span className="inline-block px-2 py-0.5 rounded bg-slate-900 text-white font-bold text-[11px]">
                              {uni.minCutOffGrade}
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer: Salary & action */}
                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Estimated Salary (Ghana):
                    </div>
                    <div className="text-xs sm:text-sm font-extrabold text-slate-900 mt-0.5">
                      {career.salaryRangeGhana}
                    </div>
                  </div>

                  <button
                    onClick={() => onFindSchoolsForProgramme(primaryProgId)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-sm transition-colors"
                  >
                    <School className="w-3.5 h-3.5" />
                    <span>Find SHS Schools</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
