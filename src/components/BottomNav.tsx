import { ChevronLeft, ChevronRight } from "lucide-react";

interface BottomNavProps {
  currentIndex: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}

export function BottomNav({ currentIndex, total, onPrev, onNext }: BottomNavProps) {
  if (total === 0) return null;

  const isFirst = currentIndex === 0;
  const isLast = currentIndex + 1 === total;
  const pct = Math.round(((currentIndex + 1) / total) * 100);

  return (
    <footer
      className="fixed inset-x-0 bottom-0 z-30 border-t backdrop-blur-md"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg) 92%, transparent)",
        borderColor: "var(--border)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <div className="h-0.5 w-full" style={{ backgroundColor: "var(--border)" }}>
        <div
          className="h-full transition-all duration-200"
          style={{ width: `${pct}%`, backgroundColor: "var(--accent)" }}
        />
      </div>

      <div className="mx-auto flex max-w-lg items-center justify-between gap-2 px-3 py-2.5">
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          className="flex min-h-[48px] min-w-[48px] items-center justify-center gap-1 rounded-lg border px-3.5 text-sm font-medium transition-colors duration-150 active:scale-[0.97] disabled:opacity-35"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text)",
          }}
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Anterior</span>
        </button>

        <span className="font-mono-num text-xs font-medium" style={{ color: "var(--muted)" }}>
          {String(currentIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>

        <button
          type="button"
          onClick={onNext}
          className="flex min-h-[48px] min-w-[48px] items-center justify-center gap-1 rounded-lg border px-4 text-sm font-semibold transition-colors duration-150 active:scale-[0.97]"
          style={{
            backgroundColor: "var(--accent)",
            borderColor: "var(--accent)",
            color: "#09090b",
          }}
        >
          <span>{isLast ? "Resultado" : "Próxima"}</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </footer>
  );
}
