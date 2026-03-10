"use client";

import { useState } from "react";
import { Note } from "@/types/note";
import NoteCard from "./NoteCard";
import NoteModal from "./NoteModal";
import CreateNote from "./CreateNote";
import toast from "react-hot-toast";
import { useSearchParams } from "next/navigation";
import { useNotesContext } from "@/context/NotesContext"; // mportamos el Contexto

// Renombramos hideCreate a isArchiveView para que sea más descriptivo
export default function NotesGrid({
  isArchiveView = false,
}: {
  isArchiveView?: boolean;
}) {
  // Obtenemos TODO directamente del contexto global
  const { notes, deleteNote, updateNote } = useNotesContext();

  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Obtenemos la búsqueda de la URL
  const searchParams = useSearchParams();
  const searchQuery = (searchParams.get("q") || "").toLowerCase();

  const handleEdit = (note: Note) => {
    setSelectedNote(note);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    const success = await deleteNote(id);

    if (success) toast.success("Note deleted successfully");
    else toast.error("Failed to delete note");
  };

  // Filtrado instantáneo (Vista y Búsqueda combinadas)
  const visibleNotes = notes.filter((note) => {
    // 1. Filtro de vista (Archivado vs Normal)
    const matchesArchive = isArchiveView ? note.is_archived : !note.is_archived;
    if (!matchesArchive) return false;

    // 2. Filtro de búsqueda (si no hay búsqueda, mostramos todo)
    if (!searchQuery) return true;

    const titleMatch = (note.title || "").toLowerCase().includes(searchQuery);

    // Limpiamos las etiquetas HTML del contenido para hacer una búsqueda de texto real
    const cleanContent = (note.content || "")
      .replace(/<[^>]*>?/gm, "")
      .toLowerCase();
    const contentMatch = cleanContent.includes(searchQuery);

    return titleMatch || contentMatch;
  });

  return (
    <>
      {/* ¡CreateNote ya no necesita recibir la prop onAddNote! */}
      {!isArchiveView && <CreateNote />}
      {visibleNotes.length === 0 ? (
        <div className="text-center text-slate-500 mt-12">
          {searchQuery ? (
            <>
              <span className="material-symbols-outlined text-6xl mb-4 opacity-50">
                search_off
              </span>
              <p className="text-lg">{`No matching results for '${searchQuery}'`}</p>
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-6xl mb-4 opacity-50">
                {isArchiveView ? "archive" : "lightbulb"}
              </span>
              <p className="text-lg">
                No notes {isArchiveView ? "in archive" : "yet"}
              </p>
            </>
          )}
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 max-w-7xl mx-auto">
          {visibleNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
      {/* NoteModal ahora podría leer updateNote del contexto también */}
      <NoteModal
        note={selectedNote}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={updateNote}
      />
    </>
  );
}
