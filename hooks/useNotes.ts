// hooks/useNotes.ts

import { useState, useCallback } from "react";
import { Note, CreateNoteDTO, UpdateNoteDTO } from "@/types/note";
import { noteService } from "@/services/noteService";

// Añadimos initialNotes como parámetro opcional
export function useNotes(initialNotes: Note[] = []) {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchNotes = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await noteService.getNotes();
      setNotes(data);
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Error al obtener notas";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addNote = async (data: CreateNoteDTO) => {
    try {
      const newNote = await noteService.createNote(data);
      setNotes((prev) => [newNote, ...prev]);
      return true;
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Error al crear nota");
      return false;
    }
  };

  const updateNote = async (data: UpdateNoteDTO) => {
    try {
      const updatedNote = await noteService.updateNote(data);
      setNotes((prev) =>
        prev.map((n) => (n.id === updatedNote.id ? updatedNote : n)),
      );
      return true;
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Error al actualizar nota");
      return false;
    }
  };

  const deleteNote = async (id: string) => {
    try {
      await noteService.deleteNote(id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
      return true;
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Error al eliminar notar");
      return false;
    }
  };

  const uploadNoteImage = async (file: File) => {
    try {
      return await noteService.uploadImage(file);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Error subiendo imagen");
      return null;
    }
  };

  return {
    notes,
    isLoading,
    error,
    fetchNotes,
    addNote,
    updateNote,
    deleteNote,
    uploadNoteImage,
  };
}
