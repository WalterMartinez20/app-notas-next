import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createClient();

  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user)
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const formData = await request.formData();
  const file = formData.get("file") as File;

  if (!file)
    return NextResponse.json({ error: "No hay archivo" }, { status: 400 });

  // Nombre unico para el archivo
  const fileExt = file.name.split(".").pop();
  const fileName = `${userData.user.id}/${Date.now()}.${fileExt}`;

  // subir a supabase storage
  const { data, error } = await supabase.storage
    .from("note-images")
    .upload(fileName, file);

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });

  //   obtener url publica
  const {
    data: { publicUrl },
  } = supabase.storage.from("note-images").getPublicUrl(data.path);
  return NextResponse.json({ url: publicUrl });
}
