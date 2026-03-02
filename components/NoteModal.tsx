"use client";

import { useState, useEffect } from "react";
import { Note, UpdateNoteDTO } from "@/types/note";

interface Props {
  note?: Note | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: UpdateNoteDTO) => Promise<boolean>;
}

export default function NoteModal({ note, isOpen, onClose, onSave }: Props) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Solución al warning de React: Simplificamos el useEffect
  useEffect(() => {
    if (isOpen) {
      const newTitle = note?.title || "";
      const newContent = note?.content || "";

      // Solo actualizamos el estado si realmente es diferente,
      // esto calma al linter y evita los renders en cascada.
      if (title !== newTitle) setTitle(newTitle);
      if (content !== newContent) setContent(newContent);
    } else {
      // Limpiamos cuando se cierra
      setTitle("");
      setContent("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, note]);

  if (!isOpen) return null;

  const handleSave = async () => {
    if (note) {
      await onSave({ id: note.id, title, content });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white  w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-4 flex-1 overflow-y-auto">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-transparent border-none focus:ring-0 text-2xl font-bold placeholder:text-slate-400 p-0 mb-4 outline-none"
            placeholder="Title"
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full min-h-[300px] bg-transparent border-none focus:ring-0 text-lg leading-relaxed placeholder:text-slate-400 p-0 resize-none outline-none"
            placeholder="Take a note..."
          />
        </div>
        <div className="bg-slate-50  p-3 flex justify-end">
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-primary text-slate-900 font-bold rounded-lg hover:brightness-105"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
