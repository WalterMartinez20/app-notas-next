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
      className="mb-4 break-inside-avoid bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer flex flex-col"
      style={{
        backgroundColor: note.color !== "#ffffff" ? note.color : undefined,
      }}
      onClick={() => onEdit(note)}
    >
      {note.image_url && (
        <div className="w-full max-h-48 bg-slate-100 overflow-hidden shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="w-full h-full object-cover"
            src={note.image_url}
            alt="Note attachment"
          />
        </div>
      )}
      <div className="p-4 flex-1 flex flex-col gap-2">
        {note.title && (
          <h3 className="font-bold text-lg text-slate-900 leading-tight">
            {note.title}
          </h3>
        )}

        {/* Usamos dangerouslySetInnerHTML para procesar el HTML y line-clamp-6 para que no se estire */}
        <div
          className="text-slate-600 text-sm leading-relaxed line-clamp-6 prose prose-sm prose-slate max-w-none break-words"
          dangerouslySetInnerHTML={{ __html: note.content }}
        />
      </div>
      <div className="px-4 pb-4 opacity-0 group-hover:opacity-100 flex items-center gap-2 transition-opacity shrink-0">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(note.id);
          }}
          className="p-1.5 hover:bg-black/10 rounded-full transition-colors"
        >
          <span className="material-symbols-outlined text-sm text-slate-500 hover:text-red-600">
            delete
          </span>
        </button>
      </div>
    </div>
  );
}
