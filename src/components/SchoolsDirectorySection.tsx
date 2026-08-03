import React, { useState, useEffect } from 'react';
import {
  SHSProgrammeId,
  SchoolCategory,
  GhanaRegion,
  GhanaSHSSchool,
} from '../types';
import { GHANA_SHS_SCHOOLS } from '../data/schoolsDirectory';
import { SHS_PROGRAMMES, SHS_PROGRAMME_LIST } from '../data/shsProgrammes';
import {
  School,
  Search,
  MapPin,
  Award,
  Users,
  Home,
  BookOpen,
  Filter,
  CheckCircle2,
  X,
  Eye,
  Share2,
} from 'lucide-react';

interface SchoolsDirectorySectionProps {
  initialFilterProgrammeId?: SHSProgrammeId;
  onSelectProgramme: (id: SHSProgrammeId) => void;
  onViewSchool?: (school: GhanaSHSSchool) => void;
  highlightedSchoolId?: string;
}

export const SchoolsDirectorySection: React.FC<SchoolsDirectorySectionProps> = ({
  initialFilterProgrammeId,
  onSelectProgramme,
  onViewSchool,
  highlightedSchoolId,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProgramme, setSelectedProgramme] = useState<
    SHSProgrammeId | 'all'
  >(initialFilterProgrammeId || 'all');
  const [selectedCategory, setSelectedCategory] = useState<
    SchoolCategory | 'all'
  >('all');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [selectedGender, setSelectedGender] = useState<string>('all');
  const [selectedModalSchool, setSelectedModalSchool] =
    useState<GhanaSHSSchool | null>(null);

  useEffect(() => {
    if (highlightedSchoolId) {
      const found = GHANA_SHS_SCHOOLS.find((s) => s.id === highlightedSchoolId);
      if (found) {
        setSelectedModalSchool(found);
        onViewSchool?.(found);
      }
    }
  }, [highlightedSchoolId]);

  const handleInspectSchool = (school: GhanaSHSSchool) => {
    setSelectedModalSchool(school);
    onViewSchool?.(school);
  };

  const regions: string[] = [
    'all',
    'Greater Accra',
    'Ashanti',
    'Central',
    'Eastern',
    'Volta',
    'Western',
    'Northern',
  ];

  const filteredSchools = GHANA_SHS_SCHOOLS.filter((school) => {
    // Programme filter
    const matchesProg =
      selectedProgramme === 'all' ||
      school.notableProgrammes.includes(selectedProgramme);

    // Category filter
    const matchesCat =
      selectedCategory === 'all' || school.category === selectedCategory;

    // Region filter
    const matchesRegion =
      selectedRegion === 'all' || school.region === selectedRegion;

    // Gender filter
    const matchesGender =
      selectedGender === 'all' || school.gender === selectedGender;

    // Search query
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      school.name.toLowerCase().includes(q) ||
      school.shortName.toLowerCase().includes(q) ||
      school.townCity.toLowerCase().includes(q) ||
      school.highlight.toLowerCase().includes(q) ||
      school.motto.toLowerCase().includes(q);

    return (
      matchesProg &&
      matchesCat &&
      matchesRegion &&
      matchesGender &&
      matchesSearch
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-md">
              CSSPS Aligned Directory
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Category A, B & C Schools
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-1">
            Ghana Senior High Schools Directory
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Search top boarding and day schools across Greater Accra, Ashanti, Central, Eastern, Volta, and Northern regions.
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search school name or city..."
            className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-none transition-all"
          />
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          <Filter className="w-3.5 h-3.5 text-emerald-600" />
          <span>Filter Ghanaian Schools By:</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Programme selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              SHS Programme
            </label>
            <select
              value={selectedProgramme}
              onChange={(e) =>
                setSelectedProgramme(e.target.value as SHSProgrammeId | 'all')
              }
              className="w-full text-xs font-medium px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:border-emerald-600 outline-none"
            >
              <option value="all">All Programmes</option>
              {SHS_PROGRAMME_LIST.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>

          {/* CSSPS Category */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              CSSPS Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(e.target.value as SchoolCategory | 'all')
              }
              className="w-full text-xs font-medium px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:border-emerald-600 outline-none"
            >
              <option value="all">All Categories (A, B, C)</option>
              <option value="A">Category A (National Top Tier)</option>
              <option value="B">Category B (Regional Leaders)</option>
              <option value="C">Category C (District / Community)</option>
            </select>
          </div>

          {/* Region */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Ghana Region
            </label>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full text-xs font-medium px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:border-emerald-600 outline-none"
            >
              {regions.map((reg) => (
                <option key={reg} value={reg}>
                  {reg === 'all' ? 'All Regions' : `${reg} Region`}
                </option>
              ))}
            </select>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Gender / Type
            </label>
            <select
              value={selectedGender}
              onChange={(e) => setSelectedGender(e.target.value)}
              className="w-full text-xs font-medium px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:border-emerald-600 outline-none"
            >
              <option value="all">All (Boys, Girls, Mixed)</option>
              <option value="Boys Only">Boys Only Schools</option>
              <option value="Girls Only">Girls Only Schools</option>
              <option value="Mixed">Mixed (Co-Educational)</option>
            </select>
          </div>
        </div>

        {/* Clear filters pill */}
        {(selectedProgramme !== 'all' ||
          selectedCategory !== 'all' ||
          selectedRegion !== 'all' ||
          selectedGender !== 'all' ||
          searchQuery !== '') && (
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <span className="text-xs text-slate-500">
              Showing <strong className="text-slate-800">{filteredSchools.length}</strong>{' '}
              schools
            </span>
            <button
              onClick={() => {
                setSelectedProgramme('all');
                setSelectedCategory('all');
                setSelectedRegion('all');
                setSelectedGender('all');
                setSearchQuery('');
              }}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 underline"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>

      {/* Schools Cards Grid */}
      {filteredSchools.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center">
          <School className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">
            No schools matched your filter criteria
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Try choosing &ldquo;All Categories&rdquo; or &ldquo;All Regions&rdquo; to broaden your results.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSchools.map((school) => (
            <div
              key={school.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col justify-between"
            >
              <div>
                {/* Top badges: Category A/B/C & Region */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-xs font-extrabold px-2.5 py-1 rounded-lg ${
                      school.category === 'A'
                        ? 'bg-slate-900 text-white border border-slate-900'
                        : 'bg-slate-100 text-slate-800 border border-slate-200'
                    }`}
                  >
                    Category {school.category}
                  </span>

                  <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{school.region}</span>
                  </span>
                </div>

                {/* School Name & Short Name */}
                <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                  {school.name}
                </h3>
                <div className="text-xs font-semibold text-emerald-700 mt-0.5">
                  {school.shortName} • {school.townCity}
                </div>

                {/* Motto & Highlight */}
                {school.motto && (
                  <div className="mt-3 text-xs italic text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    &ldquo;{school.motto}&rdquo;
                  </div>
                )}

                <p className="text-xs text-slate-700 mt-3 leading-relaxed">
                  {school.highlight}
                </p>

                {/* Notable Programmes */}
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Noted Programmes:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {school.notableProgrammes.map((progId) => {
                      const prog = SHS_PROGRAMMES[progId];
                      if (!prog) return null;
                      return (
                        <button
                          key={progId}
                          onClick={() => onSelectProgramme(progId)}
                          className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 transition-colors"
                        >
                          {prog.shortName}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Footer specs */}
              <div className="mt-5 pt-3 border-t border-slate-100 flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    <span>{school.gender}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Home className="w-3.5 h-3.5" />
                    <span>{school.residenceType}</span>
                  </span>
                  <span>Est. {school.foundedYear}</span>
                </div>

                <button
                  onClick={() => handleInspectSchool(school)}
                  className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Eye className="w-3.5 h-3.5 text-emerald-400" />
                  <span>[ Inspect School Details ]</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* School Detail Modal Dialog */}
      {selectedModalSchool && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs no-print">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between pb-4 border-b border-slate-200">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className={`text-xs font-extrabold px-2.5 py-0.5 rounded-lg ${
                      selectedModalSchool.category === 'A'
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-800 border border-slate-200'
                    }`}
                  >
                    Category {selectedModalSchool.category}
                  </span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded">
                    {selectedModalSchool.region} Region
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {selectedModalSchool.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-semibold">
                  {selectedModalSchool.shortName} • {selectedModalSchool.townCity}
                </p>
              </div>
              <button
                onClick={() => setSelectedModalSchool(null)}
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="my-6 space-y-4">
              {selectedModalSchool.motto && (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 italic text-slate-700 text-xs sm:text-sm">
                  &ldquo;{selectedModalSchool.motto}&rdquo;
                </div>
              )}

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {selectedModalSchool.highlight}
              </p>

              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <div>
                  <span className="font-bold text-slate-500 block uppercase text-[10px]">
                    Gender Profile
                  </span>
                  <span className="font-semibold text-slate-900">
                    {selectedModalSchool.gender}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-slate-500 block uppercase text-[10px]">
                    Residence Options
                  </span>
                  <span className="font-semibold text-slate-900">
                    {selectedModalSchool.residenceType}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-slate-500 block uppercase text-[10px]">
                    Year Established
                  </span>
                  <span className="font-semibold text-slate-900">
                    {selectedModalSchool.foundedYear}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-slate-500 block uppercase text-[10px]">
                    CSSPS Status
                  </span>
                  <span className="font-semibold text-emerald-700">
                    Approved Placement
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Notable SHS Programmes Offered:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedModalSchool.notableProgrammes.map((progId) => {
                    const prog = SHS_PROGRAMMES[progId];
                    if (!prog) return null;
                    return (
                      <button
                        key={progId}
                        onClick={() => {
                          setSelectedModalSchool(null);
                          onSelectProgramme(progId);
                        }}
                        className="text-xs font-bold px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200/60 transition-colors"
                      >
                        {prog.title} ({prog.shortName})
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
              <button
                onClick={() => setSelectedModalSchool(null)}
                className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
