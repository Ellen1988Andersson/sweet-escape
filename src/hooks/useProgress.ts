import { useContext } from "react";
import { ProgressContext } from "../context/progressContextInstance";
import type { ProgressContextValue } from "../context/progressContextInstance";

export function useProgress(): ProgressContextValue {
  const context = useContext(ProgressContext);

  if (!context) {
    throw new Error("useProgress must be used within a ProgressProvider");
  }

  return context;
}