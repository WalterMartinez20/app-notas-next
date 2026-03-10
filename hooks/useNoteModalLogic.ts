import { useState, useEffect, useRef } from "react";
import { Note, UpdateNoteDTO } from "@/types/note";
import { noteService } from "@/services/noteService";
import { useNoteEditor } from "./useNoteEditor";
import toast from "react-hot-toast";

export function useNoteModalLogic(
  note: Note | null | undefined,
  isOpen: boolean,
  onClose: () => void,
  onSave: (data: UpdateNoteDTO) => Promise<boolean>,
) {
  const [title, setTitle] = useState("");
  const [color, setColor] = useState("#ffffff");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const editor = useNoteEditor();

  useEffect(() => {
    if (isOpen && note) {
      setTitle(note.title || "");
      setColor(note.color || "#ffffff");
      setImageUrl(note.image_url || null);

      // EL FIX: Un pequeño retraso asegura que el div ya exista en el DOM
      setTimeout(() => {
        editor.resetEditor(note.content || "");
      }, 50);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, note]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    toast.loading("Uploading image...", { id: "upload" });
    try {
      const url = await noteService.uploadImage(file);
      setImageUrl(url);
      toast.success("Image uploaded", { id: "upload" });
    } catch (error) {
      toast.error("Error uploading image", { id: "upload" });
    } finally {
      setIsUploading(false);
    }
  };

  const handleToggleArchive = async () => {
    if (!note) return;
    const isArchived = !note.is_archived;
    const success = await onSave({ id: note.id, is_archived: isArchived });
    if (success) {
      toast.success(isArchived ? "Note archived" : "Note unarchived");
      onClose();
    } else {
      toast.error("Error updating status");
    }
  };

  const handleSave = async () => {
    if (!note) return;
    const currentHtml = editor.getHtmlContent(); // <-- CAMBIO AQUÍ
    const success = await onSave({
      id: note.id,
      title,
      content: currentHtml,
      color,
      image_url: imageUrl,
    });
    if (success) {
      toast.success("Note saved");
      onClose();
    } else {
      toast.error("Failed to save note");
    }
  };

  return {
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
    ...editor,
  };
}
