import { createContext, useContext } from "react";

export const TareaContext = createContext(null);

export function useTareas() {
  const context = useContext(TareaContext);
  if (!context) {
    throw new Error("useTareas debe usarse dentro de un TareaProvider");
  }
  return context;
}