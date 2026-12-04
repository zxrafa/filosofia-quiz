import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Question } from "../types/quiz";

interface HelpDrawerProps {
  question: Question;
  isOpen: boolean;
  isAnswered: boolean;
}

export function HelpDrawer({ question, isOpen, isAnswered }: HelpDrawerProps) {
  const [activeTerm, setActiveTerm] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const selectedTermObj = question.terms.find((t) => t.term === activeTerm);

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          key="help-drawer"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: 6 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 240, damping: 26 }
          }
          className="mt-4 space-y-3 rounded-xl border p-4"
          style={{
            backgroundColor: "var(--surface-elevated)",
            borderColor: "var(--border)",
          }}
        >
          <div>
            <div className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-emerald-500">
              Em português simples
            </div>
            <p
              className="mt-1 text-sm leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {question.simpleSummary}
            </p>
          </div>

          {question.terms.length > 0 && (
            <div>
              <div
                className="font-mono-num text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: "var(--muted)" }}
              >
                Toque para traduzir
              </div>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {question.terms.map((item) => {
                  const selected = activeTerm === item.term;
                  return (
                    <button
                      key={item.term}
                      type="button"
                      onClick={() => setActiveTerm(selected ? null : item.term)}
                      className="min-h-[44px] min-w-[44px] rounded-lg border px-3 py-2 text-xs font-medium transition-colors duration-150 active:scale-[0.97]"
                      style={{
                        backgroundColor: selected ? "var(--accent-soft)" : "var(--surface)",
                        borderColor: selected ? "var(--accent-border)" : "var(--border)",
                        color: selected ? "var(--accent)" : "var(--text)",
                      }}
                    >
                      {item.term}
                    </button>
                  );
                })}
              </div>
              {selectedTermObj && (
                <div
                  className="mt-2 rounded-lg border px-3 py-2 text-xs leading-relaxed"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--accent-border)",
                    color: "var(--text)",
                  }}
                >
                  <strong className="font-semibold">{selectedTermObj.term}:</strong>{" "}
                  {selectedTermObj.meaning}
                </div>
              )}
            </div>
          )}

          {isAnswered && (
            <div className="border-t pt-3" style={{ borderColor: "var(--border)" }}>
              <div className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-emerald-500">
                Por que é essa resposta
              </div>
              <ul className="mt-1.5 space-y-1.5">
                {question.explanation.map((line) => (
                  <li
                    key={line}
                    className="text-xs leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
