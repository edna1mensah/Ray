/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  NavTab,
  SHSProgrammeId,
  RecentlyViewedItem,
  RecentlyViewedType,
  GhanaSHSSchool,
} from './types';
import { Header } from './components/Header';
import { QuizSection } from './components/QuizSection';
import { ExploreCoursesSection } from './components/ExploreCoursesSection';
import { CareerGuideSection } from './components/CareerGuideSection';
import { SchoolsDirectorySection } from './components/SchoolsDirectorySection';
import { GuidanceTipsSection } from './components/GuidanceTipsSection';
import { RecentlyViewedBar } from './components/RecentlyViewedBar';
import { SHS_PROGRAMMES } from './data/shsProgrammes';
import { GraduationCap, Heart, MapPin } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('quiz');
  const [savedRecommendationId, setSavedRecommendationId] =
    useState<SHSProgrammeId | undefined>(undefined);
  const [savedRunnerUpId, setSavedRunnerUpId] =
    useState<SHSProgrammeId | undefined>(undefined);
  const [filterProgrammeId, setFilterProgrammeId] =
    useState<SHSProgrammeId | undefined>(undefined);
  const [highlightSchoolId, setHighlightSchoolId] =
    useState<string | undefined>(undefined);

  const [recentlyViewedItems, setRecentlyViewedItems] = useState<
    RecentlyViewedItem[]
  >(() => {
    try {
      const stored = sessionStorage.getItem('shs_recently_viewed');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      // ignore
    }
    return [];
  });

  const handleRecordProgrammeView = (id: SHSProgrammeId) => {
    const prog = SHS_PROGRAMMES[id];
    if (!prog) return;
    setRecentlyViewedItems((prev) => {
      const filtered = prev.filter(
        (i) => !(i.id === id && i.type === 'programme')
      );
      const updated = [
        {
          id,
          type: 'programme' as RecentlyViewedType,
          title: prog.title,
          subtitle: `SHS Programme • ${prog.difficultyLevel}`,
          timestamp: Date.now(),
        },
        ...filtered,
      ].slice(0, 15);
      try {
        sessionStorage.setItem('shs_recently_viewed', JSON.stringify(updated));
      } catch (e) {
        // ignore
      }
      return updated;
    });
  };

  const handleRecordSchoolView = (school: GhanaSHSSchool) => {
    setRecentlyViewedItems((prev) => {
      const filtered = prev.filter(
        (i) => !(i.id === school.id && i.type === 'school')
      );
      const updated = [
        {
          id: school.id,
          type: 'school' as RecentlyViewedType,
          title: school.name,
          subtitle: `Category ${school.category} • ${school.region}`,
          timestamp: Date.now(),
        },
        ...filtered,
      ].slice(0, 15);
      try {
        sessionStorage.setItem('shs_recently_viewed', JSON.stringify(updated));
      } catch (e) {
        // ignore
      }
      return updated;
    });
  };

  const handleRemoveRecentlyViewedItem = (
    id: string,
    type: RecentlyViewedType
  ) => {
    setRecentlyViewedItems((prev) => {
      const updated = prev.filter((i) => !(i.id === id && i.type === type));
      try {
        sessionStorage.setItem('shs_recently_viewed', JSON.stringify(updated));
      } catch (e) {
        // ignore
      }
      return updated;
    });
  };

  const handleClearRecentlyViewed = () => {
    setRecentlyViewedItems([]);
    try {
      sessionStorage.removeItem('shs_recently_viewed');
    } catch (e) {
      // ignore
    }
  };

  const handleRevisitProgramme = (id: SHSProgrammeId) => {
    setSavedRecommendationId(id);
    setFilterProgrammeId(id);
    setActiveTab('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRevisitSchool = (schoolId: string) => {
    setHighlightSchoolId(schoolId);
    setActiveTab('schools');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteQuiz = (
    recommendedId: SHSProgrammeId,
    runnerUpId: SHSProgrammeId
  ) => {
    setSavedRecommendationId(recommendedId);
    setSavedRunnerUpId(runnerUpId);
    handleRecordProgrammeView(recommendedId);
    handleRecordProgrammeView(runnerUpId);
  };

  const handleViewCareers = (programmeId: SHSProgrammeId) => {
    setFilterProgrammeId(programmeId);
    setActiveTab('careers');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFindSchools = (programmeId: SHSProgrammeId) => {
    setFilterProgrammeId(programmeId);
    setActiveTab('schools');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetQuiz = () => {
    setSavedRecommendationId(undefined);
    setSavedRunnerUpId(undefined);
    setFilterProgrammeId(undefined);
    setActiveTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTab = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900 selection:bg-emerald-600 selection:text-white">
      {/* Top Header with 5 navigation buttons */}
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        hasQuizResult={Boolean(savedRecommendationId)}
        recommendedProgrammeId={savedRecommendationId}
        onResetQuiz={handleResetQuiz}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        {activeTab === 'quiz' && (
          <QuizSection
            onCompleteQuiz={handleCompleteQuiz}
            onViewCareers={handleViewCareers}
            onFindSchools={handleFindSchools}
            savedRecommendationId={savedRecommendationId}
            savedRunnerUpId={savedRunnerUpId}
            onResetQuiz={handleResetQuiz}
            onViewProgramme={handleRecordProgrammeView}
          />
        )}

        {activeTab === 'explore' && (
          <ExploreCoursesSection
            onSelectProgrammeForCareers={handleViewCareers}
            onSelectProgrammeForSchools={handleFindSchools}
            highlightedProgrammeId={savedRecommendationId}
            onViewProgramme={handleRecordProgrammeView}
          />
        )}

        {activeTab === 'careers' && (
          <CareerGuideSection
            initialFilterProgrammeId={filterProgrammeId}
            onFindSchoolsForProgramme={handleFindSchools}
            onViewProgramme={handleRecordProgrammeView}
          />
        )}

        {activeTab === 'schools' && (
          <SchoolsDirectorySection
            initialFilterProgrammeId={filterProgrammeId}
            onSelectProgramme={(id) => {
              setFilterProgrammeId(id);
              setActiveTab('explore');
            }}
            onViewSchool={handleRecordSchoolView}
            highlightedSchoolId={highlightSchoolId}
          />
        )}

        {activeTab === 'tips' && <GuidanceTipsSection />}
      </main>

      {/* Recently Viewed Footer Section & Drawer */}
      <RecentlyViewedBar
        items={recentlyViewedItems}
        onSelectProgramme={handleRevisitProgramme}
        onSelectSchool={handleRevisitSchool}
        onClearAll={handleClearRecentlyViewed}
        onRemoveItem={handleRemoveRecentlyViewedItem}
      />

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 text-xs py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold text-sm">
              ★
            </div>
            <div>
              <span className="text-white font-bold">
                SHS COURSE ADVISOR GHANA
              </span>
              <span className="block text-slate-500">
                CSSPS & WAEC WASSCE Aligned Programme Advisor
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-slate-400 font-medium">
            <button
              onClick={() => handleSelectTab('quiz')}
              className="hover:text-emerald-400 transition-colors"
            >
              [ Find My Course ]
            </button>
            <button
              onClick={() => handleSelectTab('explore')}
              className="hover:text-emerald-400 transition-colors"
            >
              [ Explore Courses ]
            </button>
            <button
              onClick={() => handleSelectTab('careers')}
              className="hover:text-emerald-400 transition-colors"
            >
              [ Career Guide ]
            </button>
            <button
              onClick={() => handleSelectTab('schools')}
              className="hover:text-emerald-400 transition-colors"
            >
              [ Schools Directory ]
            </button>
            <button
              onClick={() => handleSelectTab('tips')}
              className="hover:text-emerald-400 transition-colors"
            >
              [ Guidance Tips ]
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-slate-500">
            <span>Built for BECE Graduates in Ghana</span>
            <span className="text-amber-400 font-bold">🇬🇭</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

