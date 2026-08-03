import React, { useState, useEffect } from 'react';
import { QuizQuestion, SHSProgrammeId, SHSProgramme } from '../types';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import { SHS_PROGRAMMES, SHS_PROGRAMME_LIST } from '../data/shsProgrammes';
import { CAREER_PATHS } from '../data/careerGuide';
import { GHANA_SHS_SCHOOLS } from '../data/schoolsDirectory';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  HelpCircle,
  RotateCcw,
  BookOpen,
  Briefcase,
  School,
  Award,
  ChevronRight,
  Printer,
  Download,
  X,
  FileText,
  User,
  Building2,
  Check,
  Calendar,
  Zap,
  Share2,
  Copy,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuizSectionProps {
  onCompleteQuiz: (recommendedId: SHSProgrammeId, runnerUpId: SHSProgrammeId) => void;
  onViewCareers: (programmeId: SHSProgrammeId) => void;
  onFindSchools: (programmeId: SHSProgrammeId) => void;
  savedRecommendationId?: SHSProgrammeId;
  savedRunnerUpId?: SHSProgrammeId;
  onResetQuiz: () => void;
  onViewProgramme?: (id: SHSProgrammeId) => void;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  onCompleteQuiz,
  onViewCareers,
  onFindSchools,
  savedRecommendationId,
  savedRunnerUpId,
  onResetQuiz,
  onViewProgramme,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResult, setShowResult] = useState<boolean>(Boolean(savedRecommendationId));
  const [activeProgrammeId, setActiveProgrammeId] = useState<SHSProgrammeId>(
    savedRecommendationId || 'general-science'
  );

  useEffect(() => {
    if (showResult && activeProgrammeId) {
      onViewProgramme?.(activeProgrammeId);
    }
  }, [showResult, activeProgrammeId]);
  const [runnerUpId, setRunnerUpId] = useState<SHSProgrammeId>(
    savedRunnerUpId || 'general-arts'
  );
  const [calculatedScores, setCalculatedScores] = useState<Record<SHSProgrammeId, number>>({
    'general-science': 0,
    'general-arts': 0,
    business: 0,
    'home-economics': 0,
    'visual-arts': 0,
    technical: 0,
    'agricultural-science': 0,
  });

  const currentQuestion: QuizQuestion = QUIZ_QUESTIONS[currentQuestionIndex];
  const totalQuestions = QUIZ_QUESTIONS.length;
  const answeredCount = Object.keys(answers).length;

  useEffect(() => {
    if (savedRecommendationId) {
      setShowResult(true);
      setActiveProgrammeId(savedRecommendationId);
      if (savedRunnerUpId) setRunnerUpId(savedRunnerUpId);
    }
  }, [savedRecommendationId, savedRunnerUpId]);

  const handleSelectOption = (questionId: number, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const calculateResults = (currentAnswers: Record<number, string>) => {
    const scores: Record<SHSProgrammeId, number> = {
      'general-science': 0,
      'general-arts': 0,
      business: 0,
      'home-economics': 0,
      'visual-arts': 0,
      technical: 0,
      'agricultural-science': 0,
    };

    QUIZ_QUESTIONS.forEach((q) => {
      const selectedValue = currentAnswers[q.id];
      if (selectedValue) {
        const option = q.options.find((opt) => opt.value === selectedValue);
        if (option && option.points) {
          (Object.keys(option.points) as SHSProgrammeId[]).forEach((progId) => {
            scores[progId] = (scores[progId] || 0) + (option.points[progId] || 0);
          });
        }
      }
    });

    // Determine top 2 programmes
    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]) as [
      SHSProgrammeId,
      number
    ][];

    const top1 = sorted[0]?.[0] || 'general-science';
    const top2 = sorted[1]?.[0] || 'general-arts';

    setCalculatedScores(scores);
    setActiveProgrammeId(top1);
    setRunnerUpId(top2);
    setShowResult(true);
    onCompleteQuiz(top1, top2);

    // Confetti celebration
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (e) {
      // ignore
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      calculateResults(answers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleInstantRecommend = (programmeId: SHSProgrammeId) => {
    setActiveProgrammeId(programmeId);
    setShowResult(true);
    onCompleteQuiz(programmeId, programmeId === 'general-science' ? 'general-arts' : 'general-science');
  };

  const handleStartOver = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setShowResult(false);
    onResetQuiz();
  };

  const activeProgramme: SHSProgramme =
    SHS_PROGRAMMES[activeProgrammeId] || SHS_PROGRAMMES['general-science'];
  const runnerUpProgramme: SHSProgramme =
    SHS_PROGRAMMES[runnerUpId] || SHS_PROGRAMMES['general-arts'];

  const [showPrintModal, setShowPrintModal] = useState<boolean>(false);
  const [studentName, setStudentName] = useState<string>('');
  const [jhsSchool, setJhsSchool] = useState<string>('');

  const matchingCareers = CAREER_PATHS.filter((c) =>
    c.programmeIds.includes(activeProgramme.id)
  );
  const matchingSchools = GHANA_SHS_SCHOOLS.filter((s) =>
    s.notableProgrammes.includes(activeProgramme.id)
  );

  const [shareToast, setShareToast] = useState<string | null>(null);

  const handlePrintPDF = () => {
    try {
      window.print();
    } catch (err) {
      console.error('Error invoking print:', err);
    }
  };

  const handleShareResult = async () => {
    const topCareers = matchingCareers.slice(0, 3).map((c) => c.title).join(', ');
    const shareText = `SHS Course Advisor Ghana - My Recommended Course Match:
🎓 Programme: ${activeProgramme.title} (${activeProgramme.shortName})
💡 Key Strength: ${activeProgramme.whyPoints[0] || 'Strong aptitude match'}
💼 Top Career Paths: ${topCareers}

Check out your SHS course match and career pathways at SHS Course Advisor Ghana!`;

    const shareData = {
      title: `SHS Course Match: ${activeProgramme.title}`,
      text: shareText,
      url: window.location.href,
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
        setShareToast('Successfully shared your SHS course match!');
      } catch (err) {
        // User cancelled share dialog or error occurred; fallback to clipboard
        try {
          await navigator.clipboard.writeText(shareText);
          setShareToast('Recommendation summary copied to clipboard!');
        } catch (copyErr) {
          console.error('Could not copy to clipboard:', copyErr);
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareText);
        setShareToast('Recommendation summary copied to clipboard!');
      } catch (copyErr) {
        console.error('Could not copy to clipboard:', copyErr);
      }
    }

    setTimeout(() => {
      setShareToast(null);
    }, 4500);
  };

  const renderReportContent = () => {
    const dateStr = new Date().toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    return (
      <div className="bg-white text-slate-900 font-sans">
        {/* Top Ghana National Flag Accent Strip */}
        <div className="h-2 w-full bg-gradient-to-r from-red-600 via-amber-400 to-emerald-600 mb-6" />

        {/* Report Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b-2 border-slate-900">
          <div>
            <div className="inline-block px-2.5 py-0.5 rounded bg-slate-900 text-white text-[11px] font-bold uppercase tracking-wider mb-1.5">
              Ghana Education Service • CSSPS Placement Aid
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              SHS COURSE ADVISORY REPORT
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              BECE to SHS Programme Recommendation &amp; WAEC WASSCE Career Placement
            </p>
          </div>
          <div className="text-left sm:text-right text-xs text-slate-600 space-y-1">
            <div className="font-bold text-slate-900">
              Date Generated: {dateStr}
            </div>
            <div>
              Status: <span className="font-semibold text-emerald-700">Official Advisory Summary</span>
            </div>
          </div>
        </div>

        {/* Candidate Details Table */}
        <div className="my-6 p-4 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase text-slate-500 block">
              Candidate Name
            </span>
            <span className="text-sm font-bold text-slate-900">
              {studentName.trim() || 'JHS Graduate / Candidate'}
            </span>
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase text-slate-500 block">
              JHS Institution
            </span>
            <span className="text-sm font-bold text-slate-900">
              {jhsSchool.trim() || 'Ghana Education Service Candidate'}
            </span>
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase text-slate-500 block">
              Recommended Programme
            </span>
            <span className="text-sm font-bold text-emerald-700">
              {activeProgramme.title} ({activeProgramme.shortName})
            </span>
          </div>
        </div>

        {/* Section 1: Recommended Programme & Why Match */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded bg-slate-900 text-white text-xs font-bold">
              01
            </span>
            <h2 className="text-base font-bold uppercase tracking-wider text-slate-900">
              Recommended Programme: {activeProgramme.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 mb-4 leading-relaxed">
            {activeProgramme.description} (Difficulty Level: {activeProgramme.difficultyLevel})
          </p>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2.5">
              Why This Programme is Your Top Match:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activeProgramme.whyPoints.map((reason, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 text-xs sm:text-sm text-slate-800 font-medium"
                >
                  <span className="text-slate-900 font-bold shrink-0 mt-0.5">✓</span>
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 2: WASSCE Subjects & Skills Developed */}
        <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 mb-2.5">
              <span className="px-2 py-0.5 rounded bg-slate-900 text-white text-xs font-bold">
                02
              </span>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                WASSCE Subjects Offered
              </h3>
            </div>
            <div className="space-y-2 text-xs text-slate-800">
              <div>
                <span className="font-bold block text-slate-900">
                  Core Compulsory Subjects:
                </span>
                <span>English Language, Core Mathematics, Integrated Science, Social Studies</span>
              </div>
              <div className="pt-2 border-t border-slate-200">
                <span className="font-bold block text-slate-900">
                  Elective Specialization Subjects:
                </span>
                <span>{activeProgramme.electiveSubjects.join(' • ')}</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 mb-2.5">
              <span className="px-2 py-0.5 rounded bg-slate-900 text-white text-xs font-bold">
                03
              </span>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                Key Skills Developed ({activeProgramme.shortName})
              </h3>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-800">
              {activeProgramme.skillsDeveloped?.map((skill, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-slate-900 font-bold">★</span>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Section 3: Matching Career Opportunities */}
        <div className="mb-6 print-break-inside-avoid">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2 py-0.5 rounded bg-slate-900 text-white text-xs font-bold">
              04
            </span>
            <h2 className="text-base font-bold uppercase tracking-wider text-slate-900">
              Career Opportunities &amp; University Pathways
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {matchingCareers.slice(0, 4).map((career) => (
              <div
                key={career.id}
                className="p-3.5 rounded-xl border border-slate-200 bg-white"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-bold text-slate-900">
                    {career.title}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-800">
                    {career.demandTag}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mb-2 line-clamp-2">
                  {career.description}
                </p>
                <div className="text-[11px] font-semibold text-slate-800 pt-1.5 border-t border-slate-100 flex items-center justify-between">
                  <span>
                    {career.ghanaianUniversities.map((u) => u.acronym).join(' • ')}
                  </span>
                  <span>{career.salaryRangeGhana.split('/')[0]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Recommended SHS Schools */}
        <div className="mb-6 print-break-inside-avoid">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2 py-0.5 rounded bg-slate-900 text-white text-xs font-bold">
              05
            </span>
            <h2 className="text-base font-bold uppercase tracking-wider text-slate-900">
              Suggested SHS Schools Offering {activeProgramme.shortName}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-900 text-slate-700 font-bold uppercase">
                  <th className="py-2 pr-2">School Name</th>
                  <th className="py-2 px-2">Category</th>
                  <th className="py-2 px-2">Region &amp; Town</th>
                  <th className="py-2 pl-2">Gender &amp; Residence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {matchingSchools.slice(0, 5).map((school) => (
                  <tr key={school.id} className="text-slate-800 font-medium">
                    <td className="py-2.5 pr-2 font-bold text-slate-900">
                      {school.shortName} ({school.name.split('(')[0].trim()})
                    </td>
                    <td className="py-2.5 px-2">
                      <span className="inline-block px-2 py-0.5 rounded bg-slate-100 text-slate-900 font-bold text-[10px]">
                        Cat {school.category}
                      </span>
                    </td>
                    <td className="py-2.5 px-2">
                      {school.townCity}, {school.region}
                    </td>
                    <td className="py-2.5 pl-2 text-slate-600">
                      {school.gender} • {school.residenceType}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 5: Signature Block & Official Footer */}
        <div className="pt-6 border-t-2 border-slate-900 print-break-inside-avoid">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-6">
            <div className="space-y-4">
              <div className="text-xs font-bold uppercase text-slate-700">
                Candidate Signature
              </div>
              <div className="border-b border-slate-400 pt-6" />
              <div className="text-[11px] text-slate-500">
                Signature &amp; Date
              </div>
            </div>
            <div className="space-y-4">
              <div className="text-xs font-bold uppercase text-slate-700">
                Parent / Guardian / Counsellor Endorsement
              </div>
              <div className="border-b border-slate-400 pt-6" />
              <div className="text-[11px] text-slate-500">
                Signature &amp; Date
              </div>
            </div>
          </div>
          <div className="text-center text-[11px] text-slate-500 pt-3 border-t border-slate-200">
            Generated by <strong>SHS Course Advisor Ghana</strong> • Aligned with Ghana Education Service (GES), CSSPS Portal &amp; WAEC WASSCE Curriculum
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      {/* If result is NOT shown, render the Quiz Questionnaire Flow */}
      {!showResult ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {/* Quiz Header Bar */}
          <div className="bg-slate-900 p-6 sm:p-8 text-white border-b border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-slate-200 border border-slate-700">
                Question {currentQuestion.id} of {totalQuestions}
              </span>
              <span className="text-xs font-medium text-slate-400">
                {currentQuestion.category}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              {currentQuestion.question}
            </h2>
            <div className="mt-4 flex items-center gap-2">
              <div className="flex-1 bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-emerald-500 h-full transition-all duration-300 rounded-full"
                  style={{
                    width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%`,
                  }}
                />
              </div>
              <span className="text-xs font-semibold text-slate-300">
                {Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100)}%
              </span>
            </div>
          </div>

          {/* Context tip box */}
          {currentQuestion.contextTip && (
            <div className="mx-6 mt-6 p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-slate-800 text-xs sm:text-sm">
              <HelpCircle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold">Ghana SHS Context: </span>
                <span>{currentQuestion.contextTip}</span>
              </div>
            </div>
          )}

          {/* Question Options */}
          <div className="p-6 space-y-3.5">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = answers[currentQuestion.id] === option.value;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(currentQuestion.id, option.value)}
                  className={`w-full text-left p-4 sm:p-5 rounded-xl border-2 transition-all flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'border-slate-900 bg-slate-50 text-slate-950 shadow-xs font-semibold'
                      : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-800 shadow-xs'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center border-2 shrink-0 ${
                        isSelected
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-300 bg-white text-transparent'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="text-sm sm:text-base">{option.label}</span>
                  </div>
                  {isSelected && (
                    <span className="text-xs uppercase font-bold text-slate-900 bg-slate-200 px-2.5 py-1 rounded-md shrink-0">
                      Selected
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Quiz Action Bar */}
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
              <button
                onClick={handlePrevious}
                disabled={currentQuestionIndex === 0}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                  currentQuestionIndex === 0
                    ? 'border-slate-200 text-slate-400 bg-slate-100 cursor-not-allowed'
                    : 'border-slate-300 text-slate-700 bg-white hover:bg-slate-100'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <button
                onClick={handleStartOver}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-500 hover:text-slate-700 hover:bg-slate-200/50 transition-colors"
                title="Clear answers"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              {/* Quick Preview option */}
              <button
                onClick={() => calculateResults(answers)}
                className="text-xs font-medium text-emerald-700 hover:text-emerald-800 underline px-2 py-1"
                title="See recommendation now based on current answers"
              >
                See Result Now
              </button>

              <button
                onClick={handleNext}
                disabled={!answers[currentQuestion.id]}
                className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-all ${
                  answers[currentQuestion.id]
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-900/10'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>
                  {currentQuestionIndex === totalQuestions - 1
                    ? '[ See Recommendation ]'
                    : '[ Next ]'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* =========================================================
         * RECOMMENDED PROGRAMME VIEW - MATCHING THE WIREFRAME
         * ========================================================= */
        <div className="space-y-6 animate-fadeIn">
          {/* Hero Recommended Card */}
          <div className="bg-white rounded-2xl shadow-lg border-2 border-emerald-500 overflow-hidden">
            {/* Top Badge Banner */}
            <div className="bg-slate-900 p-6 sm:p-8 text-white border-b border-slate-800 relative">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                    <Award className="w-4 h-4 text-emerald-400" />
                    <span>Recommended Programme:</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                    {activeProgramme.title}
                  </h2>
                  <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
                    {activeProgramme.description}
                  </p>
                </div>

                <div className="flex flex-col sm:items-end gap-2 shrink-0">
                  <button
                    onClick={handleStartOver}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retake Questionnaire</span>
                  </button>
                </div>
              </div>
            </div>

            {/* "Why?" Section exactly matching the wireframe */}
            <div className="p-6 sm:p-8 bg-white">
              <div className="max-w-2xl">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-900 text-sm font-extrabold border border-slate-200">
                    Why?
                  </span>
                  <span>Why this programme is your top match:</span>
                </h3>

                <ul className="space-y-3">
                  {activeProgramme.whyPoints.map((reason, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 font-medium text-base shadow-xs"
                    >
                      <span className="w-6 h-6 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center shrink-0 mt-0.5 text-sm">
                        ✓
                      </span>
                      <span className="leading-snug">{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Subject Breakdown & Difficulty Tag */}
              <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Core Subjects (All SHS Students):
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProgramme.coreSubjects.map((subject, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
                    Elective Subjects ({activeProgramme.shortName}):
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProgramme.electiveSubjects.map((subject, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Skills Developed Section */}
              <div className="mt-6 pt-6 border-t border-slate-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                  Skills Developed ({activeProgramme.shortName}):
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeProgramme.skillsDeveloped?.map((skill, idx) => (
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

              {/* Action Buttons: [ View Careers ] and [ Find Schools ] matching user prompt */}
              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">
                    {activeProgramme.careerCount} career paths
                  </span>{' '}
                  •{' '}
                  <span className="font-semibold text-slate-800">
                    {activeProgramme.schoolCount}+ SHS schools
                  </span>{' '}
                  offer {activeProgramme.shortName}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                  <button
                    onClick={() => onViewCareers(activeProgramme.id)}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs hover:shadow-sm transition-all"
                  >
                    <Briefcase className="w-4 h-4 shrink-0" />
                    <span>[ View Careers ]</span>
                  </button>

                  <button
                    onClick={() => onFindSchools(activeProgramme.id)}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-slate-900 hover:bg-slate-800 text-white shadow-xs hover:shadow-sm transition-all"
                  >
                    <School className="w-4 h-4 shrink-0" />
                    <span>[ Find Schools ]</span>
                  </button>

                  <button
                    onClick={() => setShowPrintModal(true)}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 shadow-xs transition-all"
                  >
                    <Printer className="w-4 h-4 shrink-0 text-slate-700" />
                    <span>[ Print My Result ]</span>
                  </button>

                  <button
                    onClick={handleShareResult}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 shadow-xs transition-all"
                  >
                    <Share2 className="w-4 h-4 shrink-0 text-emerald-600" />
                    <span>[ Share ]</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Match / Runner Up Card */}
          {runnerUpProgramme && runnerUpProgramme.id !== activeProgramme.id && (
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                    Your #2 Match
                  </span>
                  <span className="text-xs text-slate-500">
                    Also a great fit for your strengths
                  </span>
                </div>
                <h4 className="text-lg font-bold text-slate-900">
                  {runnerUpProgramme.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  {runnerUpProgramme.description}
                </p>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                <button
                  onClick={() => setActiveProgrammeId(runnerUpProgramme.id)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
                >
                  View {runnerUpProgramme.shortName} Details
                </button>
              </div>
            </div>
          )}

          {/* Programme Switcher Bar: Allows students to inspect any of the 7 SHS programmes */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Preview All 7 Ghanaian SHS Programmes:
              </h4>
              <span className="text-xs text-slate-400">Click any badge to view</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SHS_PROGRAMME_LIST.map((prog) => {
                const isCurrent = prog.id === activeProgramme.id;
                return (
                  <button
                    key={prog.id}
                    onClick={() => setActiveProgrammeId(prog.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all border ${
                      isCurrent
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {prog.shortName}
                    {isCurrent && ' ★'}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Print / Export PDF Modal Dialog */}
      {showPrintModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs no-print">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                  <Printer className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Print My Result &amp; PDF Report
                  </h3>
                  <p className="text-xs text-slate-500">
                    Ghana Education Service • CSSPS Advisory Format
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowPrintModal(false)}
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="my-6 space-y-4">
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Enter your details below so they appear on your official printable advisory summary. This summary can be saved as a PDF or printed for parents, guardians, and school counsellors.
              </p>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                  Candidate / Student Full Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ama Serwaa Mensah"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-slate-900 focus:outline-hidden text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                  Junior High School (JHS) Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ridge Church School JHS / Achimota Basic School"
                  value={jhsSchool}
                  onChange={(e) => setJhsSchool(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-slate-900 focus:outline-hidden text-sm text-slate-900"
                />
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1.5">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Report Contents Included:</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-slate-600 pl-1">
                  <li>Recommended SHS programme ({activeProgramme.shortName}) &amp; aptitude match reasons</li>
                  <li>WASSCE core &amp; elective subject breakdown &amp; skills developed</li>
                  <li>Top Ghanaian university careers &amp; salary ranges</li>
                  <li>Suggested Category A, B, and C schools in Ghana</li>
                  <li>Signature &amp; endorsement section for parents/counsellors</li>
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
              <button
                onClick={() => setShowPrintModal(false)}
                className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowPrintModal(false);
                  setTimeout(() => handlePrintPDF(), 200);
                }}
                className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-sm flex items-center gap-2 transition-all"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save as PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Share / Copy Toast Notification */}
      {shareToast && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-xl border border-slate-800 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-200 no-print">
          <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <Check className="w-4 h-4" />
          </div>
          <p className="text-xs sm:text-sm font-medium leading-snug">
            {shareToast}
          </p>
          <button
            onClick={() => setShareToast(null)}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Hidden PDF / Printable Advisory Report Container */}
      <div id="printable-advisory-report" className="hidden print:block">
        {renderReportContent()}
      </div>
    </div>
  );
};
