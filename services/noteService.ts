// * Hacemos fetch (peticiones HTTP) a la api
import { Note, CreateNoteDTO, UpdateNoteDTO } from "@/types/note";

export const noteService = {
  async getNotes(): Promise<Note[]> {
    const res = await fetch("/api/notes");
    if (!res.ok) throw new Error("Error fetching notes");
    return res.json();
  },

  async createNote(data: CreateNoteDTO): Promise<Note> {
    const res = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Error creating note");
    return res.json();
  },

  async updateNote(data: UpdateNoteDTO): Promise<Note> {
    const { id, ...updateData } = data;
    const res = await fetch(`/api/notes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updateData),
    });
    if (!res.ok) throw new Error("Error updating note");
    return res.json();
  },

  async deleteNote(id: string): Promise<void> {
    const res = await fetch(`/api/notes/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Error deleting note");
  },
};
