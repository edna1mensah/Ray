export type NavTab = 'quiz' | 'explore' | 'careers' | 'schools' | 'tips';

export type SHSProgrammeId =
  | 'general-science'
  | 'general-arts'
  | 'business'
  | 'home-economics'
  | 'visual-arts'
  | 'technical'
  | 'agricultural-science';

export interface SHSProgramme {
  id: SHSProgrammeId;
  title: string;
  shortName: string;
  badgeColor: string;
  textColor: string;
  borderColor: string;
  bgLightColor: string;
  iconName: string;
  description: string;
  coreSubjects: string[];
  electiveSubjects: string[];
  skillsDeveloped: string[];
  whyPoints: string[];
  difficultyLevel: string;
  suitableTraits: string[];
  careerCount: number;
  schoolCount: number;
}

export interface QuizOption {
  label: string;
  value: string;
  points: Partial<Record<SHSProgrammeId, number>>;
}

export interface QuizQuestion {
  id: number;
  question: string;
  category: string;
  contextTip: string;
  options: QuizOption[];
}

export interface UniversityRequirement {
  name: string;
  acronym: string;
  programme: string;
  minCutOffGrade?: string;
}

export interface CareerPath {
  id: string;
  title: string;
  programmeIds: SHSProgrammeId[];
  description: string;
  keySubjectsNeeded: string[];
  ghanaianUniversities: UniversityRequirement[];
  salaryRangeGhana: string;
  jobProspects: string;
  demandTag: 'High Demand' | 'Steady Growth' | 'Emerging Field';
}

export type SchoolCategory = 'A' | 'B' | 'C';

export type GhanaRegion =
  | 'Greater Accra'
  | 'Ashanti'
  | 'Central'
  | 'Eastern'
  | 'Volta'
  | 'Western'
  | 'Northern'
  | 'Upper East'
  | 'Upper West'
  | 'Bono'
  | 'Bono East'
  | 'Ahafo'
  | 'Oti'
  | 'Western North'
  | 'North East'
  | 'Savannah';

export interface GhanaSHSSchool {
  id: string;
  name: string;
  shortName: string;
  category: SchoolCategory;
  region: GhanaRegion;
  townCity: string;
  gender: 'Boys Only' | 'Girls Only' | 'Mixed';
  residenceType: 'Boarding & Day' | 'Boarding Only' | 'Day Only';
  notableProgrammes: SHSProgrammeId[];
  motto: string;
  foundedYear: number;
  highlight: string;
}

export type GuidanceTipCategory =
  | 'bece-to-shs'
  | 'cssps-selection'
  | 'shs-study-hacks'
  | 'parents-corner'
  | 'faq';

export interface GuidanceTipItem {
  id: string;
  category: GuidanceTipCategory;
  title: string;
  summary: string;
  content: string[];
  proTip: string;
}

export interface QuizResult {
  primaryProgramme: SHSProgramme;
  secondaryProgramme: SHSProgramme;
  scores: Record<SHSProgrammeId, number>;
  totalQuestionsAnswered: number;
}

export type RecentlyViewedType = 'programme' | 'school';

export interface RecentlyViewedItem {
  id: string;
  type: RecentlyViewedType;
  title: string;
  subtitle: string;
  timestamp: number;
}
