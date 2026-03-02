export interface Note {
  id: string;
  user_id: string;
  title: string;
  content: string;
  color: string;
  image_url?: string | null;
  is_archived: boolean;
  created_at: string;
  updated_at: string;
}

export type CreateNoteDTO = Omit<
  Note,
  "id" | "user_id" | "created_at" | "updated_at"
>;
export type UpdateNoteDTO = Partial<CreateNoteDTO> & { id: string };
