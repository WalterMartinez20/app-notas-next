"use client";

import { useState } from "react";
import { Note } from "@/types/note";
import NoteCard from "./NoteCard";
import NoteModal from "./NoteModal";
import CreateNote from "./CreateNote";
import { useNotes } from "@/hooks/useNotes";

export default function NotesGrid({ initialNotes }: { initialNotes: Note[] }) {
  // Inicializamos el hook con las notas que vienen del servidor
  const { notes, addNote, updateNote, deleteNote } = useNotes(initialNotes);

  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEdit = (note: Note) => {
    setSelectedNote(note);
    setIsModalOpen(true);
  };

  return (
    <>
      {/* Pasamos la función addNote al componente CreateNote */}
      <CreateNote onAddNote={addNote} />

      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 max-w-7xl mx-auto">
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onEdit={handleEdit}
            onDelete={deleteNote} // Pasamos la función de eliminar
          />
        ))}
      </div>

      <NoteModal
        note={selectedNote}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={updateNote} // Pasamos la función de actualizar
      />
    </>
  );
}
