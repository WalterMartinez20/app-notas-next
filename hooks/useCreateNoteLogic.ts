import { useState, useRef, useEffect } from "react";
import { useNoteEditor } from "./useNoteEditor";
import { CreateNoteDTO } from "@/types/note";
import toast from "react-hot-toast";

export function useCreateNoteLogic(
  onAddNote: (data: CreateNoteDTO) => Promise<boolean>,
) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [title, setTitle] = useState("");
  const [color, setColor] = useState("#ffffff");
  const [isColorPickerOpen, setIsColorPickerOpen] = useState(false);

  const editor = useNoteEditor();
  const colorMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        colorMenuRef.current &&
        !colorMenuRef.current.contains(e.target as Node)
      )
        setIsColorPickerOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSave = async () => {
    if (isSaving) return;
    const currentHtml = editor.getHtmlContent(); // <-- CAMBIO AQUÍ
    const textContent = editor.editorRef.current?.textContent || "";

    const hasText =
      textContent.replace(/[\u200B-\u200D\uFEFF]/g, "").trim().length > 0;
    const hasInteractiveElements =
      currentHtml.includes("<input") || currentHtml.includes("<img");

    if (!title.trim() && !hasText && !hasInteractiveElements) {
      setTitle("");
      setColor("#ffffff");
      editor.resetEditor();
      setIsExpanded(false);
      return;
    }

    setIsSaving(true);
    const success = await onAddNote({
      title,
      content: currentHtml,
      color,
      is_archived: false,
    });

    if (success) {
      setTitle("");
      setColor("#ffffff");
      editor.resetEditor();
      setIsExpanded(false);
      toast.success("Note created successfully!");
    } else {
      toast.error("Failed to create note.");
    }
    setIsSaving(false);
  };

  return {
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
    ...editor,
  };
}
