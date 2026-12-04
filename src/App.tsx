import { AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { BottomNav } from "./components/BottomNav";
import { ModeSelector } from "./components/ModeSelector";
import { QuestionCard } from "./components/QuestionCard";
import { ResultsView } from "./components/ResultsView";
import { TopBar } from "./components/TopBar";
import { usePomodoro } from "./hooks/usePomodoro";
import { useQuizStore } from "./hooks/useQuizStore";

export default function App() {
  const store = useQuizStore();
  const pomodoro = usePomodoro();
  const currentQuestion = store.deck[store.currentIndex];

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}>
      <TopBar
        correctCount={store.correctCount}
        totalCount={store.totalCount}
        theme={store.theme}
        onToggleTheme={store.toggleTheme}
        pomodoro={pomodoro}
      />

      <ModeSelector
        mode={store.mode}
        wrongCount={store.wrongCount}
        onSelect={store.selectMode}
      />

      <main className="mx-auto max-w-lg px-3 pt-3 pb-28">
        <AnimatePresence mode="wait">
          {store.showResults ? (
            <ResultsView
              key="results"
              mode={store.mode}
              deck={store.deck}
              sessionAnswers={store.sessionAnswers}
              onRetry={store.resetSession}
              onReviewWrong={() => store.selectMode("wrong")}
            />
          ) : currentQuestion ? (
            <QuestionCard
              key={currentQuestion.id}
              question={currentQuestion}
              selectedLetter={store.sessionAnswers[currentQuestion.id]}
              onSelect={(letter) => store.answerQuestion(currentQuestion, letter)}
            />
          ) : (
            <section
              key="empty-wrong"
              className="flex flex-col items-center rounded-xl border p-6 text-center"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <CheckCircle2 className="h-8 w-8 text-emerald-500" />
              <h2 className="mt-3 text-base font-semibold">Nenhum erro pendente</h2>
              <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
                As questões que você errar nas unidades ou no simulado aparecem aqui.
              </p>
              <button
                type="button"
                onClick={() => store.selectMode("exam")}
                className="mt-4 min-h-[48px] rounded-lg px-5 text-sm font-semibold"
                style={{ backgroundColor: "var(--accent)", color: "#09090b" }}
              >
                Fazer Prova 15
              </button>
            </section>
          )}
        </AnimatePresence>
      </main>

      {!store.showResults && (
        <BottomNav
          currentIndex={store.currentIndex}
          total={store.deck.length}
          onPrev={store.prevQuestion}
          onNext={store.nextQuestion}
        />
      )}
    </div>
  );
}
