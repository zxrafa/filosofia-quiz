import { Moon, Play, Pause, RotateCcw, Sun } from "lucide-react";

interface TopBarProps {
  correctCount: number;
  totalCount: number;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  pomodoro: {
    phase: "focus" | "break";
    running: boolean;
    formattedTime: string;
    toggle: () => void;
    reset: () => void;
  };
}

export function TopBar({
  correctCount,
  totalCount,
  theme,
  onToggleTheme,
  pomodoro,
}: TopBarProps) {
  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur-md"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg) 86%, transparent)",
        borderColor: "var(--border)",
      }}
    >
      <div className="mx-auto flex max-w-lg items-center justify-between gap-2 px-3 py-2">
        <div className="min-w-0">
          <div className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-emerald-500">
            Filosofia · Rec
          </div>
          <div className="font-mono-num text-xs" style={{ color: "var(--muted)" }}>
            {correctCount}/{totalCount} certas
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={pomodoro.toggle}
            aria-label={pomodoro.running ? "Pausar Pomodoro" : "Iniciar Pomodoro"}
            className="flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors duration-150 active:scale-[0.97]"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: pomodoro.running ? "var(--accent-border)" : "var(--border)",
              color: pomodoro.running ? "var(--accent)" : "var(--text)",
            }}
          >
            {pomodoro.running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span className="font-mono-num">{pomodoro.formattedTime}</span>
          </button>

          <button
            type="button"
            onClick={pomodoro.reset}
            aria-label="Reiniciar Pomodoro"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border transition-colors duration-150 active:scale-[0.97]"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--muted)",
            }}
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border transition-colors duration-150 active:scale-[0.97]"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--text)",
            }}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
