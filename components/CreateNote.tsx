"use client";

import { useNotesContext } from "@/context/NotesContext";
import { useCreateNoteLogic } from "@/hooks/useCreateNoteLogic";
import { NOTE_COLORS } from "@/lib/constants";

// ¡Ya no necesita props! por el contexto global
export default function CreateNote() {
  const { addNote } = useNotesContext(); // Extraemos la función de guardar global

  // Desestructuramos todo aquí para evitar el error del React Compiler
  const {
    isExpanded,
    setIsExpanded,
    isSaving,
    title,
    setTitle,
    color,
    setColor,
    isColorPickerOpen,
    setIsColorPickerOpen,
    colorMenuRef,
    handleSave,
    editorRef,
    handleInput,
    handlePaste,
    handleEditorClick,
    handleKeyDown,
    applyFormat,
    activeFormats,
    checkFormatting,
  } = useCreateNoteLogic(addNote);

  const backgroundColor = color === "#ffffff" ? "#ffffff" : color;

  // funcion auxiliar para colorear los botones activos
  const getButtonClass = (isActive: boolean) => {
    return `p-2 rounded-full transition-colors flex items-center justify-center ${
      isActive
        ? "bg-[#fbbd04]/20 text-[#fbbd04]"
        : "hover:bg-black/5 text-slate-600"
    }`;
  };

  return (
    <div className="max-w-xl mx-auto mb-12 relative z-20">
      <div
        className="rounded-xl shadow-md border border-slate-200 overflow-visible transition-colors duration-300"
        style={{ backgroundColor }}
      >
        {isExpanded && (
          <div className="p-4 pb-0">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border-none focus:ring-0 text-slate-900 bg-transparent text-lg font-bold placeholder:text-slate-500 p-0 outline-none"
              placeholder="Title"
              type="text"
            />
          </div>
        )}

        <div className="p-4 flex flex-col gap-2">
          {!isExpanded && (
            <div
              className="w-full text-slate-500 font-medium cursor-text py-1"
              onClick={() => {
                setIsExpanded(true);
                setTimeout(() => editorRef.current?.focus(), 50);
              }}
            >
              Take a note...
            </div>
          )}
          <div
            ref={editorRef}
            contentEditable={isExpanded}
            data-placeholder={isExpanded ? "Take a note..." : ""}
            className={`w-full bg-transparent border-none focus:ring-0 text-base leading-relaxed text-slate-700 p-0 outline-none prose prose-slate max-w-none break-words ${!isExpanded && "hidden"} min-h-[60px]`}
            onInput={handleInput}
            onPaste={handlePaste}
            onClick={handleEditorClick}
            onKeyDown={handleKeyDown}
            onKeyUp={
              checkFormatting
            } /* <-- Agrega esta línea para que se use checkFormatting */
          />
        </div>

        {isExpanded && (
          <div className="p-3 flex items-center justify-between border-t border-slate-100/50">
            <div className="flex items-center gap-1">
              {/* onMouseDown es el secreto para que no se pierda el foco de las listas */}
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  applyFormat("bold");
                }}
                className={getButtonClass(activeFormats.bold)}
              >
                <span className="material-symbols-outlined text-[18px]">
                  format_bold
                </span>
              </button>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  applyFormat("italic");
                }}
                className={getButtonClass(activeFormats.italic)}
              >
                <span className="material-symbols-outlined text-[18px]">
                  format_italic
                </span>
              </button>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  applyFormat("list");
                }}
                className={getButtonClass(activeFormats.list)}
              >
                <span className="material-symbols-outlined text-[18px]">
                  format_list_bulleted
                </span>
              </button>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  applyFormat("numlist");
                }}
                className={getButtonClass(activeFormats.numlist)}
              >
                <span className="material-symbols-outlined text-[18px]">
                  format_list_numbered
                </span>
              </button>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  applyFormat("checkbox");
                }}
                className={getButtonClass(false)}
              >
                <span className="material-symbols-outlined text-[18px]">
                  check_box
                </span>
              </button>

              <div className="relative ml-2" ref={colorMenuRef}>
                <button
                  type="button"
                  onClick={() => setIsColorPickerOpen(!isColorPickerOpen)}
                  className={`p-2 rounded-full ${isColorPickerOpen ? "bg-black/10" : "hover:bg-black/5"} text-slate-600`}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    palette
                  </span>
                </button>
                {isColorPickerOpen && (
                  <div className="absolute top-full left-0 mt-2 p-2 bg-white rounded-xl shadow-xl border border-slate-100 flex gap-1.5 z-50">
                    {NOTE_COLORS.map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        title={c.name}
                        onClick={() => {
                          setColor(c.hex);
                          setIsColorPickerOpen(false);
                        }}
                        className={`size-6 rounded-full border border-slate-200 hover:scale-110 ${color === c.hex ? "ring-2 ring-[#fbbd04]/60" : ""}`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="px-6 py-2 hover:bg-black/5 rounded-lg text-sm font-semibold text-slate-700 disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Close"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
