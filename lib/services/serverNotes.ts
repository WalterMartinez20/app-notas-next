// lib/services/notes.ts
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function getNotesData() {
  const supabase = await createClient();

  // 1. Verificación de Auth
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // 2. Fetch de notas
  const { data: notes, error } = await supabase
    .from("notes")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error al obtener las notas:", error.message);
    // Aquí podrías lanzar un error que atrape un error.tsx o devolver un array vacío
  }

  return {
    user,
    notes: notes || [],
  };
}
