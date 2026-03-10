"use client";

import { createContext, useContext, ReactNode } from "react";
import { Note, CreateNoteDTO, UpdateNoteDTO } from "@/types/note";
import { useNotes } from "@/hooks/useNotes";

// 1. Definimos qué va a contener nuestro contexto
interface NotesContextType {
  notes: Note[];
  isLoading: boolean;
  error: string | null;
  addNote: (note: CreateNoteDTO) => Promise<boolean>;
  updateNote: (note: UpdateNoteDTO) => Promise<boolean>;
  deleteNote: (id: string) => Promise<boolean>;
}

// 2. Creamos el contexto
const NotesContext = createContext<NotesContextType | undefined>(undefined);

// 3. Creamos el Proveedor (El componente que envuelve a los demás)
export function NotesProvider({
  children,
  initialNotes,
}: {
  children: ReactNode;
  initialNotes: Note[];
}) {
  // Inicializamos tu hook dentro del proveedor
  const notesLogic = useNotes(initialNotes);
  return (
    <NotesContext.Provider value={notesLogic}>{children}</NotesContext.Provider>
  );
}

// 4. Creamos un Hook personalizado para consumir el contexto fácilmente
export function useNotesContext() {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error(
      "useNotesContext debe ser usado dentro de un NotesProvider",
    );
  }
  return context;
}
