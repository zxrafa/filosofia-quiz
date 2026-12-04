import { motion, useReducedMotion } from "framer-motion";
import { StudyMode } from "../types/quiz";

interface ModeSelectorProps {
  mode: StudyMode;
  wrongCount: number;
  onSelect: (mode: StudyMode) => void;
}

export function ModeSelector({ mode, wrongCount, onSelect }: ModeSelectorProps) {
  const shouldReduceMotion = useReducedMotion();

  const items: { id: StudyMode; label: string }[] = [
    { id: "u1", label: "U1" },
    { id: "u2", label: "U2" },
    { id: "u3", label: "U3" },
    { id: "exam", label: "Prova 15" },
    { id: "wrong", label: `Errei (${wrongCount})` },
  ];

  return (
    <nav
      aria-label="Modo de estudo"
      className="mx-auto max-w-lg px-3 pt-3"
    >
      <div
        className="grid grid-cols-5 gap-1 rounded-xl border p-1"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        {items.map((item) => {
          const isActive = mode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className="relative flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg px-1 text-xs font-medium tracking-tight transition-colors duration-150 active:scale-[0.97]"
              style={{
                color: isActive ? "var(--accent)" : "var(--muted)",
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="activeModePill"
                  className="absolute inset-0 rounded-lg border"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    borderColor: "var(--accent-border)",
                  }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 380, damping: 30, mass: 0.8 }
                  }
                />
              )}
              <span className="relative z-10 truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
