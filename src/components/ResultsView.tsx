import { RotateCcw, Target } from "lucide-react";
import { UNIT_LABELS } from "../data/questions";
import { Question, StudyMode, UnitId } from "../types/quiz";

interface ResultsViewProps {
  mode: StudyMode;
  deck: Question[];
  sessionAnswers: Record<string, string>;
  onRetry: () => void;
  onReviewWrong: () => void;
}

export function ResultsView({
  mode,
  deck,
  sessionAnswers,
  onRetry,
  onReviewWrong,
}: ResultsViewProps) {
  let right = 0;
  let wrong = 0;
  const byUnit: Record<UnitId, { right: number; total: number }> = {
    u1: { right: 0, total: 0 },
    u2: { right: 0, total: 0 },
    u3: { right: 0, total: 0 },
  };

  deck.forEach((q) => {
    const ans = sessionAnswers[q.id];
    const ok = ans ? q.correctLetters.includes(ans) : false;
    byUnit[q.unit].total += 1;
    if (ok) {
      right += 1;
      byUnit[q.unit].right += 1;
    } else {
      wrong += 1;
    }
  });

  const pct = deck.length > 0 ? Math.round((right / deck.length) * 100) : 0;

  return (
    <section
      className="rounded-xl border p-5"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-emerald-500">
        Resumo da bateria
      </div>

      <div className="mt-2 flex items-baseline gap-3">
        <span className="font-mono-num text-4xl font-semibold tracking-tight" style={{ color: "var(--text)" }}>
          {right}/{deck.length}
        </span>
        <span className="font-mono-num text-sm" style={{ color: "var(--muted)" }}>
          {pct}% de acerto
        </span>
      </div>

      <div className="mt-5 space-y-2">
        {(["u1", "u2", "u3"] as UnitId[]).map((u) => {
          const stat = byUnit[u];
          if (stat.total === 0) return null;
          return (
            <div
              key={u}
              className="flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm"
              style={{
                backgroundColor: "var(--surface-elevated)",
                borderColor: "var(--border)",
              }}
            >
              <span style={{ color: "var(--text-secondary)" }}>{UNIT_LABELS[u]}</span>
              <span className="font-mono-num font-semibold" style={{ color: "var(--text)" }}>
                {stat.right}/{stat.total}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col gap-2.5">
        {wrong > 0 && mode !== "wrong" && (
          <button
            type="button"
            onClick={onReviewWrong}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border px-4 text-sm font-semibold transition-colors duration-150 active:scale-[0.98]"
            style={{
              backgroundColor: "var(--accent)",
              borderColor: "var(--accent)",
              color: "#09090b",
            }}
          >
            <Target className="h-4 w-4" />
            <span>Revisar só as que errei</span>
          </button>
        )}

        <button
          type="button"
          onClick={onRetry}
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors duration-150 active:scale-[0.98]"
          style={{
            backgroundColor: "var(--surface-elevated)",
            borderColor: "var(--border)",
            color: "var(--text)",
          }}
        >
          <RotateCcw className="h-4 w-4" />
          <span>{mode === "exam" ? "Novo simulado (15 questões)" : "Refazer bateria"}</span>
        </button>
      </div>
    </section>
  );
}
