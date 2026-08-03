import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Do you enjoy science experiments?',
    category: 'Science & Laboratory',
    contextTip:
      'In SHS General Science, you spend weekly hours in Physics, Chemistry, and Biology laboratories conducting practical experiments.',
    options: [
      {
        label: 'Yes, I love conducting experiments and exploring how things work!',
        value: 'yes-science',
        points: {
          'general-science': 5,
          'agricultural-science': 3,
          technical: 2,
        },
      },
      {
        label: 'No, I prefer reading literature, debating, or creative projects.',
        value: 'no-science',
        points: {
          'general-arts': 4,
          'visual-arts': 3,
          business: 3,
          'home-economics': 2,
        },
      },
    ],
  },
  {
    id: 2,
    question: 'Do you enjoy managing money and working with calculations?',
    category: 'Mathematics & Finance',
    contextTip:
      'Both Business and General Science involve heavy calculations like Elective Mathematics, Cost Accounting, and Financial Accounting.',
    options: [
      {
        label: 'Yes! I enjoy managing money, accounting, profits, and business finance.',
        value: 'business-math',
        points: {
          business: 5,
          'general-science': 1,
        },
      },
      {
        label: 'I prefer scientific formulas, physics equations, and analytical math.',
        value: 'science-math',
        points: {
          'general-science': 5,
          technical: 4,
          'agricultural-science': 2,
        },
      },
      {
        label: 'I prefer subjects that rely less on complex mathematics.',
        value: 'low-math',
        points: {
          'general-arts': 5,
          'visual-arts': 4,
          'home-economics': 3,
        },
      },
    ],
  },
  {
    id: 3,
    question: 'Do you enjoy reading novels, debating societal issues, or studying history and government?',
    category: 'Humanities & Communication',
    contextTip:
      'General Arts students read extensively in Literature-in-English, Government, History, and Ghanaian Languages.',
    options: [
      {
        label: 'Yes, I am passionate about law, government, history, and communication.',
        value: 'humanities-yes',
        points: {
          'general-arts': 5,
          business: 2,
        },
      },
      {
        label: 'I enjoy practical work or calculations more than essay writing.',
        value: 'humanities-no',
        points: {
          'general-science': 3,
          technical: 4,
          'visual-arts': 3,
          'home-economics': 2,
        },
      },
    ],
  },
  {
    id: 4,
    question: 'Do you enjoy drawing and designing?',
    category: 'Visual & Design Creativity',
    contextTip:
      'Visual Arts covers Graphic Design, Ceramics, Picture Making, and Architecture preparation.',
    options: [
      {
        label: 'Yes, I enjoy drawing, designing graphics, painting, or creating physical artwork!',
        value: 'visual-yes',
        points: {
          'visual-arts': 5,
          technical: 3,
          'home-economics': 2,
        },
      },
      {
        label: 'Not really, I prefer academic analysis or business management.',
        value: 'visual-no',
        points: {
          'general-science': 3,
          'general-arts': 3,
          business: 3,
        },
      },
    ],
  },
  {
    id: 5,
    question: 'Are you interested in nutrition, culinary science, hospitality, or fashion design?',
    category: 'Hospitality & Applied Science',
    contextTip:
      'Home Economics in Ghana combines scientific food chemistry with practical management and textile design.',
    options: [
      {
        label: 'Yes! I want to study food science, nutrition, or fashion management.',
        value: 'home-econ-yes',
        points: {
          'home-economics': 5,
          'agricultural-science': 2,
        },
      },
      {
        label: 'No, I am more interested in corporate business or technology.',
        value: 'home-econ-no',
        points: {
          business: 3,
          'general-science': 3,
          'general-arts': 2,
        },
      },
    ],
  },
  {
    id: 6,
    question: 'Do you enjoy working with tools, technical drawings, electronics, or building models?',
    category: 'Engineering & Construction',
    contextTip:
      'Technical students learn Building Construction, Woodwork, Metalwork, Technical Drawing, and Applied Electricity.',
    options: [
      {
        label: 'Yes, I love hands-on mechanical building, engineering, and electronics.',
        value: 'tech-yes',
        points: {
          technical: 5,
          'general-science': 3,
          'visual-arts': 2,
        },
      },
      {
        label: 'I prefer theoretical study, reading, or office-based subjects.',
        value: 'tech-no',
        points: {
          'general-arts': 4,
          business: 3,
        },
      },
    ],
  },
  {
    id: 7,
    question: 'Are you curious about modern farming, environmental sustainability, and agribusiness?',
    category: 'Agriculture & Environment',
    contextTip:
      'Agricultural Science combines Biology, Chemistry, and Crop/Animal husbandry for sustainable food security.',
    options: [
      {
        label: 'Yes, I am interested in agribusiness, veterinary care, and crop science.',
        value: 'agric-yes',
        points: {
          'agricultural-science': 5,
          'general-science': 2,
          business: 1,
        },
      },
      {
        label: 'No, my interests lie outside of agricultural and soil sciences.',
        value: 'agric-no',
        points: {
          'general-arts': 2,
          business: 2,
          'general-science': 2,
          'visual-arts': 2,
        },
      },
    ],
  },
  {
    id: 8,
    question: 'Which of these BECE / JHS school activities did you look forward to the most?',
    category: 'School Activity Preference',
    contextTip:
      'Your favorite JHS subject is often a strong indicator of where you will excel in SHS.',
    options: [
      {
        label: 'Integrated Science & Mathematics experiments and problem solving.',
        value: 'fav-science',
        points: {
          'general-science': 4,
          technical: 3,
        },
      },
      {
        label: 'Social Studies, English composition, or debating clubs.',
        value: 'fav-arts',
        points: {
          'general-arts': 4,
        },
      },
      {
        label: 'Organizing school projects, accounts, or trading ideas.',
        value: 'fav-business',
        points: {
          business: 4,
        },
      },
      {
        label: 'Creative Arts, Basic Design, or Home Economics practicals.',
        value: 'fav-creative',
        points: {
          'visual-arts': 3,
          'home-economics': 3,
        },
      },
    ],
  },
  {
    id: 9,
    question: 'Imagine your dream career 10 years from now in Ghana. Which workplace sounds best?',
    category: 'Future Workplace',
    contextTip:
      'Your SHS programme is the bridge to your university degree at Legon, KNUST, UCC, or UMAT.',
    options: [
      {
        label: 'Hospital, research laboratory, or engineering firm.',
        value: 'work-stem',
        points: {
          'general-science': 4,
          technical: 3,
        },
      },
      {
        label: 'Courtroom, media house, embassy, or public administration office.',
        value: 'work-humanities',
        points: {
          'general-arts': 4,
        },
      },
      {
        label: 'Bank, corporate boardroom, audit firm, or running my own company.',
        value: 'work-business',
        points: {
          business: 4,
        },
      },
      {
        label: 'Design studio, architecture firm, luxury hotel, or culinary institute.',
        value: 'work-design',
        points: {
          'visual-arts': 3,
          'home-economics': 3,
          technical: 1,
        },
      },
    ],
  },
  {
    id: 10,
    question: 'When working on a group assignment, which role do you naturally take?',
    category: 'Personal Strength',
    contextTip:
      'Every SHS programme values different problem-solving styles and personal strengths.',
    options: [
      {
        label: 'The Analyst — testing facts, checking calculations, and verifying data.',
        value: 'role-analyst',
        points: {
          'general-science': 3,
          business: 3,
        },
      },
      {
        label: 'The Writer & Speaker — drafting the report and presenting ideas clearly.',
        value: 'role-speaker',
        points: {
          'general-arts': 4,
        },
      },
      {
        label: 'The Creator — designing the visual slides, layouts, and physical models.',
        value: 'role-creator',
        points: {
          'visual-arts': 4,
          technical: 2,
          'home-economics': 2,
        },
      },
      {
        label: 'The Pragmatist — making sure everything is built and organized properly.',
        value: 'role-pragmatist',
        points: {
          technical: 3,
          'agricultural-science': 3,
          'home-economics': 2,
        },
      },
    ],
  },
];
