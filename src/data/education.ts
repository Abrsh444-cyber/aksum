export interface Chapter {
  id: string;
  title: {
    en: string;
    am: string;
  };
}

export interface Subject {
  id: string;
  name: {
    en: string;
    am: string;
  };
  chapters: Chapter[];
}

export interface Grade {
  id: string;
  level: number;
  stream?: 'natural' | 'social';
  subjects: Subject[];
}

export const educationalHierarchy: Grade[] = [
  {
    id: 'grade-9',
    level: 9,
    subjects: [
      {
        id: 'math-9',
        name: { en: 'Mathematics', am: 'ሒሳብ' },
        chapters: [
          { id: 'math-9-c1', title: { en: 'Number Systems', am: 'የቁጥር ሥርዓቶች' } },
          { id: 'math-9-c2', title: { en: 'Algebra', am: 'አልጀብራ' } },
        ]
      },
      {
        id: 'physics-9',
        name: { en: 'Physics', am: 'ፊዚክስ' },
        chapters: [
          { id: 'phys-9-c1', title: { en: 'Vectors', am: 'ቪክተሮች' } },
        ]
      }
    ]
  },
  {
    id: 'grade-10',
    level: 10,
    subjects: [
      {
        id: 'math-10',
        name: { en: 'Mathematics', am: 'ሒሳብ' },
        chapters: [
          { id: 'math-10-c1', title: { en: 'Polynomials', am: 'ፖሊኖሚያሎች' } },
        ]
      }
    ]
  },
  {
    id: 'grade-11-natural',
    level: 11,
    stream: 'natural',
    subjects: [
      {
        id: 'biology-11',
        name: { en: 'Biology', am: 'ባዮሎጂ' },
        chapters: [
          { id: 'bio-11-c1', title: { en: 'The Science of Biology', am: 'የባዮሎጂ ሳይንስ' } },
        ]
      }
    ]
  },
  {
    id: 'grade-12-natural',
    level: 12,
    stream: 'natural',
    subjects: [
      {
        id: 'chemistry-12',
        name: { en: 'Chemistry', am: 'ኬሚስትሪ' },
        chapters: [
          { id: 'chem-12-c1', title: { en: 'Electrochemistry', am: 'ኤሌክትሮኬሚስትሪ' } },
        ]
      }
    ]
  }
];
