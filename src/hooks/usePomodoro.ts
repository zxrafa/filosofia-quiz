import { useCallback, useEffect, useState } from "react";

const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

export function usePomodoro() {
  const [phase, setPhase] = useState<"focus" | "break">("focus");
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_SECONDS);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        const nextPhase = phase === "focus" ? "break" : "focus";
        setPhase(nextPhase);
        setRunning(false);
        return nextPhase === "focus" ? FOCUS_SECONDS : BREAK_SECONDS;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, phase]);

  const toggle = useCallback(() => {
    setRunning((r) => !r);
  }, []);

  const reset = useCallback(() => {
    setRunning(false);
    setPhase("focus");
    setSecondsLeft(FOCUS_SECONDS);
  }, []);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return {
    phase,
    running,
    formattedTime: `${mins}:${secs}`,
    toggle,
    reset,
  };
}
