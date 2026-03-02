"use client";

import { Note } from "@/types/note";

interface Props {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

export default function NoteCard({ note, onEdit, onDelete }: Props) {
  return (
    <div
      className="mb-4 break-inside-avoid bg-white  border border-slate-200  rounded-xl overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer"
      style={{
        backgroundColor: note.color !== "#ffffff" ? note.color : undefined,
      }}
      onClick={() => onEdit(note)}
    >
      {note.image_url && (
        <div className="w-full h-48 bg-slate-100 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="w-full h-full object-cover"
            src={note.image_url}
            alt="Note attachment"
          />
        </div>
      )}
      <div className="p-4">
        {note.title && <h3 className="font-bold text-lg mb-2">{note.title}</h3>}
        <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">
          {note.content}
        </p>
      </div>
      <div className="px-4 pb-4 opacity-0 group-hover:opacity-100 flex items-center gap-2 transition-opacity">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(note.id); // Llamamos a la prop
          }}
          className="p-1.5 hover:bg-slate-100  rounded-full"
        >
          <span className="material-symbols-outlined text-sm text-slate-400 hover:text-red-500">
            delete
          </span>
        </button>
      </div>
    </div>
  );
}
