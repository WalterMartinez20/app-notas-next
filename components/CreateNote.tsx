"use client";

import { useRef, useState } from "react";
import { CreateNoteDTO } from "@/types/note";

interface Props {
  onAddNote: (data: CreateNoteDTO) => Promise<boolean>;
}

export default function CreateNote({ onAddNote }: Props) {
  const [isExpanded, setIsExpanded] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;

    if (!title?.trim() && !content?.trim()) {
      setIsExpanded(false);
      return;
    }

    const success = await onAddNote({
      title,
      content,
      color: "#ffffff",
      is_archived: false,
    });

    if (success) {
      formRef.current?.reset();
      setIsExpanded(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mb-12">
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-slate-200 overflow-hidden transition-all duration-200"
      >
        {isExpanded && (
          <div className="p-4 pb-0">
            <input
              name="title"
              className="w-full border-none focus:ring-0 text-slate-800 bg-transparent text-lg font-medium placeholder:text-slate-500 p-0 outline-none"
              placeholder="Title"
              type="text"
            />
          </div>
        )}

        <div className="p-4 flex items-center justify-between gap-4">
          <textarea
            name="content"
            onClick={() => setIsExpanded(true)}
            className="w-full border-none focus:ring-0 text-slate-800 bg-transparent text-base placeholder:text-slate-500 font-medium resize-none p-0 outline-none"
            placeholder="Take a note..."
            rows={isExpanded ? 3 : 1}
          />

          {!isExpanded && (
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                className="p-2 hover:bg-slate-100 rounded-full flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-slate-500">
                  check_box
                </span>
              </button>
              <button
                type="button"
                className="p-2 hover:bg-slate-100 rounded-full flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-slate-500">
                  brush
                </span>
              </button>
              <button
                type="button"
                className="p-2 hover:bg-slate-100 rounded-full flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-slate-500">
                  image
                </span>
              </button>
            </div>
          )}
        </div>

        {isExpanded && (
          <div className="border-t border-slate-100 p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="p-2 hover:bg-slate-100 rounded-full flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-slate-500 text-sm">
                  format_bold
                </span>
              </button>
              <button
                type="button"
                className="p-2 hover:bg-slate-100 rounded-full flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-slate-500 text-sm">
                  format_italic
                </span>
              </button>
              <button
                type="button"
                className="p-2 hover:bg-slate-100 rounded-full flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-slate-500 text-sm">
                  format_list_bulleted
                </span>
              </button>
            </div>

            <button
              type="submit"
              className="px-6 py-2 hover:bg-slate-100 rounded-lg text-sm font-semibold transition-colors text-slate-700"
            >
              Close
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
