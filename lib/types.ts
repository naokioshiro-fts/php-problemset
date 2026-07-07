export interface Problem {
  id: number;
  title: string;
  description: string;
  hints: string[];
  referenceAnswer: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Category {
  id: string;
  name: string;
  description: string;
  colorClass: string;
  headerBg: string;
  problems: Problem[];
}
