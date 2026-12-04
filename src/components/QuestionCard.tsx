import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, HelpCircle, X } from "lucide-react";
import { UNIT_LABELS } from "../data/questions";
import { Question } from "../types/quiz";
import { HelpDrawer } from "./HelpDrawer";

interface QuestionCardProps {
  question: Question;
  selectedLetter?: string;
  onSelect: (letter: string) => void;
}

export function QuestionCard({ question, selectedLetter, onSelect }: QuestionCardProps) {
  const [helpOpen, setHelpOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const isAnswered = Boolean(selectedLetter);
  const showHelp = helpOpen || isAnswered;

  useEffect(() => {
    setHelpOpen(false);
  }, [question.id]);

  return (
    <motion.article
      key={question.id}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
      transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 28 }}
      className="rounded-xl border p-4 sm:p-5"
      style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono-num text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted)" }}>
          {UNIT_LABELS[question.unit]} · Q{String(question.number).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={() => setHelpOpen((o) => !o)}
          className="flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 active:scale-[0.97]"
          style={{
            backgroundColor: showHelp ? "var(--accent-soft)" : "var(--surface-elevated)",
            borderColor: showHelp ? "var(--accent-border)" : "var(--border)",
            color: showHelp ? "var(--accent)" : "var(--text)",
          }}
        >
          <HelpCircle className="h-3.5 w-3.5" />
          <span>{showHelp && !isAnswered ? "Fechar" : "Traduzir"}</span>
        </button>
      </div>

      <p className="mt-3 text-[15px] leading-relaxed font-normal" style={{ color: "var(--text)" }}>
        {question.stem}
      </p>

      {question.statements && question.statements.length > 0 && (
        <div
          className="mt-3 space-y-2 rounded-lg border p-3"
          style={{ backgroundColor: "var(--surface-elevated)", borderColor: "var(--border)" }}
        >
          {question.statements.map((st) => (
            <p key={st} className="text-[13.5px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {st}
            </p>
          ))}
        </div>
      )}

      {question.promptAfter && (
        <p className="mt-3 text-sm font-semibold" style={{ color: "var(--text)" }}>
          {question.promptAfter}
        </p>
      )}

      <div className="mt-4 space-y-2.5">
        {question.options.map((opt) => {
          const isSelected = selectedLetter === opt.letter;
          const isRight = question.correctLetters.includes(opt.letter);
          const borderColor = isAnswered
            ? isRight ? "var(--accent-border)" : isSelected ? "var(--danger-border)" : "var(--border)"
            : "var(--border)";
          const bgColor = isAnswered
            ? isRight ? "var(--accent-soft)" : isSelected ? "var(--danger-soft)" : "var(--surface-elevated)"
            : "var(--surface-elevated)";
          const badgeColor = isAnswered
            ? isRight ? "var(--accent)" : isSelected ? "var(--danger)" : "var(--muted)"
            : "var(--muted)";

          return (
            <motion.button
              key={opt.letter}
              type="button"
              disabled={isAnswered}
              whileTap={isAnswered || shouldReduceMotion ? undefined : { scale: 0.985 }}
              onClick={() => onSelect(opt.letter)}
              className="flex min-h-[52px] w-full items-start gap-3 rounded-lg border px-3.5 py-3 text-left transition-colors duration-150"
              style={{ borderColor, backgroundColor: bgColor, color: "var(--text)" }}
            >
              <span
                className="font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border text-xs font-semibold uppercase"
                style={{ borderColor, color: badgeColor }}
              >
                {isAnswered && isRight ? <Check className="h-3.5 w-3.5" /> : isAnswered && isSelected ? <X className="h-3.5 w-3.5" /> : opt.letter}
              </span>
              <span className="text-[14px] leading-relaxed">{opt.text}</span>
            </motion.button>
          );
        })}
      </div>

      <HelpDrawer question={question} isOpen={showHelp} isAnswered={isAnswered} />
    </motion.article>
  );
}
