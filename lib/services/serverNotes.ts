// lib\services\serverNotes.ts

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Note } from "@/types/note";
import { UserProfile } from "@/types/profile";

export async function getNotesData(isArchived: boolean = false) {
  const supabase = await createClient();

  // 1. Verificación de Auth (Si no hay usuario, redirige al login automáticamente)
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // 2. Fetch perfil de usuario para el Header
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  // 3. Fetch notas filtradas por su estado (archivadas o no)
  const { data: notes } = await supabase
    .from("notes")
    .select("*")
    .eq("is_archived", isArchived)
    .order("created_at", { ascending: false });

  return {
    profile: profile as UserProfile | null,
    notes: (notes || []) as Note[],
  };
}
