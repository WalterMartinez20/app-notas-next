"use client";

import { Note, UpdateNoteDTO } from "@/types/note";
import { useNoteModalLogic } from "@/hooks/useNoteModalLogic";
import { NOTE_COLORS } from "@/lib/constants";

export default function NoteModal({
  note,
  isOpen,
  onClose,
  onSave,
}: {
  note?: Note | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: UpdateNoteDTO) => Promise<boolean>;
}) {
  // Desestructuramos todo aquí también
  const {
    title,
    setTitle,
    color,
    setColor,
    imageUrl,
    setImageUrl,
    isUploading,
    fileInputRef,
    handleFileChange,
    handleToggleArchive,
    handleSave,
    editorRef,
    handleInput,
    handlePaste,
    handleEditorClick,
    handleKeyDown,
    applyFormat,
    handleUndo,
    handleRedo,
    canUndo,
    canRedo,
    activeFormats,
    checkFormatting,
  } = useNoteModalLogic(note, isOpen, onClose, onSave);

  if (!isOpen || !note) return null;

  const backgroundColor = color === "#ffffff" ? "#f8f8f5" : color;

  // Clase dinámica para los botones del footer
  const getButtonClass = (isActive: boolean) => {
    return `p-2 rounded-full transition-colors flex items-center justify-center ${
      isActive
        ? "bg-[#fbbd04]/20 text-[#fbbd04]"
        : "hover:bg-black/5 text-slate-600"
    }`;
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-0 md:p-6 animate-fade-in font-sans">
      <div
        className="w-full h-full md:max-w-[1200px] md:h-[95vh] bg-white md:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-slide-up transition-colors duration-300"
        style={{ backgroundColor }}
      >
        <header className="flex items-center justify-between border-b border-slate-200/50 px-4 md:px-10 py-4 bg-inherit sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={onClose}
              className="p-2 hover:bg-black/5 rounded-full transition-colors"
            >
              <span className="material-symbols-outlined text-slate-600">
                arrow_back
              </span>
            </button>
            <h2 className="text-lg font-bold text-slate-800">Edit Note</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleArchive}
              className="flex items-center justify-center p-2.5 rounded-lg hover:bg-black/5 text-slate-600"
              title={note.is_archived ? "Unarchive" : "Archive"}
            >
              <span className="material-symbols-outlined">
                {note.is_archived ? "unarchive" : "archive"}
              </span>
            </button>
          </div>
        </header>

        <main className="flex-1 flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8 overflow-y-auto">
          <div className="w-full max-w-3xl flex flex-col gap-6">
            <input
              className="w-full bg-transparent border-none focus:ring-0 text-3xl md:text-4xl font-bold placeholder:text-slate-400 p-0 text-slate-900 outline-none"
              placeholder="Title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <div className="w-full flex flex-col gap-6">
              {imageUrl && (
                <div className="w-full group relative overflow-hidden rounded-xl border border-slate-200">
                  <div
                    className="aspect-video w-full bg-slate-100 bg-center bg-no-repeat bg-cover"
                    style={{ backgroundImage: `url(${imageUrl})` }}
                  />
                  <button
                    onClick={() => setImageUrl(null)}
                    className="absolute top-2 right-2 p-1.5 bg-white/90 rounded-md shadow opacity-0 group-hover:opacity-100 text-slate-600 hover:text-red-500"
                  >
                    <span className="material-symbols-outlined text-sm">
                      delete
                    </span>
                  </button>
                </div>
              )}
              <div
                ref={editorRef}
                contentEditable="true"
                suppressContentEditableWarning={true}
                dangerouslySetInnerHTML={{ __html: note.content || "" }}
                data-placeholder="Start typing your note here..."
                className="w-full min-h-[400px] bg-transparent border-none focus:ring-0 text-lg leading-relaxed text-slate-700 p-0 resize-none outline-none prose prose-slate max-w-none break-words"
                onInput={handleInput}
                onPaste={handlePaste}
                onClick={handleEditorClick}
                onKeyDown={handleKeyDown}
                onKeyUp={
                  checkFormatting
                } /* <-- Agrega esta línea aquí también */
              />
            </div>
          </div>
        </main>

        <footer className="sticky bottom-0 w-full border-t border-slate-200/50 bg-inherit px-4 py-3 shrink-0">
          <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-1 p-1 bg-slate-100/60 rounded-lg">
              <button
                onMouseDown={(e) => {
                  e.preventDefault();
                  applyFormat("bold");
                }}
                className={getButtonClass(activeFormats.bold)}
              >
                <span className="material-symbols-outlined text-[20px]">
                  format_bold
                </span>
              </button>
              <button
                onMouseDown={(e) => {
                  e.preventDefault();
                  applyFormat("italic");
                }}
                className={getButtonClass(activeFormats.italic)}
              >
                <span className="material-symbols-outlined text-[20px]">
                  format_italic
                </span>
              </button>
              <button
                onMouseDown={(e) => {
                  e.preventDefault();
                  applyFormat("list");
                }}
                className={getButtonClass(activeFormats.list)}
              >
                <span className="material-symbols-outlined text-[20px]">
                  format_list_bulleted
                </span>
              </button>
              <button
                onMouseDown={(e) => {
                  e.preventDefault();
                  applyFormat("numlist");
                }}
                className={getButtonClass(activeFormats.numlist)}
              >
                <span className="material-symbols-outlined text-[20px]">
                  format_list_numbered
                </span>
              </button>
              <div className="w-px h-6 bg-slate-200 mx-1"></div>
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="p-2 hover:bg-white rounded text-slate-600 disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-[20px]">
                  {isUploading ? "sync" : "image"}
                </span>
              </button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
              <button
                onMouseDown={(e) => {
                  e.preventDefault();
                  applyFormat("checkbox");
                }}
                className={getButtonClass(false)}
              >
                <span className="material-symbols-outlined text-[20px]">
                  check_box
                </span>
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {NOTE_COLORS.map((c) => (
                  <label
                    key={c.hex}
                    title={c.name}
                    className={`size-6 rounded-full border border-slate-200 cursor-pointer hover:scale-110 ${color === c.hex ? "ring-2 ring-[#fbbd04]/60" : ""}`}
                    style={{ backgroundColor: c.hex }}
                    onClick={() => setColor(c.hex)}
                  >
                    <input
                      checked={color === c.hex}
                      readOnly
                      className="hidden"
                      type="radio"
                    />
                  </label>
                ))}
              </div>
              <div className="flex items-center gap-2 border-l border-slate-300 pl-4">
                <button
                  onClick={handleUndo}
                  disabled={!canUndo}
                  className="p-2 text-slate-400 hover:text-slate-900 rounded-full disabled:opacity-30"
                >
                  <span className="material-symbols-outlined text-xl">
                    undo
                  </span>
                </button>
                <button
                  onClick={handleRedo}
                  disabled={!canRedo}
                  className="p-2 text-slate-400 hover:text-slate-900 rounded-full disabled:opacity-30"
                >
                  <span className="material-symbols-outlined text-xl">
                    redo
                  </span>
                </button>
                <button
                  onClick={handleSave}
                  className="ml-2 flex min-w-[100px] items-center justify-center rounded-lg h-10 px-6 bg-[#fbbd04] text-slate-900 text-sm font-bold shadow-sm hover:brightness-105 transition-all"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
