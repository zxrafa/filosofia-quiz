import { ProgressMap, Question, StudyMode, UnitId } from "../types/quiz";
import { U1_PART_1 } from "./u1Part1";
import { U1_PART_2 } from "./u1Part2";
import { U1_PART_3 } from "./u1Part3";
import { U2_PART_1 } from "./u2Part1";
import { U2_PART_2 } from "./u2Part2";
import { U3_PART_1 } from "./u3Part1";
import { U3_PART_2 } from "./u3Part2";

export const ALL_QUESTIONS: Question[] = [
  ...U1_PART_1,
  ...U1_PART_2,
  ...U1_PART_3,
  ...U2_PART_1,
  ...U2_PART_2,
  ...U3_PART_1,
  ...U3_PART_2,
];

export const UNIT_LABELS: Record<UnitId, string> = {
  u1: "U1 · Epistemologia",
  u2: "U2 · Descartes & Hume",
  u3: "U3 · Causalidade",
};

function sampleFive(list: Question[]): Question[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, 5).sort((a, b) => a.number - b.number);
}

export function buildDeck(mode: StudyMode, progress: ProgressMap): Question[] {
  if (mode === "u1" || mode === "u2" || mode === "u3") {
    return ALL_QUESTIONS.filter((q) => q.unit === mode);
  }
  if (mode === "exam") {
    const u1 = sampleFive(ALL_QUESTIONS.filter((q) => q.unit === "u1"));
    const u2 = sampleFive(ALL_QUESTIONS.filter((q) => q.unit === "u2"));
    const u3 = sampleFive(ALL_QUESTIONS.filter((q) => q.unit === "u3"));
    return [...u1, ...u2, ...u3];
  }
  return ALL_QUESTIONS.filter((q) => progress[q.id]?.isCorrect === false);
}
