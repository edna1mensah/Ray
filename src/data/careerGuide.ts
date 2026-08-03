import { CareerPath } from '../types';

export const CAREER_PATHS: CareerPath[] = [
  {
    id: 'medicine-surgery',
    title: 'Medicine & Surgery (MBChB)',
    programmeIds: ['general-science'],
    description:
      'Diagnosing illnesses, performing surgeries, and leading healthcare teams in major Ghanaian teaching hospitals (Korle-Bu, KATH, TTH) and health centers.',
    keySubjectsNeeded: [
      'Core Mathematics',
      'Integrated Science',
      'Physics',
      'Chemistry',
      'Biology',
    ],
    ghanaianUniversities: [
      {
        name: 'University of Ghana, Legon (UG)',
        acronym: 'UG',
        programme: 'Bachelor of Medicine and Surgery (MBChB)',
        minCutOffGrade: 'Aggregate 6',
      },
      {
        name: 'Kwame Nkrumah Univ. of Science & Technology (KNUST)',
        acronym: 'KNUST',
        programme: 'BSc. Human Biology / MBChB',
        minCutOffGrade: 'Aggregate 6–7',
      },
      {
        name: 'University of Cape Coast (UCC)',
        acronym: 'UCC',
        programme: 'Bachelor of Medicine and Surgery',
        minCutOffGrade: 'Aggregate 7',
      },
    ],
    salaryRangeGhana: 'GH₵ 80,000 – GH₵ 240,000+ / year',
    jobProspects:
      'High demand across Ghana Health Service, teaching hospitals, and private clinics.',
    demandTag: 'High Demand',
  },
  {
    id: 'civil-engineering',
    title: 'Civil & Structural Engineering',
    programmeIds: ['general-science', 'technical'],
    description:
      'Designing and constructing Ghana’s highways, bridges, water treatment plants, and architectural infrastructure.',
    keySubjectsNeeded: [
      'Elective Mathematics',
      'Physics',
      'Chemistry / Technical Drawing',
      'Core Mathematics',
    ],
    ghanaianUniversities: [
      {
        name: 'Kwame Nkrumah Univ. of Science & Technology (KNUST)',
        acronym: 'KNUST',
        programme: 'BSc. Civil Engineering',
        minCutOffGrade: 'Aggregate 8–10',
      },
      {
        name: 'University of Mines and Technology (UMAT)',
        acronym: 'UMAT',
        programme: 'BSc. Civil / Mining Engineering',
        minCutOffGrade: 'Aggregate 12',
      },
      {
        name: 'University of Ghana, Legon (UG)',
        acronym: 'UG',
        programme: 'BSc. Engineering (Civil)',
        minCutOffGrade: 'Aggregate 11',
      },
    ],
    salaryRangeGhana: 'GH₵ 65,000 – GH₵ 190,000+ / year',
    jobProspects:
      'Critical for national infrastructure projects, mining firms, and urban development.',
    demandTag: 'High Demand',
  },
  {
    id: 'law-llb',
    title: 'Law & Legal Practice (LLB)',
    programmeIds: ['general-arts'],
    description:
      'Practicing as a barrister or solicitor in Ghanaian courts, corporate advisory, human rights advocacy, and constitutional law.',
    keySubjectsNeeded: [
      'English Language',
      'Government',
      'History / Literature-in-English',
      'Core Mathematics',
    ],
    ghanaianUniversities: [
      {
        name: 'University of Ghana, Legon (UG)',
        acronym: 'UG',
        programme: 'Bachelor of Laws (LLB)',
        minCutOffGrade: 'Aggregate 7–9',
      },
      {
        name: 'Kwame Nkrumah Univ. of Science & Technology (KNUST)',
        acronym: 'KNUST',
        programme: 'Bachelor of Laws (LLB)',
        minCutOffGrade: 'Aggregate 8–10',
      },
      {
        name: 'Ghana Institute of Management and Public Administration (GIMPA)',
        acronym: 'GIMPA',
        programme: 'LLB Law',
        minCutOffGrade: 'Aggregate 12',
      },
    ],
    salaryRangeGhana: 'GH₵ 70,000 – GH₵ 300,000+ / year',
    jobProspects:
      'Prestigious career with opportunities in law firms, corporate counsel, and judiciary.',
    demandTag: 'Steady Growth',
  },
  {
    id: 'chartered-accountancy',
    title: 'Chartered Accountancy & Auditing',
    programmeIds: ['business'],
    description:
      'Managing financial books, statutory auditing, tax compliance, and strategic financial leadership for Ghanaian banks and corporations.',
    keySubjectsNeeded: [
      'Financial Accounting',
      'Cost Accounting',
      'Business Management',
      'Core & Elective Mathematics',
    ],
    ghanaianUniversities: [
      {
        name: 'University of Ghana, Legon (UG)',
        acronym: 'UG',
        programme: 'BSc. Administration (Accounting Option)',
        minCutOffGrade: 'Aggregate 8–10',
      },
      {
        name: 'University of Professional Studies, Accra (UPSA)',
        acronym: 'UPSA',
        programme: 'BSc. Accounting / ICAG Qualification',
        minCutOffGrade: 'Aggregate 14',
      },
      {
        name: 'Kwame Nkrumah Univ. of Science & Technology (KNUST)',
        acronym: 'KNUST',
        programme: 'BSc. Business Administration (Accounting)',
        minCutOffGrade: 'Aggregate 10',
      },
    ],
    salaryRangeGhana: 'GH₵ 60,000 – GH₵ 220,000+ / year',
    jobProspects:
      'High demand across Big 4 accounting firms, Bank of Ghana, and commercial enterprises.',
    demandTag: 'High Demand',
  },
  {
    id: 'software-engineering',
    title: 'Software Engineering & Computer Science',
    programmeIds: ['general-science', 'business', 'technical'],
    description:
      'Developing web, mobile, and fintech software applications, artificial intelligence, and cloud infrastructure for Ghanaian and global tech companies.',
    keySubjectsNeeded: [
      'Elective Mathematics',
      'Physics / Elective ICT',
      'Core Mathematics',
      'English Language',
    ],
    ghanaianUniversities: [
      {
        name: 'Kwame Nkrumah Univ. of Science & Technology (KNUST)',
        acronym: 'KNUST',
        programme: 'BSc. Computer Science / Computer Engineering',
        minCutOffGrade: 'Aggregate 9–11',
      },
      {
        name: 'University of Ghana, Legon (UG)',
        acronym: 'UG',
        programme: 'BSc. Computer Science / IT',
        minCutOffGrade: 'Aggregate 10',
      },
      {
        name: 'Ashesi University',
        acronym: 'Ashesi',
        programme: 'BSc. Computer Science / Management Information Systems',
      },
    ],
    salaryRangeGhana: 'GH₵ 75,000 – GH₵ 260,000+ / year',
    jobProspects:
      'Rapidly expanding tech ecosystem in Accra with remote international opportunities.',
    demandTag: 'High Demand',
  },
  {
    id: 'architecture',
    title: 'Architecture & Urban Planning',
    programmeIds: ['visual-arts', 'general-science', 'technical'],
    description:
      'Designing iconic buildings, sustainable residential communities, and modern commercial spaces across Ghana.',
    keySubjectsNeeded: [
      'General Knowledge in Art (GKA) / Technical Drawing',
      'Elective Mathematics',
      'Physics',
      'Core Mathematics',
    ],
    ghanaianUniversities: [
      {
        name: 'Kwame Nkrumah Univ. of Science & Technology (KNUST)',
        acronym: 'KNUST',
        programme: 'BSc. Architecture',
        minCutOffGrade: 'Aggregate 8–10',
      },
      {
        name: 'Central University',
        acronym: 'Central',
        programme: 'BSc. Architecture',
      },
    ],
    salaryRangeGhana: 'GH₵ 60,000 – GH₵ 180,000+ / year',
    jobProspects:
      'High demand due to real estate expansion in Greater Accra, Kumasi, and Takoradi.',
    demandTag: 'Steady Growth',
  },
  {
    id: 'nursing-midwifery',
    title: 'Nursing & Public Health Midwifery',
    programmeIds: ['general-science', 'home-economics'],
    description:
      'Providing clinical care, maternal and child healthcare, and public health outreach across regional and district hospitals.',
    keySubjectsNeeded: [
      'Integrated Science',
      'Biology / Food & Nutrition',
      'Chemistry',
      'Core Mathematics',
    ],
    ghanaianUniversities: [
      {
        name: 'University of Ghana, Legon (UG)',
        acronym: 'UG',
        programme: 'BSc. Nursing / Midwifery',
        minCutOffGrade: 'Aggregate 11–13',
      },
      {
        name: 'University of Cape Coast (UCC)',
        acronym: 'UCC',
        programme: 'BSc. Nursing',
        minCutOffGrade: 'Aggregate 12',
      },
      {
        name: 'Kwame Nkrumah Univ. of Science & Technology (KNUST)',
        acronym: 'KNUST',
        programme: 'BSc. Nursing / Midwifery',
        minCutOffGrade: 'Aggregate 10–12',
      },
    ],
    salaryRangeGhana: 'GH₵ 48,000 – GH₵ 120,000+ / year',
    jobProspects:
      'Guaranteed employment across Ghana Health Service with international recognition.',
    demandTag: 'High Demand',
  },
  {
    id: 'journalism-media',
    title: 'Journalism, Broadcasting & PR',
    programmeIds: ['general-arts'],
    description:
      'Reporting national news, television broadcasting, digital media production, and corporate public relations for major Ghanaian brands.',
    keySubjectsNeeded: [
      'Literature-in-English',
      'Government / History',
      'English Language',
      'Ghanaian Language',
    ],
    ghanaianUniversities: [
      {
        name: 'Ghana Institute of Journalism (UniMAC-GIJ)',
        acronym: 'UniMAC',
        programme: 'BA Communication Studies (Journalism / PR)',
        minCutOffGrade: 'Aggregate 15',
      },
      {
        name: 'University of Ghana, Legon (UG)',
        acronym: 'UG',
        programme: 'BA Information Studies / Communication',
        minCutOffGrade: 'Aggregate 14',
      },
    ],
    salaryRangeGhana: 'GH₵ 40,000 – GH₵ 140,000+ / year',
    jobProspects:
      'Dynamic opportunities in TV, radio, digital journalism, and corporate communications.',
    demandTag: 'Steady Growth',
  },
  {
    id: 'food-science-dietetics',
    title: 'Dietetics, Nutrition & Food Science',
    programmeIds: ['home-economics', 'general-science'],
    description:
      'Clinical nutrition therapy, food safety standards, product development, and dietary consulting for hospitals and food manufacturing firms.',
    keySubjectsNeeded: [
      'Food & Nutrition',
      'Biology',
      'Chemistry',
      'Management in Living',
    ],
    ghanaianUniversities: [
      {
        name: 'University of Ghana, Legon (UG)',
        acronym: 'UG',
        programme: 'BSc. Dietetics / Food Science & Nutrition',
        minCutOffGrade: 'Aggregate 12',
      },
      {
        name: 'University of Cape Coast (UCC)',
        acronym: 'UCC',
        programme: 'BSc. Nutrition and Food Science',
      },
    ],
    salaryRangeGhana: 'GH₵ 50,000 – GH₵ 135,000+ / year',
    jobProspects:
      'Growing awareness of preventive health and nutritional science across West Africa.',
    demandTag: 'Emerging Field',
  },
  {
    id: 'agribusiness-agronomy',
    title: 'Agribusiness & Agronomy Engineering',
    programmeIds: ['agricultural-science', 'business', 'general-science'],
    description:
      'Modern commercial farming, greenhouse technology, export crop management, and agribusiness entrepreneurship.',
    keySubjectsNeeded: [
      'General Agriculture',
      'Crop / Animal Husbandry',
      'Chemistry',
      'Core Mathematics',
    ],
    ghanaianUniversities: [
      {
        name: 'University of Ghana, Legon (UG)',
        acronym: 'UG',
        programme: 'BSc. Agriculture / Agribusiness',
        minCutOffGrade: 'Aggregate 18',
      },
      {
        name: 'Kwame Nkrumah Univ. of Science & Technology (KNUST)',
        acronym: 'KNUST',
        programme: 'BSc. Agricultural Engineering / Agribusiness',
        minCutOffGrade: 'Aggregate 16',
      },
      {
        name: 'University of Cape Coast (UCC)',
        acronym: 'UCC',
        programme: 'BSc. Agricultural Science / Economics',
      },
    ],
    salaryRangeGhana: 'GH₵ 55,000 – GH₵ 170,000+ / year',
    jobProspects:
      'High growth sector supported by national agriculture initiatives and export markets.',
    demandTag: 'High Demand',
  },
  {
    id: 'graphic-design-multimedia',
    title: 'Graphic Design & Digital Multimedia',
    programmeIds: ['visual-arts'],
    description:
      'Visual branding, motion design, UX/UI design, packaging design, and creative direction for advertising agencies and tech startups.',
    keySubjectsNeeded: [
      'Graphic Design',
      'General Knowledge in Art (GKA)',
      'Picture Making',
      'English Language',
    ],
    ghanaianUniversities: [
      {
        name: 'Kwame Nkrumah Univ. of Science & Technology (KNUST)',
        acronym: 'KNUST',
        programme: 'BA Communication Design',
        minCutOffGrade: 'Aggregate 13',
      },
      {
        name: 'University of Education, Winneba (UEW)',
        acronym: 'UEW',
        programme: 'BA Graphic Design',
      },
    ],
    salaryRangeGhana: 'GH₵ 45,000 – GH₵ 150,000+ / year',
    jobProspects:
      'Thriving creative economy and high demand for digital product designers.',
    demandTag: 'High Demand',
  },
  {
    id: 'banking-finance',
    title: 'Banking, Investment & Financial Risk',
    programmeIds: ['business'],
    description:
      'Commercial banking, investment analysis, treasury management, and risk advisory in Accra’s financial district.',
    keySubjectsNeeded: [
      'Financial Accounting',
      'Economics',
      'Business Management',
      'Core Mathematics',
    ],
    ghanaianUniversities: [
      {
        name: 'University of Ghana, Legon (UG)',
        acronym: 'UG',
        programme: 'BSc. Administration (Banking & Finance Option)',
        minCutOffGrade: 'Aggregate 9–11',
      },
      {
        name: 'University of Professional Studies, Accra (UPSA)',
        acronym: 'UPSA',
        programme: 'BSc. Banking and Finance',
        minCutOffGrade: 'Aggregate 14',
      },
    ],
    salaryRangeGhana: 'GH₵ 65,000 – GH₵ 210,000+ / year',
    jobProspects:
      'Consistent opportunities across commercial banks, rural banks, and investment houses.',
    demandTag: 'Steady Growth',
  },
  {
    id: 'teacher-educator',
    title: 'Teacher & Education Specialist',
    programmeIds: ['general-arts', 'general-science', 'home-economics', 'business', 'visual-arts'],
    description:
      'Educating the next generation across Ghanaian basic, second-cycle, and higher education institutions, or leading curriculum design and educational policy.',
    keySubjectsNeeded: [
      'Core Mathematics',
      'English Language',
      'Integrated Science',
      'Elective Specialization Subject',
    ],
    ghanaianUniversities: [
      {
        name: 'University of Cape Coast (UCC)',
        acronym: 'UCC',
        programme: 'Bachelor of Education (B.Ed) in Arts / Science / Business',
        minCutOffGrade: 'Aggregate 14–18',
      },
      {
        name: 'University of Education, Winneba (UEW)',
        acronym: 'UEW',
        programme: 'B.Ed Basic / Secondary Education',
        minCutOffGrade: 'Aggregate 16–20',
      },
      {
        name: 'University of Ghana, Legon (UG)',
        acronym: 'UG',
        programme: 'BA / BSc. with Education',
        minCutOffGrade: 'Aggregate 14',
      },
    ],
    salaryRangeGhana: 'GH₵ 38,000 – GH₵ 110,000+ / year',
    jobProspects:
      'High demand across public and private schools in all 16 regions of Ghana.',
    demandTag: 'High Demand',
  },
  {
    id: 'fashion-designer-textiles',
    title: 'Fashion Designer & Textile Specialist',
    programmeIds: ['home-economics', 'visual-arts'],
    description:
      'Designing garments, textiles, and apparel collections for Ghana’s booming fashion industry, export markets, and luxury boutique brands.',
    keySubjectsNeeded: [
      'Clothing & Textiles',
      'General Knowledge in Art (GKA)',
      'Management in Living',
      'Textiles / Sculpture',
    ],
    ghanaianUniversities: [
      {
        name: 'Kwame Nkrumah Univ. of Science & Technology (KNUST)',
        acronym: 'KNUST',
        programme: 'BA Industrial Art (Textiles / Fashion Option)',
        minCutOffGrade: 'Aggregate 14',
      },
      {
        name: 'Accra Technical University (ATU)',
        acronym: 'ATU',
        programme: 'BTech Fashion Design & Textiles Technology',
      },
      {
        name: 'University of Education, Winneba (UEW)',
        acronym: 'UEW',
        programme: 'BSc. Fashion Design & Textiles Education',
      },
    ],
    salaryRangeGhana: 'GH₵ 40,000 – GH₵ 180,000+ / year',
    jobProspects:
      'Rapidly growing creative sector with high entrepreneurship and export potential.',
    demandTag: 'High Demand',
  },
];
