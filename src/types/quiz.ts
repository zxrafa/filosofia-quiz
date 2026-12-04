export type UnitId = "u1" | "u2" | "u3";

export type StudyMode = "u1" | "u2" | "u3" | "exam" | "wrong";

export interface QuizOption {
  letter: string;
  text: string;
}

export interface TermChip {
  term: string;
  meaning: string;
}

export interface Question {
  id: string;
  unit: UnitId;
  number: number;
  stem: string;
  statements?: string[];
  promptAfter?: string;
  options: QuizOption[];
  correctLetters: string[];
  simpleSummary: string;
  explanation: string[];
  terms: TermChip[];
}

export interface AnswerRecord {
  selected: string;
  isCorrect: boolean;
}

export type ProgressMap = Record<string, AnswerRecord>;
