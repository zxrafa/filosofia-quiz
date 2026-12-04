import { useCallback, useEffect, useMemo, useState } from "react";
import { ALL_QUESTIONS, buildDeck } from "../data/questions";
import { ProgressMap, Question, StudyMode } from "../types/quiz";

const PROGRESS_KEY = "filosofia_quiz_progress_v1";
const THEME_KEY = "filosofia_quiz_theme_v1";

type Theme = "dark" | "light";

function loadProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? (JSON.parse(raw) as ProgressMap) : {};
  } catch {
    return {};
  }
}

function loadTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function useQuizStore() {
  const [progress, setProgress] = useState<ProgressMap>(loadProgress);
  const [theme, setTheme] = useState<Theme>(loadTheme);
  const [mode, setMode] = useState<StudyMode>("u1");
  const [deck, setDeck] = useState<Question[]>(() => buildDeck("u1", loadProgress()));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionAnswers, setSessionAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#09090b" : "#fafaf9");
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  const wrongCount = useMemo(
    () => ALL_QUESTIONS.filter((q) => progress[q.id]?.isCorrect === false).length,
    [progress]
  );

  const correctCount = useMemo(
    () => ALL_QUESTIONS.filter((q) => progress[q.id]?.isCorrect === true).length,
    [progress]
  );

  const selectMode = useCallback(
    (nextMode: StudyMode) => {
      setMode(nextMode);
      setDeck(buildDeck(nextMode, progress));
      setCurrentIndex(0);
      setSessionAnswers({});
      setShowResults(false);
    },
    [progress]
  );

  const answerQuestion = useCallback(
    (question: Question, letter: string) => {
      if (sessionAnswers[question.id]) return;
      const isCorrect = question.correctLetters.includes(letter);
      setSessionAnswers((prev) => ({ ...prev, [question.id]: letter }));
      setProgress((prev) => ({
        ...prev,
        [question.id]: { selected: letter, isCorrect },
      }));
    },
    [sessionAnswers]
  );

  const nextQuestion = useCallback(() => {
    if (currentIndex + 1 < deck.length) {
      setCurrentIndex((i) => i + 1);
    } else {
      setShowResults(true);
    }
  }, [currentIndex, deck.length]);

  const prevQuestion = useCallback(() => {
    setCurrentIndex((i) => Math.max(0, i - 1));
  }, []);

  const resetSession = useCallback(() => {
    setDeck(buildDeck(mode, progress));
    setCurrentIndex(0);
    setSessionAnswers({});
    setShowResults(false);
  }, [mode, progress]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  return {
    mode,
    deck,
    currentIndex,
    sessionAnswers,
    showResults,
    progress,
    theme,
    wrongCount,
    correctCount,
    totalCount: ALL_QUESTIONS.length,
    selectMode,
    answerQuestion,
    nextQuestion,
    prevQuestion,
    resetSession,
    toggleTheme,
  };
}
