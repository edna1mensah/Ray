import React, { useState, useEffect } from 'react';
import { SHSProgrammeId, SHSProgramme } from '../types';
import { SHS_PROGRAMME_LIST } from '../data/shsProgrammes';
import { CAREER_PATHS } from '../data/careerGuide';
import {
  BookOpen,
  Briefcase,
  School,
  Search,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  FlaskConical,
  Palette,
  Utensils,
  Wrench,
  Sprout,
  Award,
  Zap,
  Target,
} from 'lucide-react';

interface ExploreCoursesSectionProps {
  onSelectProgrammeForCareers: (id: SHSProgrammeId) => void;
  onSelectProgrammeForSchools: (id: SHSProgrammeId) => void;
  highlightedProgrammeId?: SHSProgrammeId;
  onViewProgramme?: (id: SHSProgrammeId) => void;
}

export const ExploreCoursesSection: React.FC<ExploreCoursesSectionProps> = ({
  onSelectProgrammeForCareers,
  onSelectProgrammeForSchools,
  highlightedProgrammeId,
  onViewProgramme,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProgrammeId, setSelectedProgrammeId] = useState<SHSProgrammeId>(
    highlightedProgrammeId || 'general-science'
  );

  const filteredProgrammes = SHS_PROGRAMME_LIST.filter((prog) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      prog.title.toLowerCase().includes(query) ||
      prog.description.toLowerCase().includes(query) ||
      prog.electiveSubjects.some((s) => s.toLowerCase().includes(query)) ||
      prog.whyPoints.some((w) => w.toLowerCase().includes(query))
    );
  });

  const selectedProgramme: SHSProgramme =
    SHS_PROGRAMME_LIST.find((p) => p.id === selectedProgrammeId) ||
    SHS_PROGRAMME_LIST[0];

  useEffect(() => {
    onViewProgramme?.(selectedProgramme.id);
  }, [selectedProgramme.id]);

  const matchingCareers = CAREER_PATHS.filter((c) =>
    c.programmeIds.includes(selectedProgramme.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Intro Bar */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-md">
            WAEC / GES Curriculum
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-1">
            Explore All 7 Ghanaian SHS Programmes
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Compare core subjects, elective combinations, and university career pathways in Ghana.
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search subject or career..."
            className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-none transition-all"
          />
        </div>
      </div>

      {/* Main Layout: Left list of programmes, Right detailed view */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column: Programme Tabs */}
        <div className="lg:col-span-4 space-y-2.5">
          {filteredProgrammes.length === 0 ? (
            <div className="bg-white p-6 rounded-xl border border-slate-200 text-center text-slate-500 text-sm">
              No programme matched &ldquo;{searchQuery}&rdquo;
            </div>
          ) : (
            filteredProgrammes.map((prog) => {
              const isSelected = prog.id === selectedProgramme.id;
              const isHighlighted = prog.id === highlightedProgrammeId;
              return (
                <button
                  key={prog.id}
                  onClick={() => setSelectedProgrammeId(prog.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xs font-semibold'
                      : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold tracking-tight text-base">
                        {prog.title}
                      </span>
                      {isHighlighted && (
                        <span className="text-[10px] uppercase font-bold bg-amber-400 text-slate-900 px-1.5 py-0.5 rounded">
                          Your Match
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-xs mt-0.5 line-clamp-1 ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {prog.electiveSubjects.slice(0, 3).join(' • ')}
                    </p>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-white' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })
          )}
        </div>

        {/* Right column: Detailed Programme Card */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Header */}
          <div className="p-6 sm:p-8 bg-slate-900 text-white border-b border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                {selectedProgramme.difficultyLevel}
              </span>
              <span className="text-xs font-medium text-slate-400">
                Ghana SHS Senior High School
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              {selectedProgramme.title}
            </h3>
            <p className="text-slate-300 text-sm sm:text-base mt-2 leading-relaxed">
              {selectedProgramme.description}
            </p>
          </div>

          {/* Body content */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Why choose this programme? */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Why Choose {selectedProgramme.title}?
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {selectedProgramme.whyPoints.map((point, idx) => (
                  <li
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm font-medium flex items-start gap-2.5 shadow-xs"
                  >
                    <span className="text-slate-900 font-bold">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Subjects breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Elective Subjects ({selectedProgramme.shortName}):
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProgramme.electiveSubjects.map((sub, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-bold px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Core Subjects (All Students):
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProgramme.coreSubjects.map((sub, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Suitable student traits */}
            <div className="pt-4 border-t border-slate-200">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                Suitable Student Traits & Strengths:
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProgramme.suitableTraits.map((trait, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-medium px-3 py-1.5 rounded-xl bg-slate-50 text-slate-700 border border-slate-200"
                  >
                    ✦ {trait}
                  </span>
                ))}
              </div>
            </div>

            {/* Skills Developed (MVP Feature) */}
            <div className="pt-4 border-t border-slate-200">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-emerald-600" />
                <span>Skills Developed ({selectedProgramme.shortName}):</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedProgramme.skillsDeveloped?.map((skill, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-medium text-slate-800 flex items-center gap-2"
                  >
                    <span className="w-5 h-5 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center shrink-0 text-[10px]">
                      ★
                    </span>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Career Opportunities (MVP Feature) */}
            <div className="pt-4 border-t border-slate-200">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-emerald-600" />
                <span>Career Opportunities & University Pathways:</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchingCareers.slice(0, 4).map((career) => (
                  <div
                    key={career.id}
                    className="p-3.5 rounded-xl bg-emerald-50/50 border border-emerald-200/60 hover:bg-emerald-50 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-bold text-slate-900">
                          {career.title}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                          {career.demandTag}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-2">
                        {career.description}
                      </p>
                    </div>
                    <div className="mt-2.5 pt-2 border-t border-emerald-200/50 flex items-center justify-between text-[11px] font-semibold text-emerald-800">
                      <span>{career.ghanaianUniversities.map(u => u.acronym).join(' • ')}</span>
                      <span>{career.salaryRangeGhana.split('/')[0]}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action footer */}
            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-500">
                Explore university cut-offs and top Category A, B, C schools in Ghana.
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={() => onSelectProgrammeForCareers(selectedProgramme.id)}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all"
                >
                  <Briefcase className="w-4 h-4" />
                  <span>View Careers ({selectedProgramme.shortName})</span>
                </button>
                <button
                  onClick={() => onSelectProgrammeForSchools(selectedProgramme.id)}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-sm transition-all"
                >
                  <School className="w-4 h-4" />
                  <span>Find Schools</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
